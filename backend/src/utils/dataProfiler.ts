import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { IColumnMeta, IQualityScore } from '../models/Dataset';
import { AppError, ErrorCodes } from './errors';

export interface ParsedDataset {
  rows: Record<string, any>[];
  columns: IColumnMeta[];
  rowCount: number;
  columnCount: number;
  qualityScore: IQualityScore;
}

export function parseFile(filePath: string, fileType: string): Record<string, any>[] {
  if (!fs.existsSync(filePath)) {
    throw new AppError('Dataset file not found on server.', ErrorCodes.DATASET_NOT_FOUND, 404);
  }

  if (fileType === 'csv') {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const parsed = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
    });

    if (parsed.errors && parsed.errors.length > 0 && parsed.data.length === 0) {
      throw new AppError(`Failed to parse CSV file: ${parsed.errors[0].message}`, ErrorCodes.INVALID_DATASET, 400);
    }
    return parsed.data as Record<string, any>[];
  } else if (fileType === 'xlsx' || fileType === 'xls') {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) {
      throw new AppError('Excel file has no sheets.', ErrorCodes.INVALID_DATASET, 400);
    }
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet) as Record<string, any>[];
    return data;
  } else {
    throw new AppError('Unsupported file type.', ErrorCodes.INVALID_FILE_TYPE, 400);
  }
}

export function inferType(values: any[]): 'numeric' | 'categorical' | 'datetime' | 'boolean' | 'text' {
  const nonNullValues = values.filter((v) => v !== null && v !== undefined && v !== '');
  if (nonNullValues.length === 0) return 'text';

  let numCount = 0;
  let boolCount = 0;
  let dateCount = 0;

  for (const val of nonNullValues) {
    if (typeof val === 'boolean' || val === 'true' || val === 'false' || val === 'TRUE' || val === 'FALSE') {
      boolCount++;
    } else if (typeof val === 'number') {
      numCount++;
    } else if (typeof val === 'string') {
      // Check if pure numeric string
      if (!isNaN(Number(val)) && val.trim() !== '') {
        numCount++;
      } else {
        // Check if valid date format (e.g. YYYY-MM-DD, ISO, or parsable date string with length > 5)
        const parsedDate = Date.parse(val);
        if (!isNaN(parsedDate) && (val.includes('-') || val.includes('/') || val.includes(':')) && val.length >= 6) {
          dateCount++;
        }
      }
    }
  }

  const threshold = nonNullValues.length * 0.75;
  if (boolCount >= threshold) return 'boolean';
  if (numCount >= threshold) return 'numeric';
  if (dateCount >= threshold) return 'datetime';

  // Categorical vs Text check
  const uniqueCount = new Set(nonNullValues.map((v) => String(v).trim().toLowerCase())).size;
  if (uniqueCount <= Math.max(20, nonNullValues.length * 0.3)) {
    return 'categorical';
  }
  return 'text';
}

export function profileDataset(rows: Record<string, any>[]): ParsedDataset {
  if (!rows || rows.length === 0) {
    throw new AppError('The dataset contains no records.', ErrorCodes.INVALID_DATASET, 400);
  }

  const rowCount = rows.length;
  const columnNames = Object.keys(rows[0] || {});
  const columnCount = columnNames.length;

  if (columnCount === 0) {
    throw new AppError('The dataset contains no columns.', ErrorCodes.INVALID_DATASET, 400);
  }

  // Detect duplicate rows
  const rowStrings = new Set<string>();
  let duplicateCount = 0;
  for (const row of rows) {
    const str = JSON.stringify(row);
    if (rowStrings.has(str)) {
      duplicateCount++;
    } else {
      rowStrings.add(str);
    }
  }
  const duplicatePercentage = Number(((duplicateCount / rowCount) * 100).toFixed(2));

  let totalMissingCells = 0;
  const totalCells = rowCount * columnCount;
  const columnsMeta: IColumnMeta[] = [];
  const issues: IQualityScore['issues'] = [];
  let potentialOutliersCount = 0;

  for (const colName of columnNames) {
    const rawValues = rows.map((r) => r[colName]);
    const missingCount = rawValues.filter((v) => v === null || v === undefined || v === '' || (typeof v === 'number' && isNaN(v))).length;
    totalMissingCells += missingCount;
    const missingPercentage = Number(((missingCount / rowCount) * 100).toFixed(2));

    const validValues = rawValues.filter((v) => v !== null && v !== undefined && v !== '' && !(typeof v === 'number' && isNaN(v)));
    const colType = inferType(rawValues);

    const uniqueSet = new Set(validValues.map((v) => String(v)));
    const uniqueCount = uniqueSet.size;
    const sampleValues = Array.from(uniqueSet).slice(0, 5);

    let minVal: any = undefined;
    let maxVal: any = undefined;
    let meanVal: number | undefined = undefined;
    let medianVal: number | undefined = undefined;
    let stdDevVal: number | undefined = undefined;

    if (colType === 'numeric') {
      const numValues = validValues.map((v) => Number(v)).filter((v) => !isNaN(v)).sort((a, b) => a - b);
      if (numValues.length > 0) {
        minVal = numValues[0];
        maxVal = numValues[numValues.length - 1];
        const sum = numValues.reduce((acc, curr) => acc + curr, 0);
        meanVal = Number((sum / numValues.length).toFixed(2));

        const mid = Math.floor(numValues.length / 2);
        medianVal = numValues.length % 2 !== 0 ? numValues[mid] : Number(((numValues[mid - 1] + numValues[mid]) / 2).toFixed(2));

        const variance = numValues.reduce((acc, curr) => acc + Math.pow(curr - (meanVal || 0), 2), 0) / numValues.length;
        stdDevVal = Number(Math.sqrt(variance).toFixed(2));

        // Detect Outliers (IQR method)
        const q1Index = Math.floor(numValues.length * 0.25);
        const q3Index = Math.floor(numValues.length * 0.75);
        const q1 = numValues[q1Index];
        const q3 = numValues[q3Index];
        const iqr = q3 - q1;
        const lowerBound = q1 - 1.5 * iqr;
        const upperBound = q3 + 1.5 * iqr;
        const outliers = numValues.filter((v) => v < lowerBound || v > upperBound);
        potentialOutliersCount += outliers.length;

        if (outliers.length > 0) {
          issues.push({
            type: 'warning',
            category: 'Outliers',
            message: `Column "${colName}" has ${outliers.length} potential outliers outside [${lowerBound.toFixed(1)}, ${upperBound.toFixed(1)}].`,
            affectedColumns: [colName],
          });
        }
      }
    } else if (colType === 'datetime') {
      const dateTimestamps = validValues
        .map((v) => Date.parse(String(v)))
        .filter((v) => !isNaN(v))
        .sort((a, b) => a - b);
      if (dateTimestamps.length > 0) {
        minVal = new Date(dateTimestamps[0]).toISOString().split('T')[0];
        maxVal = new Date(dateTimestamps[dateTimestamps.length - 1]).toISOString().split('T')[0];
      }
    }

    if (missingPercentage > 10) {
      issues.push({
        type: 'warning',
        category: 'Missing Values',
        message: `Column "${colName}" has ${missingPercentage}% missing values.`,
        affectedColumns: [colName],
      });
    }

    columnsMeta.push({
      name: colName,
      type: colType,
      missingCount,
      missingPercentage,
      uniqueCount,
      sampleValues,
      min: minVal,
      max: maxVal,
      mean: meanVal,
      median: medianVal,
      stdDev: stdDevVal,
    });
  }

  const overallMissingPct = Number(((totalMissingCells / totalCells) * 100).toFixed(2));

  if (duplicatePercentage > 2) {
    issues.push({
      type: 'warning',
      category: 'Duplicates',
      message: `Dataset has ${duplicateCount} duplicate rows (${duplicatePercentage}%).`,
    });
  }

  // Calculate Deterministic Quality Score (0 to 100)
  const missingScore = Math.max(0, Math.round(100 - overallMissingPct * 2.5));
  const duplicateScore = Math.max(0, Math.round(100 - duplicatePercentage * 4));
  const consistencyScore = Math.max(0, Math.round(100 - (issues.filter((i) => i.category === 'Type').length * 10)));
  const outlierPenalty = Math.min(20, Math.round((potentialOutliersCount / rowCount) * 100));
  const outlierScore = Math.max(0, 100 - outlierPenalty);

  const overallScore = Math.max(
    10,
    Math.min(100, Math.round(missingScore * 0.4 + duplicateScore * 0.25 + consistencyScore * 0.2 + outlierScore * 0.15))
  );

  const qualityScore: IQualityScore = {
    score: overallScore,
    missingScore,
    duplicateScore,
    consistencyScore,
    outlierScore,
    totalDuplicates: duplicateCount,
    duplicatePercentage,
    totalMissingCells,
    missingPercentage: overallMissingPct,
    potentialOutliersCount,
    issues,
  };

  return {
    rows,
    columns: columnsMeta,
    rowCount,
    columnCount,
    qualityScore,
  };
}
