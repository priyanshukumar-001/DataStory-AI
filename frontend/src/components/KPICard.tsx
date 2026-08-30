'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Database, BarChart3, ShieldCheck, Activity } from 'lucide-react';

interface KPICardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  helperText?: string;
  icon?: string;
  index?: number;
}

export const KPICard: React.FC<KPICardProps> = ({
  label,
  value,
  change,
  isPositive = true,
  helperText,
  icon,
  index = 0,
}) => {
  const renderIcon = () => {
    switch (icon) {
      case 'database':
        return <Database className="w-5 h-5 text-indigo-400" />;
      case 'trending-up':
        return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case 'bar-chart':
        return <BarChart3 className="w-5 h-5 text-cyan-400" />;
      case 'shield-check':
        return <ShieldCheck className="w-5 h-5 text-purple-400" />;
      default:
        return <Activity className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="relative overflow-hidden rounded-2xl glass-card glass-card-hover p-5 group"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <div className="w-9 h-9 rounded-xl bg-slate-800/50 dark:bg-slate-800/50 light:bg-slate-100 flex items-center justify-center group-hover:scale-110 transition-transform">
          {renderIcon()}
        </div>
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-slate-100 light:text-slate-900 tracking-tight">
          {value}
        </h3>
        {change && (
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full ${
              isPositive
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
            }`}
          >
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}
          </span>
        )}
      </div>

      {helperText && (
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
          {helperText}
        </p>
      )}

      {/* Decorative gradient glow on card edge */}
      <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-xl group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all pointer-events-none" />
    </motion.div>
  );
};
