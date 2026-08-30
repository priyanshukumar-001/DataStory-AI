'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Settings, ShieldCheck, Sparkles, Sun, Moon, Cpu, Server, Key } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { api } from '../../services/api';

export default function SettingsPage() {
  const router = useRouter();
  const { user, isAuthenticated, loading: authLoading } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const [health, setHealth] = useState<any>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
      return;
    }
    api.get('/health').then((res) => setHealth(res.data)).catch(() => {});
  }, [isAuthenticated, authLoading, router]);

  return (
    <div className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight flex items-center gap-3">
          <Settings className="w-7 h-7 text-indigo-400" />
          Settings & Environment
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage application appearance, user profile, and AI provider configurations
        </p>
      </div>

      {/* User Profile */}
      <div className="rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
        <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-4">
          Analyst Profile
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <span className="text-slate-400 uppercase font-bold text-[10px]">Name</span>
            <p className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-1">
              {user?.name || 'Analyst'}
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <span className="text-slate-400 uppercase font-bold text-[10px]">Email</span>
            <p className="text-sm font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mt-1">
              {user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Theme Preferences */}
      <div className="rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
        <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900 mb-2">
          Interface Theme
        </h3>
        <p className="text-xs text-slate-400 mb-4">Select your preferred color mode</p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-2xl border flex items-center justify-between text-left transition-all ${
              theme === 'dark'
                ? 'bg-indigo-500/15 border-indigo-500 text-indigo-300'
                : 'glass-card border-slate-800/80 text-slate-400'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-indigo-400">
                <Moon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-100">Dark Obsidian</div>
                <div className="text-[11px] text-slate-400">High contrast for data visualization</div>
              </div>
            </div>
            {theme === 'dark' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-400" />}
          </button>

          <button
            onClick={() => setTheme('light')}
            className={`p-4 rounded-2xl border flex items-center justify-between text-left transition-all ${
              theme === 'light'
                ? 'bg-indigo-500/15 border-indigo-500 text-indigo-600'
                : 'glass-card border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-amber-500">
                <Sun className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Light Porcelain</div>
                <div className="text-[11px] text-slate-500">Clean daytime view</div>
              </div>
            </div>
            {theme === 'light' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />}
          </button>
        </div>
      </div>

      {/* AI Provider Strategy & Health */}
      <div className="rounded-3xl glass-card p-6 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
              AI Provider Cascade & Fallback
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-tier failover hierarchy ensuring zero downtime
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Engine Operational
          </span>
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">1</div>
              <div>
                <span className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-900">Primary: OpenRouter AI</span>
                <p className="text-[10px] text-slate-400">Claude 3.5 Sonnet / Multi-model endpoint</p>
              </div>
            </div>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${health?.aiProviders?.openRouterConfigured ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
              {health?.aiProviders?.openRouterConfigured ? 'Configured' : 'Optional (Fallback Active)'}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">2</div>
              <div>
                <span className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-900">Secondary: Google Gemini API</span>
                <p className="text-[10px] text-slate-400">Gemini 1.5 Flash / Fast synthesis</p>
              </div>
            </div>
            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${health?.aiProviders?.geminiConfigured ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-400'}`}>
              {health?.aiProviders?.geminiConfigured ? 'Configured' : 'Optional (Fallback Active)'}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">3</div>
              <div>
                <span className="font-bold text-slate-200 dark:text-slate-200 light:text-slate-900">Offline Fallback: Deterministic Rule Engine</span>
                <p className="text-[10px] text-slate-400">Mathematical synthesis with zero external dependencies</p>
              </div>
            </div>
            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
              Always Active (100%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
