export interface Link {
  id: string;
  code: string;
  target_url: string;
  total_clicks: number;
  last_clicked_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateLinkRequest {
  target_url: string;
  code?: string;
}

export interface HealthResponse {
  ok: boolean;
  version: string;
  uptime: number;
  timestamp: string;
  system: {
    platform: string;
    arch: string;
    nodeVersion: string;
    totalMemory: number;
    freeMemory: number;
    systemUptime: number;
    loadAverage: number[];
    hostname: string;
  };
  process: {
    pid: number;
    memoryUsage: {
      rss: number;
      heapTotal: number;
      heapUsed: number;
      external: number;
    };
    cpuUsage: {
      user: number;
      system: number;
    };
  };
}
