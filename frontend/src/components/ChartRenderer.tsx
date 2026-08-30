'use client';

import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ScatterChart,
  Scatter,
  ComposedChart,
} from 'recharts';
import { ChartData } from '../types';
import { useThemeStore } from '../store/themeStore';

interface ChartRendererProps {
  chart: ChartData;
  height?: number;
}

const COLOR_PALETTE = [
  '#6366f1', // Indigo
  '#06b6d4', // Cyan
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#ec4899', // Pink
  '#8b5cf6', // Purple
  '#3b82f6', // Blue
  '#14b8a6', // Teal
];

export const ChartRenderer: React.FC<ChartRendererProps> = ({ chart, height = 300 }) => {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';

  const gridColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)';
  const textColor = isDark ? '#94a3b8' : '#64748b';

  const customTooltipStyle = {
    backgroundColor: isDark ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
    borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    borderRadius: '12px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
    color: isDark ? '#f8fafc' : '#0f172a',
    padding: '8px 12px',
    fontSize: '12px',
  };

  const renderChart = () => {
    switch (chart.type) {
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <AreaChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                {chart.yAxisKeys.map((key, i) => (
                  <linearGradient key={key} id={`color-${key}-${chart.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLOR_PALETTE[i % COLOR_PALETTE.length]} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={COLOR_PALETTE[i % COLOR_PALETTE.length]} stopOpacity={0.0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey={chart.xAxisKey} stroke={textColor} fontSize={11} tickLine={false} />
              <YAxis stroke={textColor} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              {chart.yAxisKeys.length > 1 && <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />}
              {chart.yAxisKeys.map((key, i) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={COLOR_PALETTE[i % COLOR_PALETTE.length]}
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill={`url(#color-${key}-${chart.id})`}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey={chart.xAxisKey} stroke={textColor} fontSize={11} tickLine={false} />
              <YAxis stroke={textColor} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              {chart.yAxisKeys.length > 1 && <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />}
              {chart.yAxisKeys.map((key, i) => (
                <Bar
                  key={key}
                  dataKey={key}
                  fill={COLOR_PALETTE[i % COLOR_PALETTE.length]}
                  radius={[6, 6, 0, 0]}
                  maxBarSize={45}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'pie':
        const primaryKey = chart.yAxisKeys[0] || 'value';
        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={chart.data}
                dataKey={primaryKey}
                nameKey={chart.xAxisKey}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={85}
                paddingAngle={4}
              >
                {chart.data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLOR_PALETTE[index % COLOR_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'composed':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ComposedChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey={chart.xAxisKey} stroke={textColor} fontSize={11} tickLine={false} />
              <YAxis stroke={textColor} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              {chart.yAxisKeys.slice(0, 2).map((key, i) => (
                <Bar key={key} dataKey={key} fill={COLOR_PALETTE[i]} radius={[4, 4, 0, 0]} maxBarSize={35} />
              ))}
              {chart.yAxisKeys.slice(2).map((key, i) => (
                <Line key={key} type="monotone" dataKey={key} stroke={COLOR_PALETTE[i + 2]} strokeWidth={3} dot={{ r: 4 }} />
              ))}
            </ComposedChart>
          </ResponsiveContainer>
        );

      case 'scatter':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <ScatterChart margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis type="number" dataKey={chart.xAxisKey} name={chart.xAxisKey} stroke={textColor} fontSize={11} />
              <YAxis type="number" dataKey={chart.yAxisKeys[0]} name={chart.yAxisKeys[0]} stroke={textColor} fontSize={11} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={customTooltipStyle} />
              <Scatter name="Data Distribution" data={chart.data} fill="#818cf8" />
            </ScatterChart>
          </ResponsiveContainer>
        );

      default:
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={chart.data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey={chart.xAxisKey} stroke={textColor} fontSize={11} tickLine={false} />
              <YAxis stroke={textColor} fontSize={11} tickLine={false} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              {chart.yAxisKeys.map((key, i) => (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={COLOR_PALETTE[i % COLOR_PALETTE.length]}
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 6 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="rounded-2xl glass-card p-5">
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-slate-100 dark:text-slate-100 light:text-slate-900">
            {chart.title}
          </h4>
          {chart.category && (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              {chart.category}
            </span>
          )}
        </div>
        {chart.description && (
          <p className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
            {chart.description}
          </p>
        )}
      </div>

      <div className="w-full pt-1">{renderChart()}</div>
    </div>
  );
};
