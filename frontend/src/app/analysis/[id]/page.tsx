'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Sparkles,
  BookOpen,
  FileText,
  RotateCcw,
  AlertTriangle,
  ArrowLeft,
  Share2,
  CheckCircle2,
} from 'lucide-react';
import { useAnalysisStore } from '../../../store/analysisStore';
import { api } from '../../../services/api';
import { KPICard } from '../../../components/KPICard';
import { ChartRenderer } from '../../../components/ChartRenderer';
import { AnomalyCard } from '../../../components/AnomalyCard';
import { InsightCard } from '../../../components/InsightCard';
import { AskDataConsole } from '../../../components/AskDataConsole';

export default function AnalysisDashboardPage() {
  const params = useParams();
  const router = useRouter();
  const analysisId = params.id as string;

  const { getAnalysisById, currentAnalysis, rerunAnalysis, loading } = useAnalysisStore();
  const [generatingStory, setGeneratingStory] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (analysisId) {
      getAnalysisById(analysisId).catch((err) => setError(err.message));
    }
  }, [analysisId, getAnalysisById]);

  const handleRerun = async () => {
    try {
      await rerunAnalysis(analysisId);
    } catch (err: any) {
      alert(err.message || 'Re-run failed.');
    }
  };

  const handleGenerateStory = async () => {
    setGeneratingStory(true);
    try {
      const res = await api.post('/stories', { analysisId });
      const story = res.data.data.story;
      router.push(`/stories/${story._id}`);
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to generate story');
    } finally {
      setGeneratingStory(false);
    }
  };

  const handleGenerateReport = async () => {
    setGeneratingReport(true);
    try {
      const res = await api.post('/reports', { analysisId, format: 'html' });
      const report = res.data.data.report;
      router.push(`/reports/${report._id}`);
    } catch (err: any) {
      alert(err.response?.data?.error?.message || 'Failed to generate report');
    } finally {
      setGeneratingReport(false);
    }
  };

  if (loading && !currentAnalysis) {
    return (
      <div className="flex-1 flex items-center justify-center py-24 text-slate-400">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mr-3" />
        Loading intelligence dashboard...
      </div>
    );
  }

  if (error || !currentAnalysis) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 py-16 text-center">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-100">Analysis Not Found</h2>
        <p className="text-xs text-slate-400 mt-1">{error || 'Could not retrieve analysis.'}</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header and Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="p-2 rounded-xl glass-card text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {currentAnalysis.status}
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
                {currentAnalysis.title}
              </h1>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Dataset: {currentAnalysis.datasetSnapshot?.name} • {currentAnalysis.datasetSnapshot?.rowCount?.toLocaleString()} rows • Computed on {new Date(currentAnalysis.startedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleRerun}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass-card text-xs font-semibold text-slate-300 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Recalculate
          </button>
          <button
            onClick={handleGenerateStory}
            disabled={generatingStory}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-purple-500/25 hover:from-purple-600 hover:to-indigo-700 transition-all"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {generatingStory ? 'Synthesizing...' : 'Generate Data Story'}
          </button>
          <button
            onClick={handleGenerateReport}
            disabled={generatingReport}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 hover:from-indigo-600 hover:to-cyan-600 transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            {generatingReport ? 'Formatting...' : 'Generate Report'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {currentAnalysis.kpiMetrics.map((kpi, idx) => (
          <KPICard
            key={idx}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            isPositive={kpi.isPositive}
            helperText={kpi.helperText}
            icon={kpi.icon}
            index={idx}
          />
        ))}
      </div>

      {/* Automated Visualizations Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          Interactive Visual Analytics
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {currentAnalysis.charts.map((chart) => (
            <ChartRenderer key={chart.id} chart={chart} height={280} />
          ))}
        </div>
      </div>

      {/* Insights & Anomalies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Evidence-Based Insights (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Evidence-Based AI Insights
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentAnalysis.insights.map((ins, i) => (
              <InsightCard key={ins.id} insight={ins} index={i} />
            ))}
          </div>
        </div>

        {/* Anomalies & Outliers (1 col) */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            Detected Anomalies ({currentAnalysis.anomalies.length})
          </h3>
          <div className="space-y-3">
            {currentAnalysis.anomalies.length === 0 ? (
              <div className="p-6 rounded-2xl glass-card text-center text-xs text-slate-400">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                No statistical anomalies detected in this dataset.
              </div>
            ) : (
              currentAnalysis.anomalies.map((anom, i) => (
                <AnomalyCard key={anom.id} anomaly={anom} index={i} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Ask Your Data Conversational Console */}
      <AskDataConsole analysisId={currentAnalysis._id} />
    </div>
  );
}
