import dotenv from 'dotenv';
import path from 'path';

// Load .env from backend or root directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000',

  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/datastory_ai',

  JWT_SECRET:
    process.env.JWT_SECRET || 'datastory_ai_default_secret_key_change_in_production_12345',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',

  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY || '',
  OPENROUTER_MODEL: process.env.OPENROUTER_MODEL || 'anthropic/claude-3.5-sonnet',

  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  GEMINI_MODEL: process.env.GEMINI_MODEL || 'gemini-2.5-flash',

  MAX_FILE_SIZE_MB: parseInt(process.env.MAX_FILE_SIZE_MB || '25', 10),
  MAX_ROWS: parseInt(process.env.MAX_ROWS || '100000', 10),
  MAX_COLUMNS: parseInt(process.env.MAX_COLUMNS || '100', 10),

  PYTHON_ANALYTICS_URL: process.env.PYTHON_ANALYTICS_URL || 'http://localhost:8000',

  UPLOAD_DIR: path.resolve(__dirname, '../../uploads'),
  SAMPLE_DATA_DIR: path.resolve(__dirname, '../../sample_data'),
};
