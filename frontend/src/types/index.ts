export interface User {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  lastLogin?: string;
}

export interface ColumnMeta {
  name: string;
  type: 'numeric' | 'categorical' | 'datetime' | 'boolean' | 'text';
  missingCount: number;
  missingPercentage: number;
  uniqueCount: number;
  sampleValues: any[];
  min?: number | string;
  max?: number | string;
  mean?: number;
  median?: number;
  stdDev?: number;
}

export interface QualityScore {
  score: number;
  missingScore: number;
  duplicateScore: number;
  consistencyScore: number;
  outlierScore: number;
  totalDuplicates: number;
  duplicatePercentage: number;
  totalMissingCells: number;
  missingPercentage: number;
  potentialOutliersCount: number;
  issues: Array<{
    type: 'warning' | 'error' | 'info';
    category: string;
    message: string;
    affectedColumns?: string[];
  }>;
}

export interface Dataset {
  _id: string;
  owner: string;
  name: string;
  originalFileName: string;
  fileType: 'csv' | 'xlsx' | 'xls';
  fileSize: number;
  rowCount: number;
  columnCount: number;
  columns: ColumnMeta[];
  qualityScore: QualityScore;
  createdAt: string;
  updatedAt: string;
  sampleRows?: Record<string, any>[];
}

export interface KPICard {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  helperText?: string;
  icon?: string;
}

export interface Insight {
  id: string;
  title: string;
  type: 'trend' | 'growth' | 'decline' | 'comparison' | 'concentration' | 'correlation' | 'outlier' | 'distribution';
  evidence: string;
  metric: string;
  relevantColumns: string[];
  interpretation: string;
  recommendation: string;
  confidence: number;
  isAiGenerated?: boolean;
}

export interface Anomaly {
  id: string;
  column: string;
  type: 'sudden_spike' | 'sudden_drop' | 'statistical_outlier' | 'unusual_category';
  value: any;
  expectedRange: string;
  deviation: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  possibleContributors: string[];
  recordsCount?: number;
}

export interface ChartData {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'composed' | 'radar';
  description: string;
  xAxisKey: string;
  yAxisKeys: string[];
  data: Record<string, any>[];
  category?: string;
}

export interface Analysis {
  _id: string;
  owner: string;
  datasetId: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  title: string;
  configuration: {
    selectedTarget?: string;
    selectedDateColumn?: string;
    selectedCategoryColumns?: string[];
  };
  datasetSnapshot: {
    name: string;
    rowCount: number;
    columnCount: number;
    columns: string[];
  };
  kpiMetrics: KPICard[];
  statistics: Record<string, any>;
  charts: ChartData[];
  anomalies: Anomaly[];
  insights: Insight[];
  startedAt: string;
  completedAt?: string;
  error?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StorySection {
  order: number;
  title: string;
  subtitle?: string;
  content: string;
  keyMetrics?: Array<{ label: string; value: string }>;
  keyTakeaway?: string;
  chartReferenceId?: string;
}

export interface StoryRecommendation {
  priority: 'high' | 'medium' | 'low';
  area: string;
  action: string;
  expectedImpact: string;
  rationale: string;
}

export interface Story {
  _id: string;
  owner: string;
  analysisId: string;
  title: string;
  executiveSummary: string;
  sections: StorySection[];
  recommendations: StoryRecommendation[];
  generatedBy: 'ai_openrouter' | 'ai_gemini' | 'deterministic_engine';
  createdAt: string;
  updatedAt: string;
}

export interface Report {
  _id: string;
  owner: string;
  analysisId: string;
  storyId?: string;
  title: string;
  format: 'html' | 'pdf' | 'json';
  content: {
    executiveSummary: string;
    datasetName: string;
    analysisDate: string;
    qualityScore: number;
    kpiCards: Array<{ label: string; value: string | number; change?: string }>;
    keyInsights: Array<{ title: string; evidence: string; interpretation: string; recommendation: string }>;
    anomaliesSummary: Array<{ column: string; description: string; severity: string }>;
    chartsSnapshot: Array<{ title: string; type: string; description: string }>;
    recommendations: Array<{ priority: string; area: string; action: string; rationale: string }>;
    methodology: string;
  };
  status: 'READY' | 'GENERATING' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}

export interface AIQueryHistoryItem {
  _id: string;
  question: string;
  analysisPlan: any;
  computedResult: {
    summary: string;
    data: Record<string, any>[];
    chartRecommendation?: any;
  };
  response: string;
  createdAt: string;
}
