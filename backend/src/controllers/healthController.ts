import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { env } from '../config/env';
import { isUsingMemoryServer } from '../config/db';

export const healthController = {
  getHealth(req: Request, res: Response): void {
    const dbState = mongoose.connection.readyState;
    const dbStatusMap: Record<number, string> = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };

    res.status(200).json({
      success: true,
      status: 'healthy',
      timestamp: new Date().toISOString(),
      service: 'DataStory AI Backend API',
      version: '1.0.0',
      database: {
        status: dbStatusMap[dbState] || 'unknown',
        isMemoryServer: isUsingMemoryServer(),
      },
      aiProviders: {
        openRouterConfigured: !!env.OPENROUTER_API_KEY,
        geminiConfigured: !!env.GEMINI_API_KEY,
        deterministicFallbackActive: true,
      },
      analyticsEngine: {
        status: 'active',
        maxRows: env.MAX_ROWS,
        maxFileSizeMb: env.MAX_FILE_SIZE_MB,
      },
    });
  },
};
