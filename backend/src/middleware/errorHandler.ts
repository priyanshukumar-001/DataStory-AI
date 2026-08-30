import { Request, Response, NextFunction } from 'express';
import { AppError, ErrorCodes } from '../utils/errors';
import { logger } from '../utils/logger';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Handle Multer errors (e.g. file too large)
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      res.status(400).json({
        success: false,
        error: {
          code: ErrorCodes.FILE_TOO_LARGE,
          message: `File size exceeds the allowed limit. Maximum allowed size is ${process.env.MAX_FILE_SIZE_MB || 25}MB.`,
        },
      });
      return;
    }
  }

  const status = err.status || 500;
  const code = err.code || ErrorCodes.INTERNAL_ERROR;
  const message = err.message || 'An unexpected internal server error occurred.';
  const details = err.details || null;

  logger.error(`[${req.method}] ${req.originalUrl} - ${status} ${code}: ${message}`, err.stack);

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(details ? { details } : {}),
      ...(process.env.NODE_ENV === 'development' && status === 500 ? { stack: err.stack } : {}),
    },
  });
}
