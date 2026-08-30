import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { storyService } from '../services/storyService';

export const storyController = {
  async generate(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { analysisId } = req.body;
      const story = await storyService.generateStory(req.userId!, analysisId || req.params.id);
      res.status(201).json({
        success: true,
        message: 'Data story generated successfully',
        data: { story },
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const stories = await storyService.listStories(req.userId!);
      res.status(200).json({
        success: true,
        data: { stories },
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const story = await storyService.getStoryById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { story },
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const story = await storyService.updateStory(req.userId!, req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Story updated successfully',
        data: { story },
      });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await storyService.deleteStory(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        message: 'Story deleted successfully',
      });
    } catch (err) {
      next(err);
    }
  },
};
