'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { Anomaly } from '../types';

interface AnomalyCardProps {
  anomaly: Anomaly;
  index?: number;
}

export const AnomalyCard: React.FC<AnomalyCardProps> = ({ anomaly, index = 0 }) => {
  const isHigh = anomaly.severity === 'high';

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`rounded-2xl p-4.5 border transition-all ${
        isHigh
          ? 'bg-rose-500/5 border-rose-500/20 hover:border-rose-500/40'
          : 'bg-amber-500/5 border-amber-500/20 hover:border-amber-500/40'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              isHigh ? 'bg-rose-500/15 text-rose-400' : 'bg-amber-500/15 text-amber-400'
            }`}
          >
            {anomaly.type === 'sudden_spike' ? (
              <ArrowUpRight className="w-4 h-4" />
            ) : anomaly.type === 'sudden_drop' ? (
              <ArrowDownRight className="w-4 h-4" />
            ) : (
              <Activity className="w-4 h-4" />
            )}
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-800">
            {anomaly.column}
          </span>
        </div>

        <span
          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
            isHigh ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
          }`}
        >
          {anomaly.severity} Severity
        </span>
      </div>

      <p className="text-xs text-slate-200 dark:text-slate-200 light:text-slate-800 font-medium mt-2.5 leading-relaxed">
        {anomaly.description}
      </p>

      <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-800/40 dark:border-slate-800/40 light:border-slate-200">
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Expected Range</span>
          <p className="text-xs font-bold text-slate-300 dark:text-slate-300 light:text-slate-700">
            {anomaly.expectedRange}
          </p>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Deviation</span>
          <p className={`text-xs font-bold ${isHigh ? 'text-rose-400' : 'text-amber-400'}`}>
            {anomaly.deviation}
          </p>
        </div>
      </div>

      {anomaly.possibleContributors && anomaly.possibleContributors.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {anomaly.possibleContributors.map((c, i) => (
            <span
              key={i}
              className="text-[10px] px-2 py-0.5 rounded bg-slate-800/60 dark:bg-slate-800/60 light:bg-slate-200 text-slate-300 dark:text-slate-300 light:text-slate-700"
            >
              {c}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
};
