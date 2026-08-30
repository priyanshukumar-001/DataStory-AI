import { IChartData } from '../models/Analysis';
import { computeCategoricalBreakdown, computeTimeSeriesAggregation } from './deterministicStats';

export function generateRecommendedCharts(
  rows: Record<string, any>[],
  numericCols: string[],
  categoricalCols: string[],
  dateCol?: string
): IChartData[] {
  const charts: IChartData[] = [];
  if (rows.length === 0) return charts;

  const primaryNumeric = numericCols[0] || '';
  const secondaryNumeric = numericCols[1] || '';
  const tertiaryNumeric = numericCols[2] || '';

  // 1. Time-series chart (if date column present)
  if (dateCol && primaryNumeric) {
    const timeData = computeTimeSeriesAggregation(rows, dateCol, [
      primaryNumeric,
      ...(secondaryNumeric ? [secondaryNumeric] : []),
      ...(tertiaryNumeric ? [tertiaryNumeric] : []),
    ]);

    if (timeData.length > 1) {
      charts.push({
        id: 'chart-time-series-trend',
        title: `${primaryNumeric} Trend Over Time`,
        type: 'area',
        description: `Chronological trend of ${primaryNumeric}${secondaryNumeric ? ` and ${secondaryNumeric}` : ''} aggregated by period.`,
        xAxisKey: 'period',
        yAxisKeys: [primaryNumeric, ...(secondaryNumeric ? [secondaryNumeric] : [])],
        data: timeData,
        category: 'Trend Analysis',
      });
    }
  }

  // 2. Primary Categorical Breakdown (Bar chart)
  if (categoricalCols.length > 0 && primaryNumeric) {
    const primaryCat = categoricalCols[0];
    const catData = computeCategoricalBreakdown(rows, primaryCat, [
      primaryNumeric,
      ...(secondaryNumeric ? [secondaryNumeric] : []),
    ]);

    charts.push({
      id: 'chart-categorical-primary',
      title: `${primaryNumeric} by ${primaryCat}`,
      type: 'bar',
      description: `Comparative distribution of total ${primaryNumeric} across ${primaryCat} segments.`,
      xAxisKey: 'category',
      yAxisKeys: [primaryNumeric, ...(secondaryNumeric ? [secondaryNumeric] : [])],
      data: catData,
      category: 'Segmentation',
    });
  }

  // 3. Secondary Categorical Distribution (Donut / Pie chart)
  if (categoricalCols.length > 1 && primaryNumeric) {
    const secondaryCat = categoricalCols[1];
    const catData = computeCategoricalBreakdown(rows, secondaryCat, [primaryNumeric]);

    charts.push({
      id: 'chart-categorical-pie',
      title: `Distribution of ${primaryNumeric} by ${secondaryCat}`,
      type: 'pie',
      description: `Proportional market share of ${primaryNumeric} by ${secondaryCat}.`,
      xAxisKey: 'category',
      yAxisKeys: [primaryNumeric],
      data: catData.slice(0, 6), // Top 6 slices
      category: 'Proportions',
    });
  }

  // 4. Multi-metric Comparison (e.g. Revenue vs Cost vs Profit)
  if (numericCols.length >= 2 && categoricalCols.length > 0) {
    const cat = categoricalCols[0];
    const metricList = numericCols.slice(0, 3);
    const multiData = computeCategoricalBreakdown(rows, cat, metricList);

    charts.push({
      id: 'chart-multi-metric-comparison',
      title: `${metricList.join(' vs ')} by ${cat}`,
      type: 'composed',
      description: `Multi-variable comparative analysis showing relation between ${metricList.join(', ')}.`,
      xAxisKey: 'category',
      yAxisKeys: metricList,
      data: multiData,
      category: 'Financial Performance',
    });
  }

  // 5. Scatter distribution (Two Numeric Variables)
  if (numericCols.length >= 2) {
    const colX = numericCols[0];
    const colY = numericCols[1];
    const scatterData = rows
      .slice(0, 60)
      .map((r, i) => ({
        index: i + 1,
        [colX]: Number(r[colX]) || 0,
        [colY]: Number(r[colY]) || 0,
        label: categoricalCols[0] ? String(r[categoricalCols[0]]) : `Record ${i + 1}`,
      }))
      .filter((d) => !isNaN(Number(d[colX])) && !isNaN(Number(d[colY])));

    charts.push({
      id: 'chart-scatter-correlation',
      title: `Correlation: ${colX} vs ${colY}`,
      type: 'scatter',
      description: `Bivariate dispersion demonstrating correlation dynamics between ${colX} and ${colY}.`,
      xAxisKey: colX,
      yAxisKeys: [colY],
      data: scatterData,
      category: 'Correlation',
    });
  }

  return charts;
}
