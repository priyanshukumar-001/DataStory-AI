import mongoose, { Document, Schema } from 'mongoose';

export interface IColumnMeta {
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

export interface IQualityScore {
  score: number; // 0 to 100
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

export interface IDataset extends Document {
  owner: mongoose.Types.ObjectId;
  name: string;
  originalFileName: string;
  fileType: 'csv' | 'xlsx' | 'xls';
  fileSize: number;
  rowCount: number;
  columnCount: number;
  columns: IColumnMeta[];
  qualityScore: IQualityScore;
  fileHash?: string;
  storageReference: string;
  sampleRows?: Record<string, any>[];
  createdAt: Date;
  updatedAt: Date;
}

const ColumnMetaSchema = new Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ['numeric', 'categorical', 'datetime', 'boolean', 'text'], required: true },
    missingCount: { type: Number, default: 0 },
    missingPercentage: { type: Number, default: 0 },
    uniqueCount: { type: Number, default: 0 },
    sampleValues: [{ type: Schema.Types.Mixed }],
    min: { type: Schema.Types.Mixed },
    max: { type: Schema.Types.Mixed },
    mean: { type: Number },
    median: { type: Number },
    stdDev: { type: Number },
  },
  { _id: false }
);

const QualityScoreSchema = new Schema(
  {
    score: { type: Number, default: 100 },
    missingScore: { type: Number, default: 100 },
    duplicateScore: { type: Number, default: 100 },
    consistencyScore: { type: Number, default: 100 },
    outlierScore: { type: Number, default: 100 },
    totalDuplicates: { type: Number, default: 0 },
    duplicatePercentage: { type: Number, default: 0 },
    totalMissingCells: { type: Number, default: 0 },
    missingPercentage: { type: Number, default: 0 },
    potentialOutliersCount: { type: Number, default: 0 },
    issues: [
      {
        type: { type: String, enum: ['warning', 'error', 'info'], default: 'info' },
        category: { type: String },
        message: { type: String },
        affectedColumns: [{ type: String }],
      },
    ],
  },
  { _id: false }
);

const DatasetSchema: Schema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Dataset name is required'],
      trim: true,
    },
    originalFileName: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ['csv', 'xlsx', 'xls'],
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
    },
    rowCount: {
      type: Number,
      required: true,
      default: 0,
    },
    columnCount: {
      type: Number,
      required: true,
      default: 0,
    },
    columns: [ColumnMetaSchema],
    qualityScore: {
      type: QualityScoreSchema,
      default: () => ({}),
    },
    fileHash: {
      type: String,
    },
    storageReference: {
      type: String,
      required: true,
    },
    sampleRows: [
      {
        type: Schema.Types.Mixed,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Dataset = mongoose.model<IDataset>('Dataset', DatasetSchema);
