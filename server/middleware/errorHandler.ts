import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Error:', err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: 'Validation error',
      details: err.issues.map((e: { path: any[]; message: string }) => ({
        field: e.path.join('.'),
        message: e.message
      }))
    });
  }

  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
}
