'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Database,
  Play,
  ArrowLeft,
  Calendar,
  Layers,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Hash,
  Type,
} from 'lucide-react';
import { useDatasetStore } from '../../../store/datasetStore';
import { useAnalysisStore } from '../../../store/analysisStore';
import { QualityScoreGauge } from '../../../components/QualityScoreGauge';
import { DataExplorerTable } from '../../../components/DataExplorerTable';

export default function DatasetProfilePage() {
  const params = useParams();
  const router = useRouter();
  const datasetId = params.id as string;

  const { getDatasetById, currentDataset, loading: datasetLoading } = useDatasetStore();
  const { createAnalysis, loading: analysisLoading } = useAnalysisStore();
  const [error, setError] = useState('');

  useEffect(() => {
    if (datasetId) {
      getDatasetById(datasetId).catch((err) => setError(err.message));
    }
  }, [datasetId, getDatasetById]);

  const handleStartAnalysis = async () => {
    try {
      const analysis = await createAnalysis(datasetId);
      router.push(`/analysis/${analysis._id}`);
    } catch (err: any) {
      alert(err.message || 'Failed to start analysis');
    }
  };

  if (datasetLoading && !currentDataset) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 text-slate-400">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mr-3" />
        Loading dataset profile...
      </div>
    );
  }

  if (error || !currentDataset) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 py-16 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-100">Dataset Not Found</h2>
        <p className="text-xs text-slate-400 mt-1">{error || 'Could not retrieve dataset details.'}</p>
        <Link
          href="/datasets"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Datasets
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back Link and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div className="flex items-center gap-3">
          <Link
            href="/datasets"
            className="p-2 rounded-xl glass-card text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase font-bold text-indigo-400 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                {currentDataset.fileType}
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
                {currentDataset.name}
              </h1>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              File: {currentDataset.originalFileName} • {(currentDataset.fileSize / (1024 * 1024)).toFixed(2)} MB • Uploaded on {new Date(currentDataset.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <button
          onClick={handleStartAnalysis}
          disabled={analysisLoading}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xs font-bold shadow-xl shadow-indigo-500/25 flex items-center justify-center gap-2 hover:opacity-95 transition-all"
        >
          <Play className="w-4 h-4 fill-white" />
          {analysisLoading ? 'Initiating Pipeline...' : 'Run Full AI Analysis'}
        </button>
      </div>

      {/* Overview Stats & Quality Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dataset Metadata (1 col) */}
        <div className="rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 dark:text-slate-200 light:text-slate-900 uppercase tracking-wider">
            Dataset Summary
          </h3>
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200">
              <span className="text-slate-400">Total Rows</span>
              <span className="font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                {currentDataset.rowCount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200">
              <span className="text-slate-400">Total Columns</span>
              <span className="font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                {currentDataset.columnCount}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200">
              <span className="text-slate-400">Numeric Columns</span>
              <span className="font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                {currentDataset.columns.filter((c) => c.type === 'numeric').length}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200">
              <span className="text-slate-400">Categorical / Text</span>
              <span className="font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                {currentDataset.columns.filter((c) => c.type === 'categorical' || c.type === 'text').length}
              </span>
            </div>
          </div>
        </div>

        {/* Quality Score Gauge (2 cols) */}
        <div className="lg:col-span-2">
          <QualityScoreGauge qualityScore={currentDataset.qualityScore} />
        </div>
      </div>

      {/* Schema Attributes Breakdown */}
      <div className="rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
        <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          Detected Schema & Statistical Summary
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-4 py-3 font-semibold">Column Name</th>
                <th className="px-4 py-3 font-semibold">Inferred Type</th>
                <th className="px-4 py-3 font-semibold">Null %</th>
                <th className="px-4 py-3 font-semibold">Distinct Values</th>
                <th className="px-4 py-3 font-semibold">Min / Max</th>
                <th className="px-4 py-3 font-semibold">Mean / Median</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 dark:divide-slate-800/50 light:divide-slate-200 font-mono">
              {currentDataset.columns.map((col) => (
                <tr key={col.name} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-2.5 font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 font-sans">
                    {col.name}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 dark:bg-slate-800 light:bg-slate-200 text-indigo-300 dark:text-indigo-300 light:text-indigo-700">
                      {col.type}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-300">
                    {col.missingPercentage > 0 ? (
                      <span className="text-amber-400">{col.missingPercentage}%</span>
                    ) : (
                      <span className="text-emerald-400">0%</span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-slate-300">{col.uniqueCount}</td>
                  <td className="px-4 py-2.5 text-slate-300">
                    {col.min !== undefined && col.max !== undefined ? `${col.min} → ${col.max}` : '—'}
                  </td>
                  <td className="px-4 py-2.5 text-slate-300">
                    {col.mean !== undefined ? `${col.mean} (med: ${col.median})` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Data Explorer Table */}
      <DataExplorerTable
        datasetId={currentDataset._id}
        columns={currentDataset.columns}
        totalRows={currentDataset.rowCount}
      />
    </div>
  );
}
