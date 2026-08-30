import mongoose from 'mongoose';
import { Story, IStory } from '../models/Story';
import { analysisService } from './analysisService';
import { datasetService } from './datasetService';
import { aiService } from './aiService';
import { AppError, ErrorCodes } from '../utils/errors';

export const storyService = {
  async generateStory(userId: string, analysisId: string): Promise<IStory> {
    const analysis = await analysisService.getAnalysisById(userId, analysisId);
    const dataset = await datasetService.getDatasetById(userId, analysis.datasetId.toString());

    // Call AI / Deterministic generator
    const storyData = await aiService.generateStory(analysis, dataset);

    const story = await Story.create({
      owner: new mongoose.Types.ObjectId(userId),
      analysisId: new mongoose.Types.ObjectId(analysisId),
      title: storyData.title,
      executiveSummary: storyData.executiveSummary,
      sections: storyData.sections,
      recommendations: storyData.recommendations,
      generatedBy: storyData.generatedBy,
    });

    return story;
  },

  async listStories(userId: string): Promise<IStory[]> {
    return Story.find({ owner: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });
  },

  async getStoryById(userId: string, storyId: string): Promise<IStory> {
    const story = await Story.findOne({
      _id: storyId,
      owner: new mongoose.Types.ObjectId(userId),
    });

    if (!story) {
      throw new AppError('Story not found.', ErrorCodes.RESOURCE_NOT_FOUND, 404);
    }
    return story;
  },

  async updateStory(
    userId: string,
    storyId: string,
    updates: Partial<IStory>
  ): Promise<IStory> {
    const story = await this.getStoryById(userId, storyId);
    if (updates.title) story.title = updates.title;
    if (updates.executiveSummary) story.executiveSummary = updates.executiveSummary;
    if (updates.sections) story.sections = updates.sections;
    if (updates.recommendations) story.recommendations = updates.recommendations;
    await story.save();
    return story;
  },

  async deleteStory(userId: string, storyId: string): Promise<void> {
    const story = await this.getStoryById(userId, storyId);
    await Story.deleteOne({ _id: story._id });
  },
};
