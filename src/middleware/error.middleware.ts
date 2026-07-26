import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/response.js';
import { config } from '../config/env.js';

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(`[Global Error Handler] ${req.method} ${req.path}:`, err);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal Server Error';
  const details = config.nodeEnv === 'development' ? err.stack : undefined;

  return errorResponse(res, message, statusCode, details);
};
