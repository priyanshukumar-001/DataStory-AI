import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { reportService } from '../services/reportService';

export const reportController = {
  async generate(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { analysisId, storyId, format } = req.body;
      const report = await reportService.generateReport(req.userId!, analysisId, storyId, format);
      res.status(201).json({
        success: true,
        message: 'Executive report generated successfully',
        data: { report },
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const reports = await reportService.listReports(req.userId!);
      res.status(200).json({
        success: true,
        data: { reports },
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const report = await reportService.getReportById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { report },
      });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await reportService.deleteReport(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        message: 'Report deleted successfully',
      });
    } catch (err) {
      next(err);
    }
  },
};
