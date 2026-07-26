import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import apiRouter from './routes/index.js';
import { globalErrorHandler } from './middleware/error.middleware.js';
import { successResponse, errorResponse } from './utils/response.js';

const app = express();

// Global Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Colorful terminal request/response logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  const cyan = '\x1b[36m';
  const green = '\x1b[32m';
  const yellow = '\x1b[33m';
  const red = '\x1b[31m';
  const reset = '\x1b[0m';
  const bold = '\x1b[1m';

  console.log(`${bold}${cyan}📡 [BACKEND REQ] ${req.method}${reset} ${cyan}${req.originalUrl}${reset}`);
  if (req.body && Object.keys(req.body).length > 0) {
    const safeBody = { ...req.body };
    if (safeBody.password) safeBody.password = '***';
    console.log(`   ${cyan}Body: ${JSON.stringify(safeBody)}${reset}`);
  }

  res.on('finish', () => {
    const duration = Date.now() - start;
    const status = res.statusCode;
    if (status >= 200 && status < 300) {
      console.log(`${bold}${green}✅ [BACKEND RES ${status}] ${req.method}${reset} ${green}${req.originalUrl}${reset} (${duration}ms)`);
    } else if (status >= 400 && status < 500) {
      console.log(`${bold}${yellow}⚠️ [BACKEND WARN ${status}] ${req.method}${reset} ${yellow}${req.originalUrl}${reset} (${duration}ms)`);
    } else {
      console.log(`${bold}${red}❌ [BACKEND ERR ${status}] ${req.method}${reset} ${red}${req.originalUrl}${reset} (${duration}ms)`);
    }
  });

  next();
});

app.use(morgan('dev'));

// Health check endpoint
app.get('/api/v1/health', (req: Request, res: Response) => {
  return successResponse(
    res,
    {
      status: 'healthy',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    'FRD Backend API is online and operational.'
  );
});

// API Routes
app.use('/api/v1', apiRouter);

// 404 Handler
app.use((req: Request, res: Response) => {
  return errorResponse(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
});

// Global Error Handler
app.use(globalErrorHandler);

export default app;
