'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { QualityScore } from '../types';

interface QualityScoreGaugeProps {
  qualityScore: QualityScore;
}

export const QualityScoreGauge: React.FC<QualityScoreGaugeProps> = ({ qualityScore }) => {
  const score = qualityScore?.score ?? 90;

  const getScoreColor = () => {
    if (score >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 70) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  const getScoreLabel = () => {
    if (score >= 85) return 'High Reliability';
    if (score >= 70) return 'Moderate Quality';
    return 'Requires Attention';
  };

  const metrics = [
    {
      label: 'Missing Values',
      status: (qualityScore?.missingPercentage ?? 0) < 5 ? 'pass' : 'warn',
      detail: `${qualityScore?.missingPercentage ?? 0}% null`,
    },
    {
      label: 'Duplicates',
      status: (qualityScore?.duplicatePercentage ?? 0) < 1 ? 'pass' : 'warn',
      detail: `${qualityScore?.totalDuplicates ?? 0} rows`,
    },
    {
      label: 'Type Consistency',
      status: (qualityScore?.consistencyScore ?? 100) > 85 ? 'pass' : 'warn',
      detail: 'Consistent schema',
    },
    {
      label: 'Outliers Detected',
      status: (qualityScore?.potentialOutliersCount ?? 0) === 0 ? 'pass' : 'warn',
      detail: `${qualityScore?.potentialOutliersCount ?? 0} potential`,
    },
  ];

  return (
    <div className="rounded-2xl glass-card p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
              Data Quality Engine
            </h4>
            <p className="text-xs text-slate-400">Deterministic health & hygiene assessment</p>
          </div>
        </div>

        {/* Score Badge */}
        <div className={`flex items-center gap-2.5 px-4 py-2 rounded-xl border ${getScoreColor()}`}>
          <div className="text-2xl font-black">{score}</div>
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase font-bold tracking-wider opacity-80">Score</div>
            <div className="text-xs font-semibold">{getScoreLabel()}</div>
          </div>
        </div>
      </div>

      {/* Metric Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-slate-900/50 dark:bg-slate-900/50 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">{m.label}</span>
              {m.status === 'pass' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-amber-400" />
              )}
            </div>
            <div className="text-sm font-bold text-slate-200 dark:text-slate-200 light:text-slate-800 mt-1">
              {m.detail}
            </div>
          </div>
        ))}
      </div>

      {/* Quality Issues Feed */}
      {qualityScore?.issues && qualityScore.issues.length > 0 && (
        <div className="mt-4 space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quality Observations</div>
          {qualityScore.issues.slice(0, 3).map((issue, i) => (
            <div
              key={i}
              className="flex items-start gap-2.5 p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/15 text-xs text-amber-300/90"
            >
              <Info className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <span>{issue.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
