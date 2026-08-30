import mongoose from 'mongoose';
import { Report, IReport } from '../models/Report';
import { analysisService } from './analysisService';
import { datasetService } from './datasetService';
import { storyService } from './storyService';
import { AppError, ErrorCodes } from '../utils/errors';

export const reportService = {
  async generateReport(
    userId: string,
    analysisId: string,
    storyId?: string,
    format: 'html' | 'pdf' | 'json' = 'html'
  ): Promise<IReport> {
    const analysis = await analysisService.getAnalysisById(userId, analysisId);
    const dataset = await datasetService.getDatasetById(userId, analysis.datasetId.toString());
    
    let story: any = null;
    if (storyId) {
      try {
        story = await storyService.getStoryById(userId, storyId);
      } catch {
        // optional story
      }
    }

    const executiveSummary =
      story?.executiveSummary ||
      `Executive evaluation of ${dataset.name} encompassing ${dataset.rowCount?.toLocaleString()} records. Key computed metrics: ${analysis.kpiMetrics?.map((k) => `${k.label}: ${k.value}`).join(', ')}.`;

    const reportContent = {
      executiveSummary,
      datasetName: dataset.name,
      analysisDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      qualityScore: dataset.qualityScore?.score || 95,
      kpiCards: analysis.kpiMetrics || [],
      keyInsights: (analysis.insights || []).map((ins) => ({
        title: ins.title,
        evidence: ins.evidence,
        interpretation: ins.interpretation,
        recommendation: ins.recommendation,
      })),
      anomaliesSummary: (analysis.anomalies || []).map((a) => ({
        column: a.column,
        description: a.description,
        severity: a.severity,
      })),
      chartsSnapshot: (analysis.charts || []).map((c) => ({
        title: c.title,
        type: c.type,
        description: c.description,
      })),
      recommendations: story?.recommendations || [
        {
          priority: 'high',
          area: 'Core Metrics',
          action: 'Monitor primary driver segments for continuous stability.',
          rationale: 'Top category generates dominant volume.',
        },
      ],
      methodology: 'Deterministic statistical engine utilizing IQR outlier filtering, Pearson correlation, and schema-validated analytical modeling.',
    };

    const report = await Report.create({
      owner: new mongoose.Types.ObjectId(userId),
      analysisId: new mongoose.Types.ObjectId(analysisId),
      storyId: storyId ? new mongoose.Types.ObjectId(storyId) : undefined,
      title: `Executive Intelligence Report: ${dataset.name}`,
      format,
      content: reportContent,
      status: 'READY',
    });

    return report;
  },

  async listReports(userId: string): Promise<IReport[]> {
    return Report.find({ owner: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });
  },

  async getReportById(userId: string, reportId: string): Promise<IReport> {
    const report = await Report.findOne({
      _id: reportId,
      owner: new mongoose.Types.ObjectId(userId),
    });

    if (!report) {
      throw new AppError('Report not found.', ErrorCodes.RESOURCE_NOT_FOUND, 404);
    }
    return report;
  },

  async deleteReport(userId: string, reportId: string): Promise<void> {
    const report = await this.getReportById(userId, reportId);
    await Report.deleteOne({ _id: report._id });
  },
};
