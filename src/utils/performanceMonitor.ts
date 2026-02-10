// ============================================================================
// WORLD-CLASS PERFORMANCE MONITORING
// ============================================================================

export interface PerformanceMetrics {
  // Core Web Vitals
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
  inp?: number; // Interaction to Next Paint
  fcp?: number; // First Contentful Paint
  ttfb?: number; // Time to First Byte
  tti?: number; // Time to Interactive
  
  // Custom metrics
  pageLoadTime?: number;
  resourcesLoadTime?: number;
  domContentLoaded?: number;
  
  // Network
  connectionType?: string;
  effectiveType?: string;
  downlink?: number;
  rtt?: number;
  
  // Device
  deviceMemory?: number;
  hardwareConcurrency?: number;
  
  // Bundle
  jsHeapSizeLimit?: number;
  totalJSHeapSize?: number;
  usedJSHeapSize?: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetrics = {};
  private observers: Map<string, PerformanceObserver> = new Map();

  constructor() {
    if (typeof window === 'undefined') return;
    
    this.initializeObservers();
    this.collectNavigationMetrics();
    this.collectNetworkInformation();
    this.collectDeviceInformation();
    this.collectMemoryInformation();
  }

  /**
   * Initialize Performance Observers for Core Web Vitals
   */
  private initializeObservers() {
    // Largest Contentful Paint (LCP)
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1] as any;
          this.metrics.lcp = lastEntry.renderTime || lastEntry.loadTime;
          this.reportMetric('LCP', this.metrics.lcp);
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        this.observers.set('lcp', lcpObserver);
      } catch (e) {
        console.warn('LCP observer not supported');
      }

      // First Input Delay (FID) / Interaction to Next Paint (INP)
      try {
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (entry.name === 'first-input') {
              this.metrics.fid = entry.processingStart - entry.startTime;
              this.reportMetric('FID', this.metrics.fid);
            }
            // INP is the maximum interaction latency
            const interactionTime = entry.processingStart - entry.startTime;
            if (!this.metrics.inp || interactionTime > this.metrics.inp) {
              this.metrics.inp = interactionTime;
              this.reportMetric('INP', this.metrics.inp);
            }
          });
        });
        fidObserver.observe({ 
          entryTypes: ['first-input', 'event'],
          buffered: true 
        });
        this.observers.set('fid', fidObserver);
      } catch (e) {
        console.warn('FID/INP observer not supported');
      }

      // Cumulative Layout Shift (CLS)
      try {
        let clsValue = 0;
        const clsObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
              this.metrics.cls = clsValue;
              this.reportMetric('CLS', this.metrics.cls);
            }
          });
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
        this.observers.set('cls', clsObserver);
      } catch (e) {
        console.warn('CLS observer not supported');
      }

      // First Contentful Paint (FCP)
      try {
        const fcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (entry.name === 'first-contentful-paint') {
              this.metrics.fcp = entry.startTime;
              this.reportMetric('FCP', this.metrics.fcp);
            }
          });
        });
        fcpObserver.observe({ entryTypes: ['paint'] });
        this.observers.set('fcp', fcpObserver);
      } catch (e) {
        console.warn('FCP observer not supported');
      }
    }
  }

  /**
   * Collect Navigation Timing metrics
   */
  private collectNavigationMetrics() {
    if ('performance' in window && 'getEntriesByType' in performance) {
      const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      if (navEntry) {
        this.metrics.ttfb = navEntry.responseStart - navEntry.requestStart;
        this.metrics.domContentLoaded = navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart;
        this.metrics.pageLoadTime = navEntry.loadEventEnd - navEntry.loadEventStart;
        this.metrics.resourcesLoadTime = navEntry.loadEventEnd - navEntry.responseEnd;
        
        // Calculate TTI (approximation)
        this.metrics.tti = navEntry.domInteractive - navEntry.fetchStart;
        
        this.reportMetric('TTFB', this.metrics.ttfb);
        this.reportMetric('TTI', this.metrics.tti);
        this.reportMetric('DOM Content Loaded', this.metrics.domContentLoaded);
        this.reportMetric('Page Load Time', this.metrics.pageLoadTime);
      }
    }
  }

  /**
   * Collect Network Information
   */
  private collectNetworkInformation() {
    if ('connection' in navigator || 'mozConnection' in navigator || 'webkitConnection' in navigator) {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
      
      if (connection) {
        this.metrics.connectionType = connection.type;
        this.metrics.effectiveType = connection.effectiveType;
        this.metrics.downlink = connection.downlink;
        this.metrics.rtt = connection.rtt;
      }
    }
  }

  /**
   * Collect Device Information
   */
  private collectDeviceInformation() {
    if ('deviceMemory' in navigator) {
      this.metrics.deviceMemory = (navigator as any).deviceMemory;
    }
    
    if ('hardwareConcurrency' in navigator) {
      this.metrics.hardwareConcurrency = navigator.hardwareConcurrency;
    }
  }

  /**
   * Collect Memory Information
   */
  private collectMemoryInformation() {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      this.metrics.jsHeapSizeLimit = memory.jsHeapSizeLimit;
      this.metrics.totalJSHeapSize = memory.totalJSHeapSize;
      this.metrics.usedJSHeapSize = memory.usedJSHeapSize;
    }
  }

  /**
   * Report metric to console and analytics
   */
  private reportMetric(name: string, value: number) {
    const formatted = value.toFixed(2);
    
    // Color code based on thresholds
    const getColor = (metric: string, val: number): string => {
      switch (metric) {
        case 'LCP':
          return val <= 2000 ? '✅' : val <= 4000 ? '⚠️' : '❌';
        case 'FID':
        case 'INP':
          return val <= 200 ? '✅' : val <= 500 ? '⚠️' : '❌';
        case 'CLS':
          return val <= 0.05 ? '✅' : val <= 0.25 ? '⚠️' : '❌';
        case 'FCP':
          return val <= 1800 ? '✅' : val <= 3000 ? '⚠️' : '❌';
        case 'TTFB':
          return val <= 600 ? '✅' : val <= 1500 ? '⚠️' : '❌';
        case 'TTI':
          return val <= 2500 ? '✅' : val <= 5000 ? '⚠️' : '❌';
        default:
          return '📊';
      }
    };

    console.log(`${getColor(name, value)} ${name}: ${formatted}ms`);

    // Send to analytics (placeholder - integrate with your analytics service)
    this.sendToAnalytics(name, value);
  }

  /**
   * Send metrics to analytics service
   */
  private sendToAnalytics(metric: string, value: number) {
    // Integrate with Google Analytics, Amplitude, Mixpanel, etc.
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'performance_metric', {
        metric_name: metric,
        metric_value: value,
        metric_category: 'Core Web Vitals'
      });
    }
  }

  /**
   * Get all collected metrics
   */
  public getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  /**
   * Print performance report
   */
  public printReport() {
    console.group('🚀 Performance Report');
    console.log('Core Web Vitals:', {
      LCP: this.metrics.lcp ? `${this.metrics.lcp.toFixed(2)}ms` : 'N/A',
      FID: this.metrics.fid ? `${this.metrics.fid.toFixed(2)}ms` : 'N/A',
      INP: this.metrics.inp ? `${this.metrics.inp.toFixed(2)}ms` : 'N/A',
      CLS: this.metrics.cls ? this.metrics.cls.toFixed(4) : 'N/A',
      FCP: this.metrics.fcp ? `${this.metrics.fcp.toFixed(2)}ms` : 'N/A',
      TTFB: this.metrics.ttfb ? `${this.metrics.ttfb.toFixed(2)}ms` : 'N/A',
      TTI: this.metrics.tti ? `${this.metrics.tti.toFixed(2)}ms` : 'N/A',
    });
    
    if (this.metrics.connectionType) {
      console.log('Network:', {
        Type: this.metrics.connectionType,
        'Effective Type': this.metrics.effectiveType,
        'Downlink': this.metrics.downlink ? `${this.metrics.downlink} Mbps` : 'N/A',
        'RTT': this.metrics.rtt ? `${this.metrics.rtt}ms` : 'N/A',
      });
    }
    
    if (this.metrics.deviceMemory || this.metrics.hardwareConcurrency) {
      console.log('Device:', {
        'Memory': this.metrics.deviceMemory ? `${this.metrics.deviceMemory} GB` : 'N/A',
        'CPU Cores': this.metrics.hardwareConcurrency || 'N/A',
      });
    }
    
    if (this.metrics.usedJSHeapSize) {
      console.log('Memory Usage:', {
        'Used': `${(this.metrics.usedJSHeapSize / 1048576).toFixed(2)} MB`,
        'Total': `${(this.metrics.totalJSHeapSize! / 1048576).toFixed(2)} MB`,
        'Limit': `${(this.metrics.jsHeapSizeLimit! / 1048576).toFixed(2)} MB`,
        'Usage %': `${((this.metrics.usedJSHeapSize / this.metrics.jsHeapSizeLimit!) * 100).toFixed(2)}%`,
      });
    }
    
    console.groupEnd();
  }

  /**
   * Check if metrics meet world-class standards
   */
  public meetsStandards(): boolean {
    const checks = [
      { name: 'LCP', value: this.metrics.lcp, threshold: 2000 },
      { name: 'INP', value: this.metrics.inp, threshold: 200 },
      { name: 'CLS', value: this.metrics.cls, threshold: 0.05 },
      { name: 'TTFB', value: this.metrics.ttfb, threshold: 600 },
      { name: 'TTI', value: this.metrics.tti, threshold: 2500 },
    ];

    const results = checks.map(check => {
      if (check.value === undefined) return true; // Skip if not measured yet
      const passed = check.value <= check.threshold;
      if (!passed) {
        console.warn(`❌ ${check.name} (${check.value.toFixed(2)}) exceeds threshold (${check.threshold})`);
      }
      return passed;
    });

    return results.every(r => r);
  }

  /**
   * Cleanup observers
   */
  public cleanup() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
  }
}

// Export singleton instance
export const performanceMonitor = new PerformanceMonitor();

// Automatically print report after page load
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(() => {
      performanceMonitor.printReport();
      if (performanceMonitor.meetsStandards()) {
        console.log('🎉 All metrics meet world-class standards!');
      } else {
        console.warn('⚠️ Some metrics need optimization');
      }
    }, 5000); // Wait 5s after load for metrics to stabilize
  });
}

// Export for manual use
export default performanceMonitor;
