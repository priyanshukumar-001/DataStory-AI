import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import { datasetService } from '../services/datasetService';
import { AppError, ErrorCodes } from '../utils/errors';

export const datasetController = {
  async upload(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.file) {
        throw new AppError('Please select a CSV or Excel file to upload.', ErrorCodes.INVALID_FILE_TYPE, 400);
      }
      const name = req.body.name;
      const dataset = await datasetService.createFromUpload(req.userId!, req.file, name);

      res.status(201).json({
        success: true,
        message: 'Dataset uploaded and profiled successfully',
        data: { dataset },
      });
    } catch (err) {
      next(err);
    }
  },

  async loadDemo(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const dataset = await datasetService.loadDemoDataset(req.userId!);
      res.status(201).json({
        success: true,
        message: 'Sample demo dataset loaded successfully',
        data: { dataset },
      });
    } catch (err) {
      next(err);
    }
  },

  async list(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const search = req.query.search as string;
      const datasets = await datasetService.listDatasets(req.userId!, search);
      res.status(200).json({
        success: true,
        data: { datasets },
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const dataset = await datasetService.getDatasetById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: { dataset },
      });
    } catch (err) {
      next(err);
    }
  },

  async getProfile(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const dataset = await datasetService.getDatasetById(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        data: {
          profile: {
            name: dataset.name,
            rowCount: dataset.rowCount,
            columnCount: dataset.columnCount,
            columns: dataset.columns,
            qualityScore: dataset.qualityScore,
            createdAt: dataset.createdAt,
          },
        },
      });
    } catch (err) {
      next(err);
    }
  },

  async getRows(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string || '1', 10);
      const limit = parseInt(req.query.limit as string || '50', 10);
      const search = req.query.search as string;
      const sortField = req.query.sortField as string;
      const sortOrder = (req.query.sortOrder as string) === 'desc' ? 'desc' : 'asc';

      const result = await datasetService.getDatasetRows(
        req.userId!,
        req.params.id,
        page,
        limit,
        search,
        sortField,
        sortOrder
      );

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const dataset = await datasetService.updateDataset(req.userId!, req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Dataset updated successfully',
        data: { dataset },
      });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await datasetService.deleteDataset(req.userId!, req.params.id);
      res.status(200).json({
        success: true,
        message: 'Dataset deleted successfully',
      });
    } catch (err) {
      next(err);
    }
  },
};
