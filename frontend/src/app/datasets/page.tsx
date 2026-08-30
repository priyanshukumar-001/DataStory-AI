'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Database,
  Upload,
  Zap,
  Search,
  Trash2,
  Play,
  ArrowRight,
  ShieldCheck,
  Calendar,
  FileSpreadsheet,
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useDatasetStore } from '../../store/datasetStore';
import { useAnalysisStore } from '../../store/analysisStore';

export default function DatasetsListPage() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuthStore();
  const { datasets, fetchDatasets, deleteDataset, loadDemoDataset, loading } = useDatasetStore();
  const { createAnalysis } = useAnalysisStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    if (isAuthenticated) {
      fetchDatasets();
    }
  }, [isAuthenticated, authLoading, router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchDatasets(search);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete dataset "${name}"?`)) {
      try {
        await deleteDataset(id);
      } catch (err: any) {
        alert(err.message || 'Failed to delete dataset');
      }
    }
  };

  const handleAnalyze = async (datasetId: string) => {
    try {
      const analysis = await createAnalysis(datasetId);
      router.push(`/analysis/${analysis._id}`);
    } catch (err: any) {
      alert(err.message || 'Failed to initiate analysis');
    }
  };

  const handleDemoLoad = async () => {
    try {
      const demo = await loadDemoDataset();
      router.push(`/datasets/${demo._id}`);
    } catch (err: any) {
      alert(err.message || 'Failed to load demo dataset');
    }
  };

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight flex items-center gap-3">
            <Database className="w-7 h-7 text-indigo-400" />
            Dataset Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Upload, profile, explore, and run intelligence analyses on your data
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDemoLoad}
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

      {/* Search Filter */}
      <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-md">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search datasets by name..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-xs text-slate-200 dark:text-slate-200 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
        >
          Search
        </button>
      </form>

      {/* Dataset Grid */}
      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading your datasets...
        </div>
      ) : datasets.length === 0 ? (
        <div className="py-20 text-center rounded-3xl glass-card border border-slate-800/80">
          <FileSpreadsheet className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-200">No datasets found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Upload your CSV or Excel files to begin statistical profiling and storytelling.
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={handleDemoLoad}
              className="px-4 py-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold"
            >
              Load Demo Dataset
            </button>
            <Link
              href="/datasets/upload"
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              Upload File
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {datasets.map((d, idx) => (
            <motion.div
              key={d._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-3xl glass-card glass-card-hover p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                    {d.fileType}
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Quality: {d.qualityScore?.score || 95}/100
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-3 truncate">
                  {d.name}
                </h3>

                <p className="text-xs text-slate-400 mt-1 truncate">
                  Original: {d.originalFileName}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-4 p-3 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Rows</span>
                    <p className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">
                      {d.rowCount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] uppercase font-bold">Columns</span>
                    <p className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-800">
                      {d.columnCount}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleDelete(d._id, d.name)}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  title="Delete Dataset"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/datasets/${d._id}`}
                    className="px-3 py-1.5 rounded-xl glass-card text-xs font-semibold text-slate-200 hover:text-white"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => handleAnalyze(d._id)}
                    className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-bold flex items-center gap-1.5 hover:from-indigo-600 hover:to-purple-700 shadow-md transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Analyze
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
