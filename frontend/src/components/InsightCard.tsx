'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Lightbulb, Compass, ArrowRight } from 'lucide-react';
import { Insight } from '../types';

interface InsightCardProps {
  insight: Insight;
  index?: number;
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight, index = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="rounded-2xl glass-card glass-card-hover p-5 border border-indigo-500/15"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            {insight.isAiGenerated ? (
              <Sparkles className="w-4 h-4 text-indigo-400" />
            ) : (
              <Lightbulb className="w-4 h-4 text-amber-400" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
              {insight.title}
            </h4>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400">
              Type: {insight.type}
            </span>
          </div>
        </div>

        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          {Math.round(insight.confidence * 100)}% Confidence
        </span>
      </div>

      {/* Evidence */}
      <div className="mt-3.5 p-2.5 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Evidence</div>
        <p className="text-xs text-slate-200 dark:text-slate-200 light:text-slate-800 font-medium mt-0.5">
          {insight.evidence}
        </p>
      </div>

      {/* Interpretation */}
      <p className="mt-3 text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed">
        {insight.interpretation}
      </p>

      {/* Recommendation */}
      <div className="mt-3.5 pt-3 border-t border-slate-800/50 dark:border-slate-800/50 light:border-slate-200 flex items-start gap-2">
        <Compass className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider">Actionable Next Step</span>
          <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 font-medium mt-0.5">
            {insight.recommendation}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
