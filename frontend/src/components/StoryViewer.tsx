'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Sparkles, Compass, ArrowRight, ShieldAlert, Award } from 'lucide-react';
import { Story } from '../types';

interface StoryViewerProps {
  story: Story;
}

export const StoryViewer: React.FC<StoryViewerProps> = ({ story }) => {
  return (
    <div className="space-y-6">
      {/* Story Header */}
      <div className="rounded-3xl glass-card p-8 border border-indigo-500/25 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Executive Data Story ({story.generatedBy.replace('_', ' ').toUpperCase()})
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
            {story.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed max-w-4xl">
            {story.executiveSummary}
          </p>
        </div>
        <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Story Sections */}
      <div className="space-y-4">
        {story.sections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            className="rounded-2xl glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 font-bold text-xs flex items-center justify-center border border-indigo-500/20">
                {section.order}
              </span>
              <h3 className="text-lg font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                {section.title}
              </h3>
            </div>
            {section.subtitle && (
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 ml-9">
                {section.subtitle}
              </p>
            )}

            <div className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed ml-9 space-y-2 whitespace-pre-line">
              {section.content}
            </div>

            {section.keyTakeaway && (
              <div className="mt-4 ml-9 p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/15 flex items-center gap-2.5 text-xs text-indigo-300 font-medium">
                <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{section.keyTakeaway}</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Strategic Recommendations */}
      {story.recommendations && story.recommendations.length > 0 && (
        <div className="rounded-3xl glass-card p-8 border border-purple-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                Actionable Recommendations & Next Steps
              </h3>
              <p className="text-xs text-slate-400">Prioritized decision intelligence roadmap</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {story.recommendations.map((rec, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {rec.area}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        rec.priority === 'high'
                          ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                          : rec.priority === 'medium'
                          ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                          : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {rec.priority} Priority
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-2">
                    {rec.action}
                  </h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{rec.rationale}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/50 dark:border-slate-800/50 light:border-slate-200 text-xs font-semibold text-purple-400">
                  Impact: {rec.expectedImpact}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
