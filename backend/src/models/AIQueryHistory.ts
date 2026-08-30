import mongoose, { Document, Schema } from 'mongoose';

export interface IAIQueryHistory extends Document {
  owner: mongoose.Types.ObjectId;
  datasetId: mongoose.Types.ObjectId;
  analysisId?: mongoose.Types.ObjectId;
  question: string;
  analysisPlan: {
    intent: string;
    targetColumns: string[];
    aggregation?: string;
    filterCondition?: string;
    groupByColumn?: string;
    sortOrder?: string;
  };
  computedResult: {
    summary: string;
    data: Record<string, any>[];
    chartRecommendation?: {
      type: string;
      xAxisKey: string;
      yAxisKey: string;
    };
  };
  response: string;
  createdAt: Date;
}

const AIQueryHistorySchema: Schema = new Schema(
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
    analysisId: {
      type: Schema.Types.ObjectId,
      ref: 'Analysis',
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },
    analysisPlan: {
      type: Schema.Types.Mixed,
      required: true,
    },
    computedResult: {
      type: Schema.Types.Mixed,
      required: true,
    },
    response: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const AIQueryHistory = mongoose.model<IAIQueryHistory>('AIQueryHistory', AIQueryHistorySchema);
