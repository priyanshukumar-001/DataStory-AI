'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Database,
  BarChart3,
  BookOpen,
  FileText,
  Upload,
  Zap,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  AlertCircle,
  Clock,
  Play,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useDatasetStore } from '../../store/datasetStore';
import { useAnalysisStore } from '../../store/analysisStore';
import { KPICard } from '../../components/KPICard';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading } = useAuthStore();
  const { datasets, fetchDatasets, loadDemoDataset } = useDatasetStore();
  const { analyses, fetchAnalyses, createAnalysis } = useAnalysisStore();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    if (isAuthenticated) {
      fetchDatasets();
      fetchAnalyses();
    }
  }, [isAuthenticated, authLoading, router]);

  const handleDemoClick = async () => {
    try {
      const demo = await loadDemoDataset();
      router.push(`/datasets/${demo._id}`);
    } catch {
      // fallback
    }
  };

  const handleRunAnalysis = async (datasetId: string) => {
    try {
      const analysis = await createAnalysis(datasetId);
      router.push(`/analysis/${analysis._id}`);
    } catch {
      // fallback
    }
  };

  const totalRows = datasets.reduce((acc, d) => acc + (d.rowCount || 0), 0);
  const avgQuality = datasets.length > 0
    ? Math.round(datasets.reduce((acc, d) => acc + (d.qualityScore?.score || 90), 0) / datasets.length)
    : 100;

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            Analytics Command Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Welcome back, <span className="text-indigo-400 font-semibold">{user?.name || 'Analyst'}</span>. Here is your dataset intelligence overview.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDemoClick}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-300 dark:text-indigo-300 light:text-indigo-600 border border-indigo-500/30 text-xs font-semibold transition-colors"
          >
            <Zap className="w-4 h-4 text-amber-400" />
            Try Demo Dataset
          </button>
          <Link
            href="/datasets/upload"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition-all"
          >
            <Upload className="w-4 h-4" />
            Upload Dataset
          </Link>
        </div>
      </div>

      {/* KPI Cards Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Total Datasets"
          value={datasets.length}
          helperText="Uploaded & profiled"
          icon="database"
          index={0}
        />
        <KPICard
          label="Analyzed Records"
          value={totalRows.toLocaleString()}
          change="+100%"
          isPositive={true}
          helperText="Total records in storage"
          icon="bar-chart"
          index={1}
        />
        <KPICard
          label="Completed Analyses"
          value={analyses.length}
          helperText="Intelligence jobs run"
          icon="trending-up"
          index={2}
        />
        <KPICard
          label="Average Quality Score"
          value={`${avgQuality}/100`}
          helperText="Deterministic health rating"
          icon="shield-check"
          index={3}
        />
      </div>

      {/* Datasets and Analyses Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Datasets (2 cols) */}
        <div className="lg:col-span-2 rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-400" />
              Active Datasets
            </h3>
            <Link href="/datasets" className="text-xs font-semibold text-indigo-400 hover:underline">
              View All ({datasets.length})
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {datasets.length === 0 ? (
              <div className="py-12 text-center">
                <Database className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-300">No datasets uploaded yet</p>
                <p className="text-xs text-slate-500 mt-1">Upload a CSV/Excel file or test drive with the demo dataset</p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    onClick={handleDemoClick}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20"
                  >
                    Load Sample Data
                  </button>
                  <Link
                    href="/datasets/upload"
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                  >
                    Upload File
                  </Link>
                </div>
              </div>
            ) : (
              datasets.slice(0, 5).map((d) => (
                <div
                  key={d._id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 hover:border-indigo-500/40 transition-colors gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 uppercase font-mono font-bold text-xs">
                      {d.fileType}
                    </div>
                    <div>
                      <Link
                        href={`/datasets/${d._id}`}
                        className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 hover:text-indigo-400 transition-colors"
                      >
                        {d.name}
                      </Link>
                      <p className="text-xs text-slate-400">
                        {d.rowCount.toLocaleString()} rows • {d.columnCount} cols • Quality {d.qualityScore?.score || 95}/100
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <button
                      onClick={() => handleRunAnalysis(d._id)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold flex items-center gap-1 hover:from-indigo-600 hover:to-purple-700 shadow-md transition-all"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      Analyze
                    </button>
                    <Link
                      href={`/datasets/${d._id}`}
                      className="px-3 py-1.5 rounded-xl glass-card text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Analyses (1 col) */}
        <div className="rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              Recent Analyses
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {analyses.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">
                <Clock className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                No analyses completed yet. Click "Analyze" on any dataset.
              </div>
            ) : (
              analyses.slice(0, 5).map((a) => (
                <Link
                  key={a._id}
                  href={`/analysis/${a._id}`}
                  className="block p-3.5 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 hover:border-purple-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200 dark:text-slate-200 light:text-slate-800 truncate max-w-[160px]">
                      {a.title}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${
                        a.status === 'COMPLETED'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {a.status}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span>{a.insights?.length || 0} Insights • {a.anomalies?.length || 0} Anomalies</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
