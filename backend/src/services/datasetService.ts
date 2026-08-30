import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { Dataset, IDataset } from '../models/Dataset';
import { parseFile, profileDataset } from '../utils/dataProfiler';
import { AppError, ErrorCodes } from '../utils/errors';
import { env } from '../config/env';

export const datasetService = {
  async createFromUpload(
    userId: string,
    file: Express.Multer.File,
    datasetName?: string
  ): Promise<IDataset> {
    const ext = path.extname(file.originalname).toLowerCase().replace('.', '') as 'csv' | 'xlsx' | 'xls';
    const filePath = file.path;

    // Compute file hash
    const fileBuffer = fs.readFileSync(filePath);
    const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

    // Parse & Profile
    const rawRows = parseFile(filePath, ext);
    if (rawRows.length > env.MAX_ROWS) {
      fs.unlinkSync(filePath);
      throw new AppError(
        `Dataset row count (${rawRows.length}) exceeds maximum limit of ${env.MAX_ROWS} rows.`,
        ErrorCodes.FILE_TOO_LARGE,
        400
      );
    }

    const profiled = profileDataset(rawRows);
    const name = datasetName?.trim() || path.basename(file.originalname, path.extname(file.originalname));

    const dataset = await Dataset.create({
      owner: new mongoose.Types.ObjectId(userId),
      name,
      originalFileName: file.originalname,
      fileType: ext,
      fileSize: file.size,
      rowCount: profiled.rowCount,
      columnCount: profiled.columnCount,
      columns: profiled.columns,
      qualityScore: profiled.qualityScore,
      fileHash,
      storageReference: filePath,
      sampleRows: profiled.rows.slice(0, 100), // Cache first 100 rows for fast client explorer
    });

    return dataset;
  },

  async loadDemoDataset(userId: string): Promise<IDataset> {
    const sampleCsvPath = path.join(env.SAMPLE_DATA_DIR, 'sample_ecommerce.csv');
    if (!fs.existsSync(sampleCsvPath)) {
      throw new AppError('Sample dataset file not found on server.', ErrorCodes.RESOURCE_NOT_FOUND, 404);
    }

    const fileBuffer = fs.readFileSync(sampleCsvPath);
    const stats = fs.statSync(sampleCsvPath);
    const fileHash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

    const rawRows = parseFile(sampleCsvPath, 'csv');
    const profiled = profileDataset(rawRows);

    // Make a user copy in upload dir
    const userCopyFilename = `sample_ecommerce_${userId}_${Date.now()}.csv`;
    const userCopyPath = path.join(env.UPLOAD_DIR, userCopyFilename);
    fs.writeFileSync(userCopyPath, fileBuffer);

    const dataset = await Dataset.create({
      owner: new mongoose.Types.ObjectId(userId),
      name: 'E-Commerce Sales Demo Dataset',
      originalFileName: 'sample_ecommerce.csv',
      fileType: 'csv',
      fileSize: stats.size,
      rowCount: profiled.rowCount,
      columnCount: profiled.columnCount,
      columns: profiled.columns,
      qualityScore: profiled.qualityScore,
      fileHash,
      storageReference: userCopyPath,
      sampleRows: profiled.rows.slice(0, 100),
    });

    return dataset;
  },

  async listDatasets(userId: string, search?: string): Promise<IDataset[]> {
    const query: any = { owner: new mongoose.Types.ObjectId(userId) };
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    return Dataset.find(query).sort({ createdAt: -1 });
  },

  async getDatasetById(userId: string, datasetId: string): Promise<IDataset> {
    const dataset = await Dataset.findOne({
      _id: datasetId,
      owner: new mongoose.Types.ObjectId(userId),
    });

    if (!dataset) {
      throw new AppError('Dataset not found or access denied.', ErrorCodes.DATASET_NOT_FOUND, 404);
    }
    return dataset;
  },

  async updateDataset(userId: string, datasetId: string, updates: { name?: string }): Promise<IDataset> {
    const dataset = await this.getDatasetById(userId, datasetId);
    if (updates.name) dataset.name = updates.name.trim();
    await dataset.save();
    return dataset;
  },

  async deleteDataset(userId: string, datasetId: string): Promise<void> {
    const dataset = await this.getDatasetById(userId, datasetId);
    
    // Clean up file if exists
    if (fs.existsSync(dataset.storageReference)) {
      try {
        fs.unlinkSync(dataset.storageReference);
      } catch (err) {
        // ignore file unlink failure
      }
    }

    await Dataset.deleteOne({ _id: dataset._id });
  },

  async getDatasetRows(
    userId: string,
    datasetId: string,
    page: number = 1,
    limit: number = 50,
    search?: string,
    sortField?: string,
    sortOrder: 'asc' | 'desc' = 'asc'
  ): Promise<{ rows: Record<string, any>[]; total: number; page: number; totalPages: number }> {
    const dataset = await this.getDatasetById(userId, datasetId);
    const allRows = parseFile(dataset.storageReference, dataset.fileType);

    let filteredRows = allRows;
    if (search) {
      const s = search.toLowerCase();
      filteredRows = allRows.filter((r) =>
        Object.values(r).some((v) => String(v).toLowerCase().includes(s))
      );
    }

    if (sortField) {
      filteredRows.sort((a, b) => {
        const valA = a[sortField];
        const valB = b[sortField];
        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortOrder === 'asc' ? valA - valB : valB - valA;
        }
        return sortOrder === 'asc'
          ? String(valA || '').localeCompare(String(valB || ''))
          : String(valB || '').localeCompare(String(valA || ''));
      });
    }

    const total = filteredRows.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedRows = filteredRows.slice(startIndex, startIndex + limit);

    return {
      rows: paginatedRows,
      total,
      page,
      totalPages,
    };
  },
};
