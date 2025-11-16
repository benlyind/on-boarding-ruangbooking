/**
 * Environment Configuration
 * Load and validate environment variables
 */

import { config } from 'dotenv';

// Load .env file
config();

export const envConfig = {
  // Gemini AI
  gemini: {
    apiKey: process.env.GEMINI_API_KEY || '',
  },

  // Unsplash
  unsplash: {
    accessKey: process.env.UNSPLASH_ACCESS_KEY || '',
    secretKey: process.env.UNSPLASH_SECRET_KEY || '',
  },

  // Server
  server: {
    port: parseInt(process.env.PORT || '3000', 10),
    nodeEnv: process.env.NODE_ENV || 'development',
  },

  // Image Processing
  imageProcessing: {
    quality: parseInt(process.env.IMAGE_QUALITY || '85', 10),
    format: process.env.IMAGE_FORMAT || 'webp',
    maxSizeMB: parseInt(process.env.MAX_IMAGE_DOWNLOAD_SIZE_MB || '10', 10),
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '3600000', 10), // 1 hour
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10),
  },

  // CORS
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
  },

  // Logging
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

/**
 * Validate required environment variables
 */
export function validateEnv(): void {
  const required = [
    { key: 'GEMINI_API_KEY', value: envConfig.gemini.apiKey },
    { key: 'UNSPLASH_ACCESS_KEY', value: envConfig.unsplash.accessKey },
  ];

  const missing = required.filter(({ value }) => !value).map(({ key }) => key);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}\n` +
        'Please check your .env file or set these variables.'
    );
  }

  console.log('✅ Environment variables validated successfully');
}
