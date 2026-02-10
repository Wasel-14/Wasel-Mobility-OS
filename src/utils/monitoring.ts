/**
 * Application Performance Monitoring (APM)
 * Tracks metrics, logs, and system health
 */

import { logEvent } from './sentry';

// Conditional Supabase import
let supabase: any = null;

async function getSupabase() {
  if (!supabase && import.meta.env.VITE_SUPABASE_URL) {
    try {
      const { supabase: sb } = await import('../services/api');
      supabase = sb;
    } catch (error) {
      console.warn('Supabase not available for monitoring');
    }
  }
  return supabase;
}

interface PerformanceMetric {
  name: string;
  value: number;
  unit: 'ms' | 'bytes' | 'count' | 'percent';
  timestamp: number;
  tags?: Record<string, string>;
}

interface HealthCheckResult {
  status: 'healthy' | 'degraded' | 'unhealthy';
  checks: {
    name: string;
    status: 'pass' | 'fail' | 'warn';
    message?: string;
    latency?: number;
  }[];
  timestamp: number;
}

class MonitoringService {
  private metrics: PerformanceMetric[] = [];
  private readonly MAX_METRICS = 1000;
  private healthCheckInterval: number | null = null;

  /**
   * Track custom metric
   */
  trackMetric(
    name: string,
    value: number,
    unit: PerformanceMetric['unit'] = 'count',
    tags?: Record<string, string>
  ) {
    const metric: PerformanceMetric = {
      name,
      value,
      unit,
      timestamp: Date.now(),
      tags,
    };

    this.metrics.push(metric);

    // Keep metrics array size manageable
    if (this.metrics.length > this.MAX_METRICS) {
      this.metrics.shift();
    }

    // Log to console in development
    if (import.meta.env.DEV) {
      console.log(`[Metric] ${name}: ${value}${unit}`, tags);
    }

    // Send to backend in production
    if (import.meta.env.PROD) {
      this.sendMetricToBackend(metric);
    }
  }

  /**
   * Track API call performance
   */
  trackAPICall(
    endpoint: string,
    method: string,
    duration: number,
    status: number,
    error?: Error
  ) {
    this.trackMetric('api_call_duration', duration, 'ms', {
      endpoint,
      method,
      status: status.toString(),
      error: error ? 'true' : 'false',
    });

    if (error) {
      this.trackMetric('api_call_error', 1, 'count', {
        endpoint,
        method,
        status: status.toString(),
      });
    }
  }

  /**
   * Track page load performance
   */
  trackPageLoad(route: string) {
    if (!window.performance) return;

    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    
    if (navigation) {
      const metrics = {
        dns: navigation.domainLookupEnd - navigation.domainLookupStart,
        tcp: navigation.connectEnd - navigation.connectStart,
        request: navigation.responseStart - navigation.requestStart,
        response: navigation.responseEnd - navigation.responseStart,
        dom: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
        load: navigation.loadEventEnd - navigation.loadEventStart,
        total: navigation.loadEventEnd - navigation.fetchStart,
      };

      Object.entries(metrics).forEach(([name, value]) => {
        this.trackMetric(`page_${name}`, value, 'ms', { route });
      });
    }
  }

  /**
   * Track Core Web Vitals
   */
  trackWebVitals() {
    // LCP - Largest Contentful Paint
    this.observePerformanceEntry('largest-contentful-paint', (entry: any) => {
      this.trackMetric('lcp', entry.renderTime || entry.loadTime, 'ms');
    });

    // FID - First Input Delay
    this.observePerformanceEntry('first-input', (entry: any) => {
      this.trackMetric('fid', entry.processingStart - entry.startTime, 'ms');
    });

    // CLS - Cumulative Layout Shift
    let clsValue = 0;
    this.observePerformanceEntry('layout-shift', (entry: any) => {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
        this.trackMetric('cls', clsValue * 100, 'percent');
      }
    });

    // INP - Interaction to Next Paint (replacing FID)
    this.observePerformanceEntry('event', (entry: any) => {
      if (entry.duration) {
        this.trackMetric('inp', entry.duration, 'ms');
      }
    });
  }

  /**
   * Observe performance entries
   */
  private observePerformanceEntry(
    type: string,
    callback: (entry: PerformanceEntry) => void
  ) {
    try {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach(callback);
      });
      observer.observe({ type, buffered: true } as PerformanceObserverInit);
    } catch (error) {
      console.error(`Failed to observe ${type}:`, error);
    }
  }

  /**
   * Track memory usage
   */
  trackMemoryUsage() {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      this.trackMetric('memory_used', memory.usedJSHeapSize, 'bytes');
      this.trackMetric('memory_total', memory.totalJSHeapSize, 'bytes');
      this.trackMetric('memory_limit', memory.jsHeapSizeLimit, 'bytes');
    }
  }

  /**
   * Track network information
   */
  trackNetworkInfo() {
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      this.trackMetric('network_downlink', connection.downlink || 0, 'ms');
      this.trackMetric('network_rtt', connection.rtt || 0, 'ms');
      
      logEvent('network_type', { type: connection.effectiveType });
    }
  }

  /**
   * Perform health checks
   */
  async performHealthCheck(): Promise<HealthCheckResult> {
    const checks: HealthCheckResult['checks'] = [];

    // Check API connectivity
    const apiCheck = await this.checkAPI();
    checks.push(apiCheck);

    // Check database connectivity
    const dbCheck = await this.checkDatabase();
    checks.push(dbCheck);

    // Check payment gateway
    const paymentCheck = await this.checkPaymentGateway();
    checks.push(paymentCheck);

    // Check memory usage
    const memoryCheck = this.checkMemory();
    checks.push(memoryCheck);

    // Determine overall status
    const hasFailure = checks.some(c => c.status === 'fail');
    const hasWarning = checks.some(c => c.status === 'warn');
    
    const status = hasFailure ? 'unhealthy' : hasWarning ? 'degraded' : 'healthy';

    return {
      status,
      checks,
      timestamp: Date.now(),
    };
  }

  /**
   * Check API health
   */
  private async checkAPI(): Promise<HealthCheckResult['checks'][0]> {
    const start = Date.now();
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/make-server-0b1f4071/health`,
        { signal: AbortSignal.timeout(5000) }
      );
      
      const latency = Date.now() - start;
      
      if (response.ok) {
        return {
          name: 'api',
          status: latency > 1000 ? 'warn' : 'pass',
          message: latency > 1000 ? 'High latency' : 'OK',
          latency,
        };
      }
      
      return {
        name: 'api',
        status: 'fail',
        message: `HTTP ${response.status}`,
        latency,
      };
    } catch (error) {
      return {
        name: 'api',
        status: 'fail',
        message: error instanceof Error ? error.message : 'Unknown error',
        latency: Date.now() - start,
      };
    }
  }

  /**
   * Check database connectivity
   */
  private async checkDatabase(): Promise<HealthCheckResult['checks'][0]> {
    const start = Date.now();
    try {
      const sb = await getSupabase();
      
      if (!sb) {
        return {
          name: 'database',
          status: 'warn',
          message: 'Supabase not configured',
          latency: 0,
        };
      }

      // Simple query to test database
      const { error } = await sb
        .from('profiles')
        .select('id')
        .limit(1);
      
      const latency = Date.now() - start;
      
      if (error) {
        return {
          name: 'database',
          status: 'fail',
          message: error.message,
          latency,
        };
      }
      
      return {
        name: 'database',
        status: latency > 500 ? 'warn' : 'pass',
        message: latency > 500 ? 'Slow query' : 'OK',
        latency,
      };
    } catch (error) {
      return {
        name: 'database',
        status: 'fail',
        message: error instanceof Error ? error.message : 'Unknown error',
        latency: Date.now() - start,
      };
    }
  }

  /**
   * Check payment gateway
   */
  private async checkPaymentGateway(): Promise<HealthCheckResult['checks'][0]> {
    // For Stripe, we can check if the API key is valid
    try {
      if (!import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY) {
        return {
          name: 'payment',
          status: 'warn',
          message: 'Stripe not configured',
        };
      }
      
      return {
        name: 'payment',
        status: 'pass',
        message: 'OK',
      };
    } catch (error) {
      return {
        name: 'payment',
        status: 'fail',
        message: 'Payment gateway unavailable',
      };
    }
  }

  /**
   * Check memory usage
   */
  private checkMemory(): HealthCheckResult['checks'][0] {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      const usagePercent = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
      
      if (usagePercent > 90) {
        return {
          name: 'memory',
          status: 'fail',
          message: `High memory usage: ${usagePercent.toFixed(1)}%`,
        };
      } else if (usagePercent > 70) {
        return {
          name: 'memory',
          status: 'warn',
          message: `Elevated memory usage: ${usagePercent.toFixed(1)}%`,
        };
      }
      
      return {
        name: 'memory',
        status: 'pass',
        message: `${usagePercent.toFixed(1)}% used`,
      };
    }
    
    return {
      name: 'memory',
      status: 'pass',
      message: 'Memory API not available',
    };
  }

  /**
   * Start periodic health checks
   */
  startHealthChecks(intervalMs: number = 60000) {
    if (this.healthCheckInterval) {
      console.log('Health checks already running');
      return;
    }

    console.log('Starting health checks...');
    
    // Initial check
    this.performHealthCheck().then(result => {
      console.log('Health check:', result);
    });

    // Periodic checks
    this.healthCheckInterval = setInterval(async () => {
      const result = await this.performHealthCheck();
      console.log('Health check:', result);
      
      // Log unhealthy status
      if (result.status === 'unhealthy') {
        logEvent('system_unhealthy', result, 'error');
      }
    }, intervalMs) as unknown as number;
  }

  /**
   * Stop health checks
   */
  stopHealthChecks() {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
      console.log('Health checks stopped');
    }
  }

  /**
   * Send metric to backend
   */
  private async sendMetricToBackend(metric: PerformanceMetric) {
    try {
      // Batch metrics to reduce requests
      // In production, use a queue or batch processor
      await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/make-server-0b1f4071/metrics`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(metric),
        }
      );
    } catch (error) {
      // Silently fail to avoid impacting user experience
      console.error('Failed to send metric:', error);
    }
  }

  /**
   * Get metric summary
   */
  getMetricSummary(name: string, periodMs: number = 60000) {
    const cutoff = Date.now() - periodMs;
    const relevantMetrics = this.metrics.filter(
      m => m.name === name && m.timestamp >= cutoff
    );

    if (relevantMetrics.length === 0) {
      return null;
    }

    const values = relevantMetrics.map(m => m.value);
    const sum = values.reduce((a, b) => a + b, 0);
    const avg = sum / values.length;
    const min = Math.min(...values);
    const max = Math.max(...values);
    
    // Calculate percentiles
    const sorted = [...values].sort((a, b) => a - b);
    const p50 = sorted[Math.floor(sorted.length * 0.5)];
    const p95 = sorted[Math.floor(sorted.length * 0.95)];
    const p99 = sorted[Math.floor(sorted.length * 0.99)];

    return {
      count: values.length,
      avg,
      min,
      max,
      p50,
      p95,
      p99,
    };
  }
}

export const monitoringService = new MonitoringService();

// Auto-initialize in production
if (typeof window !== 'undefined') {
  // Track Web Vitals
  monitoringService.trackWebVitals();
  
  // Track page load
  if (document.readyState === 'complete') {
    monitoringService.trackPageLoad(window.location.pathname);
  } else {
    window.addEventListener('load', () => {
      monitoringService.trackPageLoad(window.location.pathname);
    });
  }
  
  // Start health checks in production
  if (import.meta.env.PROD) {
    monitoringService.startHealthChecks();
  }
  
  // Track memory and network periodically
  setInterval(() => {
    monitoringService.trackMemoryUsage();
    monitoringService.trackNetworkInfo();
  }, 30000);
}