/**
 * Server Entry Point
 * Express server for RuangBooking Auto-Setup API
 */

import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { envConfig, validateEnv } from './config/env.config.js';
import generateRoutes from './routes/generate.route.js';

// Validate environment variables before starting
try {
  validateEnv();
} catch (error) {
  console.error('❌ Environment validation failed:', error);
  process.exit(1);
}

const app = express();
const PORT = envConfig.server.port;

// Middleware
app.use(helmet()); // Security headers
app.use(cors({
  origin: envConfig.cors.origin,
  credentials: true,
}));
app.use(express.json({ limit: '50mb' })); // Allow large payloads
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Routes
app.use('/api', generateRoutes);

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    service: 'RuangBooking Auto-Setup API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      generateSetup: 'POST /api/generate-setup',
      health: 'GET /api/health',
      version: 'GET /api/version',
    },
    documentation: 'https://github.com/ruangbooking/auto-setup',
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found',
    path: req.path,
  });
});

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('❌ Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: envConfig.server.nodeEnv === 'development' ? err.message : undefined,
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n' + '═'.repeat(80));
  console.log('🚀 RUANGBOOKING AUTO-SETUP API');
  console.log('═'.repeat(80));
  console.log(`Environment: ${envConfig.server.nodeEnv}`);
  console.log(`Port: ${PORT}`);
  console.log(`AI Model: Gemini 2.0 Flash (Experimental)`);
  console.log(`Image Source: Unsplash API`);
  console.log(`\nServer running at: http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log('═'.repeat(80) + '\n');
  console.log('✅ Server is ready to accept requests\n');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n⚠️  SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n⚠️  SIGINT received, shutting down gracefully...');
  process.exit(0);
});
