import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { env } from './config/env';
import { connectDB } from './config/db';
import { errorHandler } from './middleware/errorHandler';
import { AppError, ErrorCodes } from './utils/errors';
import { logger } from './utils/logger';

// Route imports
import healthRoutes from './routes/healthRoutes';
import authRoutes from './routes/authRoutes';
import datasetRoutes from './routes/datasetRoutes';
import analysisRoutes from './routes/analysisRoutes';
import storyRoutes from './routes/storyRoutes';
import reportRoutes from './routes/reportRoutes';

const app = express();

// Security and utility middlewares
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or same-origin)
      if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1') || origin === env.CLIENT_URL) {
        callback(null, true);
      } else {
        callback(null, true); // Permissive in dev, configurable for production
      }
    },
    credentials: true,
  })
);

app.use(morgan('dev'));
app.use(compression());
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// API Routes
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/datasets', datasetRoutes);
app.use('/api/analyses', analysisRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/reports', reportRoutes);

// Catch unhandled 404 routes
app.use((req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Endpoint ${req.originalUrl} not found on this server.`, ErrorCodes.RESOURCE_NOT_FOUND, 404));
});

// Centralized error handling middleware
app.use(errorHandler);

// Start server
export async function startServer(): Promise<void> {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      logger.info(`========================================================`);
      logger.info(`  DataStory AI Backend Server running on port ${env.PORT}`);
      logger.info(`  Environment: ${env.NODE_ENV}`);
      logger.info(`  Health Check: http://localhost:${env.PORT}/api/health`);
      logger.info(`========================================================`);
    });
  } catch (error: any) {
    logger.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

export default app;
