import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { analysisService } from '../services/analysisService';

export const analysisController = {
  async create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { datasetId, title, configuration } = req.body;
      const analysis = await analysisService.createAnalysis(req.userId!, datasetId, title, configuration);
      res.status(201).json({
        success: true,
        message: 'Analysis initiated successfully',
        data: { analysis },
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const analyses = await analysisService.listAnalyses(req.userId!);
      res.status(200).json({
        success: true,
        data: { analyses },
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const analysis = await analysisService.getAnalysisById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { analysis },
      });
    } catch (err) {
      next(err);
    }
  },

  async rerun(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const analysis = await analysisService.runAnalysis(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        message: 'Analysis re-calculated successfully',
        data: { analysis },
      });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await analysisService.deleteAnalysis(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        message: 'Analysis deleted successfully',
      });
    } catch (err) {
      next(err);
    }
  },

  async getInsights(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const analysis = await analysisService.getAnalysisById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { insights: analysis.insights },
      });
    } catch (err) {
      next(err);
    }
  },

  async getAnomalies(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const analysis = await analysisService.getAnalysisById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { anomalies: analysis.anomalies },
      });
    } catch (err) {
      next(err);
    }
  },

  async getCharts(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const analysis = await analysisService.getAnalysisById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { charts: analysis.charts },
      });
    } catch (err) {
      next(err);
    }
  },

  async ask(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { question } = req.body;
      const result = await analysisService.askQuestion(req.userId!, req.params.id, question);
      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  async getQuestions(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const history = await analysisService.getQueryHistory(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { history },
      });
    } catch (err) {
      next(err);
    }
  },
};
