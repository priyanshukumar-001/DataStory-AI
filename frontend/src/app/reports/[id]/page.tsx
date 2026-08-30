'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { api } from '../../../services/api';
import { Report } from '../../../types';
import { ReportViewer } from '../../../components/ReportViewer';

export default function ReportDetailPage() {
  const params = useParams();
  const reportId = params.id as string;

  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (reportId) {
      api
        .get(`/reports/${reportId}`)
        .then((res) => setReport(res.data.data.report))
        .catch((err) => setError(err.response?.data?.error?.message || 'Failed to load report'))
        .finally(() => setLoading(false));
    }
  }, [reportId]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 text-slate-400">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mr-3" />
        Loading executive report...
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 py-16 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-slate-100">Report Not Found</h2>
        <p className="text-xs text-slate-400 mt-1">{error || 'Could not retrieve report.'}</p>
        <Link
          href="/reports"
          className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Reports
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="no-print">
        <Link
          href="/reports"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl glass-card text-xs font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          All Reports
        </Link>
      </div>

      <ReportViewer report={report} />
    </div>
  );
}
