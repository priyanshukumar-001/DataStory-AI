import mongoose, { Document, Schema } from 'mongoose';

export interface IInsight {
  id: string;
  title: string;
  type: 'trend' | 'growth' | 'decline' | 'comparison' | 'concentration' | 'correlation' | 'outlier' | 'distribution';
  evidence: string;
  metric: string;
  relevantColumns: string[];
  interpretation: string;
  recommendation: string;
  confidence: number; // 0 to 1
  isAiGenerated?: boolean;
}

export interface IAnomaly {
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

export interface IChartData {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'area' | 'pie' | 'scatter' | 'composed' | 'radar';
  description: string;
  xAxisKey: string;
  yAxisKeys: string[];
  data: Record<string, any>[];
  category?: string;
}

export interface IAnalysis extends Document {
  owner: mongoose.Types.ObjectId;
  datasetId: mongoose.Types.ObjectId;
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
  kpiMetrics: Array<{
    label: string;
    value: string | number;
    change?: string;
    isPositive?: boolean;
    helperText?: string;
    icon?: string;
  }>;
  statistics: Record<string, any>;
  charts: IChartData[];
  anomalies: IAnomaly[];
  insights: IInsight[];
  startedAt: Date;
  completedAt?: Date;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InsightSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, required: true },
    evidence: { type: String, required: true },
    metric: { type: String, required: true },
    relevantColumns: [{ type: String }],
    interpretation: { type: String, required: true },
    recommendation: { type: String, required: true },
    confidence: { type: Number, default: 0.9 },
    isAiGenerated: { type: Boolean, default: false },
  },
  { _id: false }
);

const AnomalySchema = new Schema(
  {
    id: { type: String, required: true },
    column: { type: String, required: true },
    type: { type: String, required: true },
    value: { type: Schema.Types.Mixed },
    expectedRange: { type: String },
    deviation: { type: String },
    severity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    description: { type: String },
    possibleContributors: [{ type: String }],
    recordsCount: { type: Number },
  },
  { _id: false }
);

const ChartDataSchema = new Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, required: true },
    description: { type: String },
    xAxisKey: { type: String, required: true },
    yAxisKeys: [{ type: String }],
    data: [{ type: Schema.Types.Mixed }],
    category: { type: String },
  },
  { _id: false }
);

const AnalysisSchema: Schema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    datasetId: {
      type: Schema.Types.ObjectId,
      ref: 'Dataset',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'],
      default: 'PENDING',
    },
    title: {
      type: String,
      default: 'Comprehensive Dataset Analysis',
    },
    configuration: {
      selectedTarget: { type: String },
      selectedDateColumn: { type: String },
      selectedCategoryColumns: [{ type: String }],
    },
    datasetSnapshot: {
      name: { type: String },
      rowCount: { type: Number },
      columnCount: { type: Number },
      columns: [{ type: String }],
    },
    kpiMetrics: [
      {
        label: { type: String },
        value: { type: Schema.Types.Mixed },
        change: { type: String },
        isPositive: { type: Boolean },
        helperText: { type: String },
        icon: { type: String },
      },
    ],
    statistics: {
      type: Schema.Types.Mixed,
      default: {},
    },
    charts: [ChartDataSchema],
    anomalies: [AnomalySchema],
    insights: [InsightSchema],
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
    },
    error: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Analysis = mongoose.model<IAnalysis>('Analysis', AnalysisSchema);
