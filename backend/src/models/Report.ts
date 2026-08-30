import mongoose, { Document, Schema } from 'mongoose';

export interface IReport extends Document {
  owner: mongoose.Types.ObjectId;
  analysisId: mongoose.Types.ObjectId;
  storyId?: mongoose.Types.ObjectId;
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
  fileReference?: string;
  status: 'READY' | 'GENERATING' | 'FAILED';
  createdAt: Date;
  updatedAt: Date;
}

const ReportSchema: Schema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    analysisId: {
      type: Schema.Types.ObjectId,
      ref: 'Analysis',
      required: true,
      index: true,
    },
    storyId: {
      type: Schema.Types.ObjectId,
      ref: 'Story',
    },
    title: {
      type: String,
      required: true,
    },
    format: {
      type: String,
      enum: ['html', 'pdf', 'json'],
      default: 'html',
    },
    content: {
      type: Schema.Types.Mixed,
      required: true,
    },
    fileReference: {
      type: String,
    },
    status: {
      type: String,
      enum: ['READY', 'GENERATING', 'FAILED'],
      default: 'READY',
    },
  },
  {
    timestamps: true,
  }
);

export const Report = mongoose.model<IReport>('Report', ReportSchema);
