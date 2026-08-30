'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  BarChart3,
  ShieldCheck,
  TrendingUp,
  MessageSquare,
  BookOpen,
  FileText,
  Database,
  CheckCircle2,
  Zap,
  Activity,
  Layers,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useDatasetStore } from '../store/datasetStore';

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated, demoLogin } = useAuthStore();
  const { loadDemoDataset } = useDatasetStore();

  const handleTryDemo = async () => {
    try {
      if (!isAuthenticated) {
        await demoLogin();
      }
      const dataset = await loadDemoDataset();
      router.push(`/datasets/${dataset._id}`);
    } catch (err) {
      router.push('/login');
    }
  };

  const workflowSteps = [
    { step: '01', title: 'Upload & Validate', desc: 'Securely ingest CSV & Excel files with instant schema detection and type profiling.' },
    { step: '02', title: 'Quality Diagnostics', desc: 'Deterministic Data Quality score (0–100) auditing null values, duplicates, and outliers.' },
    { step: '03', title: 'Statistical Analysis', desc: 'Exact mathematical calculation of distributions, quartiles, and Pearson correlation matrices.' },
    { step: '04', title: 'Auto Visualization', desc: 'Smart chart recommendations tailoring lines, bars, areas, and scatters to your data dimensions.' },
    { step: '05', title: 'AI Story & Insights', desc: 'Evidence-backed narrative synthesis converting metrics into executive decision intelligence.' },
  ];

  const features = [
    {
      icon: ShieldCheck,
      color: 'from-emerald-500 to-teal-600',
      title: 'Automated Data Quality Engine',
      desc: 'Detects missing cells, duplicates, unexpected data types, and potential statistical anomalies with a rigorous 100-point quality score.',
    },
    {
      icon: Activity,
      color: 'from-indigo-500 to-purple-600',
      title: 'Deterministic Analytics Engine',
      desc: 'All statistical findings are computed directly from the dataset. Numbers are 100% accurate and verifiable, never invented by AI.',
    },
    {
      icon: MessageSquare,
      color: 'from-cyan-500 to-blue-600',
      title: 'Ask Your Data (Natural Language)',
      desc: 'Ask questions in plain English. The platform compiles a safe analysis plan, executes deterministic queries, and provides answers with charts.',
    },
    {
      icon: BookOpen,
      color: 'from-purple-500 to-pink-600',
      title: '10-Part Executive Data Stories',
      desc: 'Synthesizes executive summaries, major trends, driver segments, anomalies, and prioritized strategic recommendations.',
    },
    {
      icon: BarChart3,
      color: 'from-amber-500 to-rose-600',
      title: 'Adaptive Smart Visualizations',
      desc: 'Context-aware charting automatically matches time series to gradient area charts, category distributions to bars, and correlations to scatters.',
    },
    {
      icon: FileText,
      color: 'from-blue-500 to-indigo-600',
      title: 'Printable Executive Reports',
      desc: 'Generate executive reports with KPI summaries, evidence-based insights, and actionable roadmaps ready for stakeholder distribution.',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-mesh bg-indigo-500/20 top-[-100px] left-[20%]" />
      <div className="glow-mesh bg-purple-500/15 top-[400px] right-[10%]" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <Sparkles className="w-4 h-4 text-indigo-400" />
          Evidence-Based Data Storytelling & Decision Intelligence
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-100 dark:text-slate-100 light:text-slate-900 max-w-5xl mx-auto leading-tight"
        >
          Don't just view data.{' '}
          <span className="gradient-text">Tell the story</span> behind the numbers.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-300 dark:text-slate-300 light:text-slate-600 max-w-3xl mx-auto leading-relaxed"
        >
          Transform raw CSV and Excel files into automated data-quality diagnostics,
          exact statistical calculations, interactive charts, and evidence-backed executive narratives.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={handleTryDemo}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            <Zap className="w-5 h-5 text-amber-300" />
            Try Demo Dataset (1-Click)
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-card glass-card-hover font-semibold text-base text-slate-200 dark:text-slate-200 light:text-slate-800 flex items-center justify-center gap-2"
          >
            Create Free Account
          </Link>
        </motion.div>

        {/* Hero Interactive Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 rounded-3xl glass-card p-6 sm:p-8 border border-indigo-500/25 shadow-2xl text-left max-w-5xl mx-auto"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 text-xs font-mono text-slate-400">
                DataStory AI • E-Commerce Sales Demo Dashboard
              </span>
            </div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
              Quality Score: 96/100
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
              <div className="text-xs text-slate-400 uppercase font-semibold">Total Revenue</div>
              <div className="text-2xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-1">
                ₹3,42,800
              </div>
              <div className="text-xs text-emerald-400 font-semibold mt-1">↑ +18.4% vs previous period</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
              <div className="text-xs text-slate-400 uppercase font-semibold">Top Performing Segment</div>
              <div className="text-2xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-1">
                Technology (48%)
              </div>
              <div className="text-xs text-indigo-400 font-semibold mt-1">Highest profit contribution</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
              <div className="text-xs text-slate-400 uppercase font-semibold">Detected Anomaly</div>
              <div className="text-2xl font-extrabold text-rose-400 mt-1">March Spike (+61%)</div>
              <div className="text-xs text-slate-400 font-semibold mt-1">Driven by Enterprise Cluster order</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Product Workflow Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold text-indigo-400 tracking-wider">The Engine</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-2">
            The Evidence-Based Analytics Pipeline
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto mt-2">
            Deterministic calculations guarantee that AI explains your actual numbers rather than inventing them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {workflowSteps.map((step, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl glass-card glass-card-hover border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 relative flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-black text-indigo-500/40">{step.step}</span>
                <h3 className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs uppercase font-bold text-purple-400 tracking-wider">Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-2">
            Everything You Need for Decision Intelligence
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-3xl glass-card glass-card-hover border border-slate-800/70 dark:border-slate-800/70 light:border-slate-200"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white shadow-lg mb-5`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2.5 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="rounded-3xl p-10 sm:p-14 bg-gradient-to-br from-indigo-900/60 via-purple-900/50 to-slate-950 border border-indigo-500/30 relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Ready to Turn Raw Data into Actionable Stories?
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Upload your CSV or Excel files now or test the sample e-commerce dataset in seconds.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleTryDemo}
                className="px-8 py-4 rounded-2xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-100 shadow-xl transition-all"
              >
                Test Drive with Demo Dataset
              </button>
              <Link
                href="/register"
                className="px-8 py-4 rounded-2xl glass-card text-white font-semibold text-sm hover:border-indigo-400/50 transition-all"
              >
                Sign Up Free
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
