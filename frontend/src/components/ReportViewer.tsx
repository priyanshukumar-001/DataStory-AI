'use client';

import React from 'react';
import { Printer, Download, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Report } from '../types';

interface ReportViewerProps {
  report: Report;
}

export const ReportViewer: React.FC<ReportViewerProps> = ({ report }) => {
  const content = report.content;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHtml = () => {
    const element = document.getElementById('printable-report-content');
    if (!element) return;
    const htmlContent = `<!DOCTYPE html><html><head><title>${report.title}</title><style>body{font-family:sans-serif;padding:40px;line-height:1.6;color:#1e293b;}h1,h2,h3{color:#0f172a;}.badge{display:inline-block;padding:2px 8px;border-radius:4px;font-size:12px;background:#e2e8f0;}.card{border:1px solid #cbd5e1;padding:16px;border-radius:8px;margin-bottom:16px;}</style></head><body>${element.innerHTML}</body></html>`;
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${report.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.html`;
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Action Toolbar */}
      <div className="flex items-center justify-between no-print">
        <div>
          <h2 className="text-xl font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
            Executive Report Preview
          </h2>
          <p className="text-xs text-slate-400">Ready for distribution, export, and executive briefing</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadHtml}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-slate-200 hover:text-white"
          >
            <Download className="w-4 h-4 text-indigo-400" />
            Download HTML
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Printable Report Document */}
      <div
        id="printable-report-content"
        className="rounded-3xl glass-card p-8 sm:p-12 space-y-8 bg-slate-900/90 dark:bg-slate-900/90 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200"
      >
        {/* Header */}
        <div className="border-b border-slate-800 dark:border-slate-800 light:border-slate-200 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
              DataStory AI • Decision Intelligence Report
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900">
              {report.title}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Dataset: {content.datasetName} | Date: {content.analysisDate}
            </p>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Data Quality</div>
              <div className="text-lg font-black text-indigo-400">{content.qualityScore}/100</div>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <div>
          <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-2 uppercase tracking-wide">
            1. Executive Summary
          </h3>
          <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50 p-4 rounded-xl border border-slate-800/40 dark:border-slate-800/40 light:border-slate-200">
            {content.executiveSummary}
          </p>
        </div>

        {/* Key Metrics Snapshot */}
        {content.kpiCards && content.kpiCards.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-3 uppercase tracking-wide">
              2. Key Performance Indicators
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {content.kpiCards.map((kpi, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-950/50 dark:bg-slate-950/50 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200"
                >
                  <span className="text-[10px] uppercase font-bold text-slate-400">{kpi.label}</span>
                  <div className="text-lg font-black text-slate-100 dark:text-slate-100 light:text-slate-900 mt-1">
                    {kpi.value}
                  </div>
                  {kpi.change && <span className="text-xs text-emerald-400 font-semibold">{kpi.change}</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Findings */}
        {content.keyInsights && content.keyInsights.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-3 uppercase tracking-wide">
              3. Evidence-Based Insights
            </h3>
            <div className="space-y-3">
              {content.keyInsights.map((ins, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50 border border-slate-800/50 dark:border-slate-800/50 light:border-slate-200"
                >
                  <h4 className="text-sm font-bold text-slate-200 dark:text-slate-200 light:text-slate-900">
                    {ins.title}
                  </h4>
                  <div className="text-xs text-indigo-400 font-mono mt-1 font-semibold">
                    Evidence: {ins.evidence}
                  </div>
                  <p className="text-xs text-slate-300 dark:text-slate-300 light:text-slate-700 mt-1 leading-relaxed">
                    {ins.interpretation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Anomalies */}
        {content.anomaliesSummary && content.anomaliesSummary.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-3 uppercase tracking-wide">
              4. Detected Anomalies & Outliers
            </h3>
            <div className="space-y-2">
              {content.anomaliesSummary.map((anom, i) => (
                <div
                  key={i}
                  className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/20 text-xs text-slate-300 dark:text-slate-300 light:text-slate-800 flex items-start gap-2"
                >
                  <span className="font-bold text-rose-400 uppercase text-[10px] px-2 py-0.5 rounded bg-rose-500/10 shrink-0">
                    {anom.severity}
                  </span>
                  <span>{anom.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {content.recommendations && content.recommendations.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-3 uppercase tracking-wide">
              5. Strategic Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {content.recommendations.map((rec, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-950/40 dark:bg-slate-950/40 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-slate-400">{rec.area}</span>
                    <span className="text-[10px] font-bold text-indigo-400 uppercase">{rec.priority} priority</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-200 dark:text-slate-200 light:text-slate-900 mt-1">
                    {rec.action}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">{rec.rationale}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Methodology */}
        <div className="pt-4 border-t border-slate-800/60 text-xs text-slate-500">
          <span className="font-semibold uppercase tracking-wider">Methodology:</span> {content.methodology}
        </div>
      </div>
    </div>
  );
};
