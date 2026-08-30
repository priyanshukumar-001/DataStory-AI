'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FileText, ArrowRight, Trash2, ShieldCheck, Printer } from 'lucide-react';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { Report } from '../../types';

export default function ReportsListPage() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuthStore();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    if (isAuthenticated) {
      api
        .get('/reports')
        .then((res) => setReports(res.data.data.reports))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isAuthenticated, authLoading, router]);

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Delete report "${title}"?`)) {
      try {
        await api.delete(`/reports/${id}`);
        setReports((prev) => prev.filter((r) => r._id !== id));
      } catch (err: any) {
        alert('Failed to delete report');
      }
    }
  };

  return (
    <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight flex items-center gap-3">
            <FileText className="w-7 h-7 text-indigo-400" />
            Generated Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Executive briefs with KPI summaries, visualizations, quality audits, and strategic roadmaps
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading executive reports...
        </div>
      ) : reports.length === 0 ? (
        <div className="py-20 text-center rounded-3xl glass-card border border-slate-800/80">
          <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-200">No reports generated yet</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Open any active analysis and click "Generate Report" to produce an executive intelligence document.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-bold shadow-lg"
          >
            Go to Dashboard
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((r) => (
            <div
              key={r._id}
              className="rounded-3xl glass-card glass-card-hover p-6 border border-indigo-500/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                    {r.format.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-3 line-clamp-2">
                  {r.title}
                </h3>

                <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                  {r.content?.executiveSummary}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Score: {r.content?.qualityScore}/100
                  </span>
                  <span>{r.content?.keyInsights?.length || 0} Insights</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => handleDelete(r._id, r.title)}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <Link
                  href={`/reports/${r._id}`}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md"
                >
                  View Report
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
