import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../utils/logger';

let isMemoryServer = false;

export async function connectDB(): Promise<void> {
  try {
    // Attempt standard connection first
    mongoose.set('strictQuery', false);
    
    // Set a 3 second serverSelectionTimeout so we don't hang if local mongodb is down
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    
    logger.info(`MongoDB Connected successfully to: ${env.MONGODB_URI}`);
  } catch (error: any) {
    logger.warn(`Could not connect to MongoDB URI (${env.MONGODB_URI}): ${error.message}`);
    logger.info('Starting embedded MongoDB Memory Server for zero-friction local development...');
    
    try {
      // Dynamic import of mongodb-memory-server
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      
      await mongoose.connect(uri);
      isMemoryServer = true;
      logger.info(`Connected to embedded in-memory MongoDB at: ${uri}`);
    } catch (memErr: any) {
      logger.error('Failed to initialize in-memory MongoDB:', memErr.message);
      throw error;
    }
  }
}

export function isUsingMemoryServer(): boolean {
  return isMemoryServer;
}
