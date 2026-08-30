import { IColumnMeta } from '../models/Dataset';

export interface GroupedMetric {
  category: string;
  count: number;
  [metricKey: string]: any;
}

export interface DescriptiveStats {
  count: number;
  sum: number;
  mean: number;
  median: number;
  mode?: number | string;
  min: number;
  max: number;
  range: number;
  variance: number;
  stdDev: number;
  q1: number;
  q3: number;
  iqr: number;
  skewness: number;
}

export function computeDescriptiveStats(values: number[]): DescriptiveStats {
  const sorted = [...values].filter((v) => typeof v === 'number' && !isNaN(v)).sort((a, b) => a - b);
  const n = sorted.length;
  if (n === 0) {
    return {
      count: 0, sum: 0, mean: 0, median: 0, min: 0, max: 0, range: 0,
      variance: 0, stdDev: 0, q1: 0, q3: 0, iqr: 0, skewness: 0,
    };
  }

  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const mid = Math.floor(n / 2);
  const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;

  const variance = sorted.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / n;
  const stdDev = Math.sqrt(variance);

  const q1 = sorted[Math.floor(n * 0.25)];
  const q3 = sorted[Math.floor(n * 0.75)];
  const iqr = q3 - q1;

  // Pearson's moment coefficient of skewness
  let skewness = 0;
  if (stdDev > 0 && n > 2) {
    const m3 = sorted.reduce((acc, v) => acc + Math.pow(v - mean, 3), 0) / n;
    skewness = Number((m3 / Math.pow(stdDev, 3)).toFixed(3));
  }

  return {
    count: n,
    sum: Number(sum.toFixed(2)),
    mean: Number(mean.toFixed(2)),
    median: Number(median.toFixed(2)),
    min: Number(min.toFixed(2)),
    max: Number(max.toFixed(2)),
    range: Number(range.toFixed(2)),
    variance: Number(variance.toFixed(2)),
    stdDev: Number(stdDev.toFixed(2)),
    q1: Number(q1.toFixed(2)),
    q3: Number(q3.toFixed(2)),
    iqr: Number(iqr.toFixed(2)),
    skewness,
  };
}

export function computePearsonCorrelation(x: number[], y: number[]): number {
  const n = Math.min(x.length, y.length);
  if (n < 2) return 0;

  const meanX = x.reduce((acc, v) => acc + v, 0) / n;
  const meanY = y.reduce((acc, v) => acc + v, 0) / n;

  let num = 0;
  let denX = 0;
  let denY = 0;

  for (let i = 0; i < n; i++) {
    const dx = x[i] - meanX;
    const dy = y[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }

  const den = Math.sqrt(denX * denY);
  if (den === 0) return 0;
  return Number((num / den).toFixed(3));
}

export function computeCorrelationMatrix(
  rows: Record<string, any>[],
  numericColumns: string[]
): Record<string, Record<string, number>> {
  const matrix: Record<string, Record<string, number>> = {};

  for (const colA of numericColumns) {
    matrix[colA] = {};
    const valuesA = rows.map((r) => Number(r[colA]) || 0);

    for (const colB of numericColumns) {
      if (colA === colB) {
        matrix[colA][colB] = 1.0;
      } else if (matrix[colB] && matrix[colB][colA] !== undefined) {
        matrix[colA][colB] = matrix[colB][colA];
      } else {
        const valuesB = rows.map((r) => Number(r[colB]) || 0);
        matrix[colA][colB] = computePearsonCorrelation(valuesA, valuesB);
      }
    }
  }

  return matrix;
}

export function computeCategoricalBreakdown(
  rows: Record<string, any>[],
  catCol: string,
  metricCols: string[]
): GroupedMetric[] {
  const map = new Map<string, { count: number; sums: Record<string, number> }>();

  for (const row of rows) {
    const rawCat = row[catCol];
    const cat = rawCat !== null && rawCat !== undefined && String(rawCat).trim() !== '' ? String(rawCat) : 'Unassigned';
    
    if (!map.has(cat)) {
      const initialSums: Record<string, number> = {};
      for (const m of metricCols) initialSums[m] = 0;
      map.set(cat, { count: 0, sums: initialSums });
    }

    const entry = map.get(cat)!;
    entry.count++;
    for (const m of metricCols) {
      const val = Number(row[m]);
      if (!isNaN(val)) {
        entry.sums[m] += val;
      }
    }
  }

  const result: GroupedMetric[] = [];
  for (const [category, data] of map.entries()) {
    const item: GroupedMetric = {
      category,
      count: data.count,
    };
    for (const m of metricCols) {
      item[m] = Number(data.sums[m].toFixed(2));
      item[`${m}_avg`] = Number((data.sums[m] / data.count).toFixed(2));
    }
    result.push(item);
  }

  // Sort descending by first metric or count
  const primaryMetric = metricCols[0];
  if (primaryMetric) {
    result.sort((a, b) => (b[primaryMetric] || 0) - (a[primaryMetric] || 0));
  } else {
    result.sort((a, b) => b.count - a.count);
  }

  return result.slice(0, 15); // Return top 15 categories for visual clarity
}

export function computeTimeSeriesAggregation(
  rows: Record<string, any>[],
  dateCol: string,
  metricCols: string[]
): Record<string, any>[] {
  const map = new Map<string, { count: number; sums: Record<string, number> }>();

  for (const row of rows) {
    const rawDate = row[dateCol];
    if (!rawDate) continue;

    let periodKey = 'Unknown';
    try {
      const d = new Date(rawDate);
      if (!isNaN(d.getTime())) {
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        periodKey = `${year}-${month}`;
      }
    } catch {
      periodKey = String(rawDate).slice(0, 7);
    }

    if (!map.has(periodKey)) {
      const initialSums: Record<string, number> = {};
      for (const m of metricCols) initialSums[m] = 0;
      map.set(periodKey, { count: 0, sums: initialSums });
    }

    const entry = map.get(periodKey)!;
    entry.count++;
    for (const m of metricCols) {
      const val = Number(row[m]);
      if (!isNaN(val)) {
        entry.sums[m] += val;
      }
    }
  }

  const sortedKeys = Array.from(map.keys()).sort();
  return sortedKeys.map((period) => {
    const data = map.get(period)!;
    const item: Record<string, any> = { period, count: data.count };
    for (const m of metricCols) {
      item[m] = Number(data.sums[m].toFixed(2));
      item[`${m}_avg`] = Number((data.sums[m] / data.count).toFixed(2));
    }
    return item;
  });
}
