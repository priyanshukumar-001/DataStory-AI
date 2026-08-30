'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Sparkles, Database, BarChart2, Table as TableIcon, HelpCircle } from 'lucide-react';
import { useAnalysisStore } from '../store/analysisStore';
import { ChartRenderer } from './ChartRenderer';

interface AskDataConsoleProps {
  analysisId: string;
}

const STARTER_QUESTIONS = [
  'Which region generated the highest revenue?',
  'What is the total revenue and profit margin?',
  'Compare revenue across product categories',
  'Find unusual transactions and anomalies',
];

export const AskDataConsole: React.FC<AskDataConsoleProps> = ({ analysisId }) => {
  const { askQuestion } = useAnalysisStore();
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{
    type: 'user' | 'assistant';
    content: string;
    evidence?: string;
    data?: any[];
    chartRecommendation?: any;
  }>>([]);

  const handleSubmit = async (e?: React.FormEvent, customQ?: string) => {
    if (e) e.preventDefault();
    const query = customQ || question;
    if (!query.trim() || loading) return;

    const userMsg = { type: 'user' as const, content: query };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion('');
    setLoading(true);

    try {
      const res = await askQuestion(analysisId, query);
      const assistantMsg = {
        type: 'assistant' as const,
        content: res.explanation || res.answer,
        evidence: res.evidence,
        data: res.data,
        chartRecommendation: res.chartRecommendation,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          type: 'assistant' as const,
          content: 'Sorry, I could not process that question against the dataset. Please try a different query.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl glass-card p-6 border border-indigo-500/20">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
              Ask Your Data (Natural Language Engine)
            </h4>
            <p className="text-xs text-slate-400">
              Deterministic schema-aware computation + AI explanation
            </p>
          </div>
        </div>
      </div>

      {/* Suggested Starter Chips */}
      {messages.length === 0 && (
        <div className="my-5">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            Suggested Questions
          </p>
          <div className="flex flex-wrap gap-2">
            {STARTER_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSubmit(undefined, q)}
                className="text-xs px-3 py-1.5 rounded-xl glass-card glass-card-hover text-slate-300 dark:text-slate-300 light:text-slate-700 hover:border-indigo-500/40 text-left transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Stream */}
      <div className="space-y-4 my-4 max-h-[420px] overflow-y-auto pr-1">
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  msg.type === 'user'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-md'
                    : 'glass-card border-slate-700/60 dark:border-slate-700/60 light:border-slate-300 text-slate-200 dark:text-slate-200 light:text-slate-900'
                }`}
              >
                <p>{msg.content}</p>

                {msg.evidence && (
                  <div className="mt-2.5 pt-2 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 text-[11px] text-slate-400 font-mono">
                    <span className="font-bold text-indigo-400">Evidence:</span> {msg.evidence}
                  </div>
                )}

                {msg.data && msg.data.length > 0 && (
                  <div className="mt-3 overflow-x-auto rounded-xl border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
                    <table className="w-full text-[11px] text-left">
                      <thead className="bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-400 uppercase">
                        <tr>
                          {Object.keys(msg.data[0]).map((k) => (
                            <th key={k} className="px-2.5 py-1.5 font-semibold">
                              {k}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50">
                        {msg.data.slice(0, 5).map((row, rIdx) => (
                          <tr key={rIdx}>
                            {Object.values(row).map((val: any, cIdx) => (
                              <td key={cIdx} className="px-2.5 py-1.5 font-mono">
                                {typeof val === 'number' ? val.toLocaleString() : String(val)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex items-center gap-2 p-3 rounded-2xl glass-card text-xs text-indigo-400 animate-pulse">
            <Sparkles className="w-4 h-4 animate-spin" />
            Executing safe schema computation & generating AI interpretation...
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={(e) => handleSubmit(e)} className="mt-3 flex items-center gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about your dataset (e.g. Which region leads in revenue?)"
          className="flex-1 px-4 py-3 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-sm text-slate-100 dark:text-slate-100 light:text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-4 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm disabled:opacity-50 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/25 transition-all flex items-center gap-1.5"
        >
          <Send className="w-4 h-4" />
          Ask
        </button>
      </form>
    </div>
  );
};
