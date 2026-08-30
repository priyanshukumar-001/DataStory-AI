import { IColumnMeta } from '../models/Dataset';

export interface QueryPlan {
  intent: 'aggregation' | 'ranking' | 'comparison' | 'filter' | 'trend' | 'outlier' | 'general';
  targetNumericColumn?: string;
  groupByColumn?: string;
  filterColumn?: string;
  filterValue?: string;
  operation?: 'sum' | 'avg' | 'max' | 'min' | 'count';
  sortOrder?: 'desc' | 'asc';
  explanation: string;
}

export interface QueryExecutionResult {
  plan: QueryPlan;
  answer: string;
  evidence: string;
  data: Record<string, any>[];
  chartRecommendation?: {
    type: 'bar' | 'pie' | 'line' | 'table';
    xAxisKey: string;
    yAxisKey: string;
  };
}

export function parseNaturalLanguageQuestion(
  question: string,
  columns: IColumnMeta[]
): QueryPlan {
  const q = question.toLowerCase();
  const numericCols = columns.filter((c) => c.type === 'numeric').map((c) => c.name);
  const categoricalCols = columns.filter((c) => c.type === 'categorical' || c.type === 'text').map((c) => c.name);
  const dateCols = columns.filter((c) => c.type === 'datetime').map((c) => c.name);

  // Match target numeric column
  let targetNum = numericCols.find((col) => q.includes(col.toLowerCase()));
  if (!targetNum && numericCols.length > 0) {
    if (q.includes('sales') || q.includes('money') || q.includes('earn')) {
      targetNum = numericCols.find((c) => /revenue|sales|amount|price/i.test(c)) || numericCols[0];
    } else if (q.includes('profit') || q.includes('margin') || q.includes('gain')) {
      targetNum = numericCols.find((c) => /profit|margin|gain/i.test(c)) || numericCols[0];
    } else if (q.includes('cost') || q.includes('expense')) {
      targetNum = numericCols.find((c) => /cost|expense/i.test(c)) || numericCols[0];
    } else if (q.includes('quantity') || q.includes('volume') || q.includes('units') || q.includes('count')) {
      targetNum = numericCols.find((c) => /quantity|volume|count|units/i.test(c)) || numericCols[0];
    } else {
      targetNum = numericCols[0];
    }
  }

  // Match grouping categorical column
  let groupBy = categoricalCols.find((col) => q.includes(col.toLowerCase()));
  if (!groupBy && categoricalCols.length > 0) {
    if (q.includes('region') || q.includes('state') || q.includes('country') || q.includes('area')) {
      groupBy = categoricalCols.find((c) => /region|state|country|location|area/i.test(c));
    } else if (q.includes('category') || q.includes('type') || q.includes('segment') || q.includes('product')) {
      groupBy = categoricalCols.find((c) => /category|product|segment|type/i.test(c));
    }
    if (!groupBy) {
      groupBy = categoricalCols[0];
    }
  }

  // Detect operation
  let operation: QueryPlan['operation'] = 'sum';
  if (q.includes('average') || q.includes('avg') || q.includes('mean')) {
    operation = 'avg';
  } else if (q.includes('highest') || q.includes('top') || q.includes('max') || q.includes('best') || q.includes('most')) {
    operation = 'max';
  } else if (q.includes('lowest') || q.includes('bottom') || q.includes('min') || q.includes('least')) {
    operation = 'min';
  } else if (q.includes('how many') || q.includes('number of') || q.includes('count')) {
    operation = 'count';
  }

  // Detect Intent
  let intent: QueryPlan['intent'] = 'aggregation';
  if (q.includes('highest') || q.includes('lowest') || q.includes('top') || q.includes('rank')) {
    intent = 'ranking';
  } else if (q.includes('compare') || q.includes('vs') || q.includes('versus') || q.includes('difference')) {
    intent = 'comparison';
  } else if (q.includes('trend') || q.includes('growth') || q.includes('over time') || q.includes('month') || q.includes('year')) {
    intent = 'trend';
  } else if (q.includes('anomaly') || q.includes('unusual') || q.includes('outlier') || q.includes('strange')) {
    intent = 'outlier';
  }

  return {
    intent,
    targetNumericColumn: targetNum,
    groupByColumn: groupBy,
    operation,
    sortOrder: operation === 'min' ? 'asc' : 'desc',
    explanation: `Calculated ${operation} of ${targetNum || 'records'} grouped by ${groupBy || 'all'}.`,
  };
}

export function executeQueryPlan(
  plan: QueryPlan,
  rows: Record<string, any>[]
): QueryExecutionResult {
  const numCol = plan.targetNumericColumn || '';
  const groupCol = plan.groupByColumn || '';

  if (!groupCol || !numCol) {
    // Overall dataset aggregation
    const values = rows.map((r) => Number(r[numCol])).filter((v) => !isNaN(v));
    const sum = values.reduce((acc, curr) => acc + curr, 0);
    const avg = values.length > 0 ? sum / values.length : 0;
    const max = values.length > 0 ? Math.max(...values) : 0;

    return {
      plan,
      answer: `Total calculated ${numCol} across all ${rows.length.toLocaleString()} records is ${sum.toLocaleString(undefined, { maximumFractionDigits: 2 })} (average: ${avg.toFixed(2)}).`,
      evidence: `Sum = ${sum.toLocaleString()}, Mean = ${avg.toFixed(2)}, Max = ${max.toLocaleString()} across ${rows.length} rows.`,
      data: [{ metric: `Total ${numCol}`, value: sum }, { metric: `Average ${numCol}`, value: Number(avg.toFixed(2)) }],
    };
  }

  // Grouped aggregation
  const groups = new Map<string, { sum: number; count: number; max: number; min: number }>();

  for (const row of rows) {
    const rawGroup = row[groupCol];
    const groupKey = rawGroup !== null && rawGroup !== undefined && String(rawGroup).trim() !== '' ? String(rawGroup) : 'Unassigned';
    const val = Number(row[numCol]) || 0;

    if (!groups.has(groupKey)) {
      groups.set(groupKey, { sum: 0, count: 0, max: val, min: val });
    }
    const g = groups.get(groupKey)!;
    g.sum += val;
    g.count++;
    if (val > g.max) g.max = val;
    if (val < g.min) g.min = val;
  }

  const resultList: Record<string, any>[] = [];
  let totalSum = 0;

  for (const [key, val] of groups.entries()) {
    totalSum += val.sum;
    resultList.push({
      category: key,
      sum: Number(val.sum.toFixed(2)),
      average: Number((val.sum / val.count).toFixed(2)),
      count: val.count,
      max: val.max,
      min: val.min,
    });
  }

  resultList.sort((a, b) => (plan.sortOrder === 'asc' ? a.sum - b.sum : b.sum - a.sum));

  const top = resultList[0];
  const topShare = totalSum > 0 && top ? ((top.sum / totalSum) * 100).toFixed(1) : '0';

  let answer = '';
  if (plan.intent === 'ranking' || plan.operation === 'max') {
    answer = `**${top?.category}** ranks highest for ${numCol} with a total of **${top?.sum?.toLocaleString()}** (${topShare}% of total ${numCol}), across ${top?.count} transactions.`;
  } else if (plan.intent === 'comparison') {
    const second = resultList[1];
    answer = `Comparing ${groupCol}: **${top?.category}** leads with **${top?.sum?.toLocaleString()}**, followed by **${second?.category || 'others'}** with **${second?.sum?.toLocaleString() || 0}**.`;
  } else {
    answer = `Found ${resultList.length} distinct ${groupCol} segments. Highest is **${top?.category}** with **${top?.sum?.toLocaleString()}** in ${numCol}.`;
  }

  const evidence = `Computed deterministically from ${rows.length} rows. Total ${numCol} = ${totalSum.toLocaleString()}.`;

  return {
    plan,
    answer,
    evidence,
    data: resultList.slice(0, 10),
    chartRecommendation: {
      type: 'bar',
      xAxisKey: 'category',
      yAxisKey: 'sum',
    },
  };
}
