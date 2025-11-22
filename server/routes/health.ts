import { Router, Request, Response } from 'express';
import type { HealthResponse } from '../types/index.js';

const router = Router();
const startTime = Date.now();

router.get('/healthz', (req: Request, res: Response) => {
  const healthResponse: HealthResponse = {
    ok: true,
    version: '1.0',
    uptime: Math.floor((Date.now() - startTime) / 1000),
    timestamp: new Date().toISOString()
  };

  res.status(200).json(healthResponse);
});

export default router;
