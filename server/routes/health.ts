import { Router, Request, Response } from 'express';
import os from 'os';
import process from 'process';
import type { HealthResponse } from '../types/index.js';

const router = Router();
const startTime = Date.now();

router.get('/healthz', (req: Request, res: Response) => {
  const uptime = Math.floor((Date.now() - startTime) / 1000);
  const systemUptime = Math.floor(os.uptime());
  
  const healthResponse: HealthResponse = {
    ok: true,
    version: '1.0',
    uptime: uptime,
    timestamp: new Date().toISOString(),
    system: {
      platform: os.platform(),
      arch: os.arch(),
      nodeVersion: process.version,
      totalMemory: Math.round(os.totalmem() / 1024 / 1024), // MB
      freeMemory: Math.round(os.freemem() / 1024 / 1024), // MB
      systemUptime: systemUptime,
      loadAverage: os.loadavg(),
      hostname: os.hostname()
    },
    process: {
      pid: process.pid,
      memoryUsage: {
        rss: Math.round(process.memoryUsage().rss / 1024 / 1024), // MB
        heapTotal: Math.round(process.memoryUsage().heapTotal / 1024 / 1024), // MB
        heapUsed: Math.round(process.memoryUsage().heapUsed / 1024 / 1024), // MB
        external: Math.round(process.memoryUsage().external / 1024 / 1024) // MB
      },
      cpuUsage: process.cpuUsage()
    }
  };

  res.status(200).json(healthResponse);
});

export default router;
