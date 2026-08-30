import { IAnomaly } from '../models/Analysis';

export function detectAnomalies(
  rows: Record<string, any>[],
  numericCols: string[],
  categoricalCols: string[],
  dateCol?: string
): IAnomaly[] {
  const anomalies: IAnomaly[] = [];
  const n = rows.length;
  if (n < 4) return anomalies;

  // 1. Column-level IQR Outlier Detection
  for (const col of numericCols) {
    const validRows = rows
      .map((r, idx) => ({ val: Number(r[col]), row: r, idx }))
      .filter((item) => !isNaN(item.val));

    if (validRows.length < 5) continue;

    const values = validRows.map((v) => v.val).sort((a, b) => a - b);
    const count = values.length;
    const q1 = values[Math.floor(count * 0.25)];
    const q3 = values[Math.floor(count * 0.75)];
    const iqr = q3 - q1;

    if (iqr <= 0) continue;

    const lowerBound = q1 - 1.5 * iqr;
    const upperBound = q3 + 1.5 * iqr;
    const extremeUpperBound = q3 + 3.0 * iqr;

    const outlierRows = validRows.filter((item) => item.val < lowerBound || item.val > upperBound);

    if (outlierRows.length > 0) {
      // Find top extreme outlier
      const maxOutlier = outlierRows.reduce((prev, curr) => (curr.val > prev.val ? curr : prev), outlierRows[0]);
      const isHighSeverity = maxOutlier.val > extremeUpperBound;

      // Identify contributing categorical segments for this outlier
      const contributors: string[] = [];
      for (const catCol of categoricalCols.slice(0, 3)) {
        const segmentVal = maxOutlier.row[catCol];
        if (segmentVal) {
          contributors.push(`${catCol}: ${segmentVal}`);
        }
      }

      const deviationPct = Math.round(((maxOutlier.val - q3) / (iqr || 1)) * 100);

      anomalies.push({
        id: `anom-num-${col.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        column: col,
        type: maxOutlier.val > upperBound ? 'sudden_spike' : 'statistical_outlier',
        value: maxOutlier.val,
        expectedRange: `${lowerBound > 0 ? lowerBound.toFixed(0) : '0'} – ${upperBound.toFixed(0)}`,
        deviation: `+${deviationPct}% above upper quartile`,
        severity: isHighSeverity ? 'high' : 'medium',
        description: `Observed anomalous value of ${maxOutlier.val.toLocaleString()} in "${col}". Expected statistical range is ${lowerBound > 0 ? lowerBound.toFixed(0) : '0'} to ${upperBound.toFixed(0)}.`,
        possibleContributors: contributors,
        recordsCount: outlierRows.length,
      });
    }
  }

  // 2. Time-series Period-over-Period Spike / Drop Detection
  if (dateCol && numericCols.length > 0) {
    const primaryMetric = numericCols[0];
    const monthlyMap = new Map<string, { sum: number; count: number }>();

    for (const row of rows) {
      const rawDate = row[dateCol];
      if (!rawDate) continue;
      const d = new Date(rawDate);
      if (isNaN(d.getTime())) continue;

      const period = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const val = Number(row[primaryMetric]) || 0;

      if (!monthlyMap.has(period)) {
        monthlyMap.set(period, { sum: 0, count: 0 });
      }
      const item = monthlyMap.get(period)!;
      item.sum += val;
      item.count++;
    }

    const periods = Array.from(monthlyMap.keys()).sort();
    if (periods.length >= 3) {
      const totals = periods.map((p) => monthlyMap.get(p)!.sum);
      const avg = totals.reduce((acc, v) => acc + v, 0) / totals.length;

      for (let i = 1; i < periods.length; i++) {
        const prev = totals[i - 1];
        const curr = totals[i];
        const period = periods[i];

        if (prev > 0) {
          const changePct = ((curr - prev) / prev) * 100;

          if (Math.abs(changePct) >= 50 && curr > avg * 1.3) {
            anomalies.push({
              id: `anom-ts-${period}`,
              column: dateCol,
              type: changePct > 0 ? 'sudden_spike' : 'sudden_drop',
              value: `${period}: ${curr.toLocaleString()}`,
              expectedRange: `Avg ~${Math.round(avg).toLocaleString()}`,
              deviation: `${changePct > 0 ? '+' : ''}${changePct.toFixed(1)}% vs previous period`,
              severity: Math.abs(changePct) > 100 ? 'high' : 'medium',
              description: `Surge in total ${primaryMetric} during period ${period} (${curr.toLocaleString()} vs previous ${prev.toLocaleString()}).`,
              possibleContributors: categoricalCols.slice(0, 2).map((c) => `High activity in ${c}`),
              recordsCount: monthlyMap.get(period)?.count || 1,
            });
          }
        }
      }
    }
  }

  return anomalies.slice(0, 8); // Top 8 most notable anomalies
}
