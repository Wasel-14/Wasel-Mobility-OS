/**
 * PERFORMANCE OPTIMIZATION UTILITIES
 * 
 * This module provides tools to measure and improve application performance.
 */

// Measure component render time
export function measureRenderTime(componentName: string) {
  const start = performance.now();
  
  return () => {
    const end = performance.now();
    const renderTime = end - start;
    
    if (renderTime > 16) { // More than one frame at 60fps
      console.warn(`⚠️ ${componentName} took ${renderTime.toFixed(2)}ms to render`);
    } else {
      console.log(`✅ ${componentName} rendered in ${renderTime.toFixed(2)}ms`);
    }
    
    return renderTime;
  };
}

// Debounce function for search inputs
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll handlers
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Lazy load images with intersection observer
export function lazyLoadImage(img: HTMLImageElement) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const image = entry.target as HTMLImageElement;
        const src = image.getAttribute('data-src');
        
        if (src) {
          image.src = src;
          image.removeAttribute('data-src');
        }
        
        observer.unobserve(image);
      }
    });
  });
  
  observer.observe(img);
  
  return () => observer.unobserve(img);
}

// Measure API call duration
export async function measureApiCall<T>(
  name: string,
  apiCall: () => Promise<T>
): Promise<T> {
  const start = performance.now();
  
  try {
    const result = await apiCall();
    const end = performance.now();
    const duration = end - start;
    
    if (duration > 1000) {
      console.warn(`⚠️ API call "${name}" took ${duration.toFixed(2)}ms`);
    } else {
      console.log(`✅ API call "${name}" completed in ${duration.toFixed(2)}ms`);
    }
    
    return result;
  } catch (error) {
    const end = performance.now();
    const duration = end - start;
    console.error(`❌ API call "${name}" failed after ${duration.toFixed(2)}ms`, error);
    throw error;
  }
}

// Get Core Web Vitals
export function getCoreWebVitals() {
  return {
    FCP: getFCP(),
    LCP: getLCP(),
    FID: getFID(),
    CLS: getCLS(),
    TTFB: getTTFB(),
  };
}

// First Contentful Paint
function getFCP(): number | null {
  const paintEntries = performance.getEntriesByType('paint');
  const fcpEntry = paintEntries.find((entry) => entry.name === 'first-contentful-paint');
  return fcpEntry ? fcpEntry.startTime : null;
}

// Largest Contentful Paint
function getLCP(): Promise<number> {
  return new Promise((resolve) => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as any;
      resolve(lastEntry.renderTime || lastEntry.loadTime);
      observer.disconnect();
    });
    
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  });
}

// First Input Delay
function getFID(): Promise<number> {
  return new Promise((resolve) => {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const firstEntry = entries[0] as any;
      resolve(firstEntry.processingStart - firstEntry.startTime);
      observer.disconnect();
    });
    
    observer.observe({ entryTypes: ['first-input'] });
  });
}

// Cumulative Layout Shift
function getCLS(): number {
  let clsValue = 0;
  let clsEntries: any[] = [];
  
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!(entry as any).hadRecentInput) {
        const firstSessionEntry = clsEntries[0];
        const lastSessionEntry = clsEntries[clsEntries.length - 1];
        
        if (
          clsEntries.length === 0 ||
          (entry as any).startTime - lastSessionEntry.startTime < 1000 &&
          (entry as any).startTime - firstSessionEntry.startTime < 5000
        ) {
          clsEntries.push(entry);
          clsValue += (entry as any).value;
        }
      }
    }
  });
  
  observer.observe({ entryTypes: ['layout-shift'] });
  
  return clsValue;
}

// Time to First Byte
function getTTFB(): number {
  const navigationEntry = performance.getEntriesByType('navigation')[0] as any;
  return navigationEntry ? navigationEntry.responseStart - navigationEntry.requestStart : 0;
}

// Report Web Vitals to analytics
export function reportWebVitals(metric: any) {
  // Send to analytics service (Google Analytics, etc.)
  if (window.gtag) {
    window.gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
  
  console.log(`📊 ${metric.name}:`, metric.value);
}

// Optimize images
export function optimizeImage(
  src: string,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'avif' | 'jpg' | 'png';
  } = {}
): string {
  const { width, height, quality = 80, format = 'webp' } = options;
  
  // If using a CDN like Cloudflare Images or Imgix
  const params = new URLSearchParams();
  
  if (width) params.append('w', width.toString());
  if (height) params.append('h', height.toString());
  params.append('q', quality.toString());
  params.append('f', format);
  
  return `${src}?${params.toString()}`;
}

// Prefetch critical resources
export function prefetchResource(url: string, type: 'script' | 'style' | 'image' | 'fetch') {
  const link = document.createElement('link');
  link.rel = type === 'fetch' ? 'prefetch' : 'preload';
  
  switch (type) {
    case 'script':
      link.as = 'script';
      break;
    case 'style':
      link.as = 'style';
      break;
    case 'image':
      link.as = 'image';
      break;
  }
  
  link.href = url;
  document.head.appendChild(link);
}

// Measure bundle size
export function measureBundleSize() {
  if (performance.getEntriesByType) {
    const resources = performance.getEntriesByType('resource');
    let totalSize = 0;
    
    resources.forEach((resource: any) => {
      if (resource.transferSize) {
        totalSize += resource.transferSize;
      }
    });
    
    const sizeMB = (totalSize / 1024 / 1024).toFixed(2);
    console.log(`📦 Total bundle size: ${sizeMB}MB`);
    
    return totalSize;
  }
  
  return 0;
}

// Check if user prefers reduced motion
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Optimize animations based on user preference
export function getAnimationDuration(defaultDuration: number): number {
  return prefersReducedMotion() ? 0 : defaultDuration;
}

// Memory usage monitoring
export function checkMemoryUsage() {
  if ((performance as any).memory) {
    const memory = (performance as any).memory;
    const usedMemory = (memory.usedJSHeapSize / 1024 / 1024).toFixed(2);
    const totalMemory = (memory.totalJSHeapSize / 1024 / 1024).toFixed(2);
    const limit = (memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2);
    
    console.log(`💾 Memory: ${usedMemory}MB / ${totalMemory}MB (Limit: ${limit}MB)`);
    
    const usage = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
    
    if (usage > 90) {
      console.warn('⚠️ High memory usage detected!');
    }
    
    return {
      used: usedMemory,
      total: totalMemory,
      limit,
      percentage: usage.toFixed(2),
    };
  }
  
  return null;
}

// Create performance observer for long tasks
export function monitorLongTasks(threshold: number = 50) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > threshold) {
        console.warn(`⚠️ Long task detected: ${entry.duration.toFixed(2)}ms`, entry);
      }
    }
  });
  
  observer.observe({ entryTypes: ['longtask'] });
  
  return () => observer.disconnect();
}

// Batch operations for better performance
export function batchOperations<T>(
  operations: Array<() => T>,
  batchSize: number = 10
): Promise<T[]> {
  return new Promise((resolve) => {
    const results: T[] = [];
    let currentBatch = 0;
    
    const processBatch = () => {
      const start = currentBatch * batchSize;
      const end = Math.min(start + batchSize, operations.length);
      
      for (let i = start; i < end; i++) {
        results.push(operations[i]());
      }
      
      currentBatch++;
      
      if (end < operations.length) {
        requestAnimationFrame(processBatch);
      } else {
        resolve(results);
      }
    };
    
    processBatch();
  });
}

// Initialize performance monitoring
export function initPerformanceMonitoring() {
  console.log('🚀 Performance monitoring initialized');
  
  // Monitor Core Web Vitals
  getCoreWebVitals();
  
  // Monitor long tasks
  monitorLongTasks();
  
  // Check bundle size
  setTimeout(() => {
    measureBundleSize();
  }, 1000);
  
  // Check memory usage every 30 seconds
  setInterval(() => {
    checkMemoryUsage();
  }, 30000);
  
  // Log performance metrics on page unload
  window.addEventListener('beforeunload', () => {
    const vitals = getCoreWebVitals();
    console.log('📊 Final Performance Metrics:', vitals);
  });
}

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}
