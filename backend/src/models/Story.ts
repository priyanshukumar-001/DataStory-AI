import mongoose, { Document, Schema } from 'mongoose';

export interface IStorySection {
  order: number;
  title: string;
  subtitle?: string;
  content: string;
  keyMetrics?: Array<{ label: string; value: string }>;
  keyTakeaway?: string;
  chartReferenceId?: string;
}

export interface IStoryRecommendation {
  priority: 'high' | 'medium' | 'low';
  area: string;
  action: string;
  expectedImpact: string;
  rationale: string;
}

export interface IStory extends Document {
  owner: mongoose.Types.ObjectId;
  analysisId: mongoose.Types.ObjectId;
  title: string;
  executiveSummary: string;
  sections: IStorySection[];
  recommendations: IStoryRecommendation[];
  generatedBy: 'ai_openrouter' | 'ai_gemini' | 'deterministic_engine';
  createdAt: Date;
  updatedAt: Date;
}

const StorySectionSchema = new Schema(
  {
    order: { type: Number, required: true },
    title: { type: String, required: true },
    subtitle: { type: String },
    content: { type: String, required: true },
    keyMetrics: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],
    keyTakeaway: { type: String },
    chartReferenceId: { type: String },
  },
  { _id: false }
);

const StoryRecommendationSchema = new Schema(
  {
    priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
    area: { type: String, required: true },
    action: { type: String, required: true },
    expectedImpact: { type: String, required: true },
    rationale: { type: String, required: true },
  },
  { _id: false }
);

const StorySchema: Schema = new Schema(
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
    title: {
      type: String,
      required: true,
    },
    executiveSummary: {
      type: String,
      required: true,
    },
    sections: [StorySectionSchema],
    recommendations: [StoryRecommendationSchema],
    generatedBy: {
      type: String,
      enum: ['ai_openrouter', 'ai_gemini', 'deterministic_engine'],
      default: 'deterministic_engine',
    },
  },
  {
    timestamps: true,
  }
);

export const Story = mongoose.model<IStory>('Story', StorySchema);
