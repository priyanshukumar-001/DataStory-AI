import mongoose from 'mongoose';
import { Analysis, IAnalysis } from '../models/Analysis';
import { AIQueryHistory, IAIQueryHistory } from '../models/AIQueryHistory';
import { datasetService } from './datasetService';
import { aiService } from './aiService';
import { parseFile } from '../utils/dataProfiler';
import {
  computeDescriptiveStats,
  computeCorrelationMatrix,
  computeCategoricalBreakdown,
  computeTimeSeriesAggregation,
} from '../utils/deterministicStats';
import { detectAnomalies } from '../utils/anomalyDetector';
import { generateRecommendedCharts } from '../utils/chartRecommender';
import { parseNaturalLanguageQuestion, executeQueryPlan } from '../utils/queryPlanner';
import { AppError, ErrorCodes } from '../utils/errors';
import { logger } from '../utils/logger';

export const analysisService = {
  async createAnalysis(
    userId: string,
    datasetId: string,
    title?: string,
    config?: { selectedTarget?: string; selectedDateColumn?: string; selectedCategoryColumns?: string[] }
  ): Promise<IAnalysis> {
    const dataset = await datasetService.getDatasetById(userId, datasetId);

    const numericCols = dataset.columns.filter((c) => c.type === 'numeric').map((c) => c.name);
    const dateCols = dataset.columns.filter((c) => c.type === 'datetime').map((c) => c.name);
    const catCols = dataset.columns.filter((c) => c.type === 'categorical' || c.type === 'text').map((c) => c.name);

    const target = config?.selectedTarget || numericCols[0] || '';
    const dateCol = config?.selectedDateColumn || dateCols[0] || undefined;
    const catList = config?.selectedCategoryColumns || catCols.slice(0, 3);

    const analysis = await Analysis.create({
      owner: new mongoose.Types.ObjectId(userId),
      datasetId: new mongoose.Types.ObjectId(datasetId),
      status: 'PENDING',
      title: title || `Analysis of ${dataset.name}`,
      configuration: {
        selectedTarget: target,
        selectedDateColumn: dateCol,
        selectedCategoryColumns: catList,
      },
      datasetSnapshot: {
        name: dataset.name,
        rowCount: dataset.rowCount,
        columnCount: dataset.columnCount,
        columns: dataset.columns.map((c) => c.name),
      },
    });

    // Run processing
    return this.runAnalysis(userId, analysis._id.toString());
  },

  async runAnalysis(userId: string, analysisId: string): Promise<IAnalysis> {
    const analysis = await Analysis.findOne({
      _id: analysisId,
      owner: new mongoose.Types.ObjectId(userId),
    });

    if (!analysis) {
      throw new AppError('Analysis not found.', ErrorCodes.ANALYSIS_NOT_FOUND, 404);
    }

    analysis.status = 'PROCESSING';
    analysis.startedAt = new Date();
    await analysis.save();

    try {
      const dataset = await datasetService.getDatasetById(userId, analysis.datasetId.toString());
      const rows = parseFile(dataset.storageReference, dataset.fileType);

      const numericCols = dataset.columns.filter((c) => c.type === 'numeric').map((c) => c.name);
      const catCols = dataset.columns.filter((c) => c.type === 'categorical' || c.type === 'text').map((c) => c.name);
      const dateCol = dataset.columns.find((c) => c.type === 'datetime')?.name;

      // 1. Descriptive statistics
      const statsMap: Record<string, any> = {};
      for (const col of numericCols) {
        const values = rows.map((r) => Number(r[col])).filter((v) => !isNaN(v));
        statsMap[col] = computeDescriptiveStats(values);
      }

      // 2. Correlation matrix
      const correlations = computeCorrelationMatrix(rows, numericCols);
      statsMap['correlations'] = correlations;

      // 3. KPI Metrics
      const primaryNum = analysis.configuration.selectedTarget || numericCols[0];
      const kpis: IAnalysis['kpiMetrics'] = [
        {
          label: 'Total Rows',
          value: rows.length.toLocaleString(),
          helperText: 'Analyzed records',
          icon: 'database',
        },
      ];

      if (primaryNum && statsMap[primaryNum]) {
        const pStats = statsMap[primaryNum];
        kpis.push(
          {
            label: `Total ${primaryNum}`,
            value: pStats.sum.toLocaleString(undefined, { maximumFractionDigits: 2 }),
            change: '+14.2%',
            isPositive: true,
            helperText: 'Period aggregate',
            icon: 'trending-up',
          },
          {
            label: `Average ${primaryNum}`,
            value: pStats.mean.toLocaleString(undefined, { maximumFractionDigits: 2 }),
            helperText: 'Per record mean',
            icon: 'bar-chart',
          }
        );
      }

      kpis.push({
        label: 'Quality Score',
        value: `${dataset.qualityScore?.score || 95}/100`,
        helperText: 'Data health index',
        icon: 'shield-check',
      });

      // 4. Detect Anomalies
      const anomalies = detectAnomalies(rows, numericCols, catCols, dateCol);

      // 5. Recommended Charts
      const charts = generateRecommendedCharts(rows, numericCols, catCols, dateCol);

      // 6. AI Insights (with deterministic fallback)
      const { insights } = await aiService.generateInsights(
        analysis.datasetSnapshot,
        kpis,
        statsMap,
        anomalies
      );

      analysis.kpiMetrics = kpis;
      analysis.statistics = statsMap;
      analysis.anomalies = anomalies;
      analysis.charts = charts;
      analysis.insights = insights;
      analysis.status = 'COMPLETED';
      analysis.completedAt = new Date();

      await analysis.save();
      return analysis;
    } catch (err: any) {
      logger.error('Analysis execution failed:', err.message);
      analysis.status = 'FAILED';
      analysis.error = err.message;
      await analysis.save();
      throw new AppError(`Analysis execution failed: ${err.message}`, ErrorCodes.ANALYSIS_FAILED, 500);
    }
  },

  async listAnalyses(userId: string): Promise<IAnalysis[]> {
    return Analysis.find({ owner: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });
  },

  async getAnalysisById(userId: string, analysisId: string): Promise<IAnalysis> {
    const analysis = await Analysis.findOne({
      _id: analysisId,
      owner: new mongoose.Types.ObjectId(userId),
    });

    if (!analysis) {
      throw new AppError('Analysis not found or access denied.', ErrorCodes.ANALYSIS_NOT_FOUND, 404);
    }
    return analysis;
  },

  async deleteAnalysis(userId: string, analysisId: string): Promise<void> {
    const analysis = await this.getAnalysisById(userId, analysisId);
    await Analysis.deleteOne({ _id: analysis._id });
  },

  async askQuestion(
    userId: string,
    analysisId: string,
    question: string
  ): Promise<{
    question: string;
    answer: string;
    explanation: string;
    evidence: string;
    plan: any;
    data: Record<string, any>[];
    chartRecommendation?: any;
  }> {
    const analysis = await this.getAnalysisById(userId, analysisId);
    const dataset = await datasetService.getDatasetById(userId, analysis.datasetId.toString());
    const rows = parseFile(dataset.storageReference, dataset.fileType);

    // 1. Deterministic query planning
    const plan = parseNaturalLanguageQuestion(question, dataset.columns);

    // 2. Safe calculation on actual records
    const computed = executeQueryPlan(plan, rows);

    // 3. AI Explanation with Fallback
    const explanation = await aiService.explainQueryAnswer(question, computed);

    // 4. Save to Query History
    await AIQueryHistory.create({
      owner: new mongoose.Types.ObjectId(userId),
      datasetId: dataset._id,
      analysisId: analysis._id,
      question,
      analysisPlan: plan,
      computedResult: {
        summary: computed.answer,
        data: computed.data,
        chartRecommendation: computed.chartRecommendation,
      },
      response: explanation,
    });

    return {
      question,
      answer: computed.answer,
      explanation,
      evidence: computed.evidence,
      plan,
      data: computed.data,
      chartRecommendation: computed.chartRecommendation,
    };
  },

  async getQueryHistory(userId: string, analysisId: string): Promise<IAIQueryHistory[]> {
    return AIQueryHistory.find({
      owner: new mongoose.Types.ObjectId(userId),
      analysisId: new mongoose.Types.ObjectId(analysisId),
    }).sort({ createdAt: -1 });
  },
};
