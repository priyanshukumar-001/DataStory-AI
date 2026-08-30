import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { AppError, ErrorCodes } from '../utils/errors';

export function validateRequest(req: Request, res: Response, next: NextFunction): void {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorDetails = errors.array().map((err) => ({
      field: (err as any).path || (err as any).param,
      message: err.msg,
    }));
    return next(
      new AppError(
        errorDetails[0]?.message || 'Validation failed',
        ErrorCodes.VALIDATION_ERROR,
        400,
        errorDetails
      )
    );
  }
  next();
}
