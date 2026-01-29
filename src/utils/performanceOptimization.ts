/**
 * Performance Optimization Utilities for Wassel
 * Comprehensive set of tools to enhance app performance
 */

import { useEffect, useRef, useCallback, useMemo } from 'react';

// ============ IMAGE OPTIMIZATION ============

/**
 * Lazy load images with intersection observer
 */
export class ImageOptimizer {
  private static observer: IntersectionObserver | null = null;

  static initialize() {
    if (typeof window === 'undefined' || this.observer) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            const src = img.dataset.src;
            if (src) {
              img.src = src;
              img.removeAttribute('data-src');
              this.observer?.unobserve(img);
            }
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
        threshold: 0.01,
      }
    );
  }

  static observe(element: HTMLImageElement) {
    if (!this.observer) this.initialize();
    this.observer?.observe(element);
  }

  static unobserve(element: HTMLImageElement) {
    this.observer?.unobserve(element);
  }

  static disconnect() {
    this.observer?.disconnect();
    this.observer = null;
  }
}

/**
 * Generate responsive image srcset
 */
export function generateSrcSet(baseUrl: string, widths: number[]): string {
  return widths
    .map((width) => `${baseUrl}?w=${width} ${width}w`)
    .join(', ');
}

/**
 * Optimize image loading with blur placeholder
 */
export function getOptimizedImageUrl(
  url: string,
  width?: number,
  quality: number = 80
): string {
  const params = new URLSearchParams();
  if (width) params.set('w', width.toString());
  params.set('q', quality.toString());
  params.set('auto', 'format');
  
  return `${url}?${params.toString()}`;
}

// ============ DEBOUNCE & THROTTLE ============

/**
 * Debounce function - delays execution until after wait time
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };
    
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function - limits execution to once per wait time
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;
  
  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), wait);
    }
  };
}

/**
 * React hook for debounced values
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = React.useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// ============ LAZY LOADING ============

/**
 * Lazy load component with retry logic
 */
export function lazyWithRetry<T extends React.ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>,
  retries: number = 3,
  interval: number = 1000
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    for (let i = 0; i < retries; i++) {
      try {
        return await componentImport();
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise((resolve) => setTimeout(resolve, interval));
      }
    }
    throw new Error('Failed to load component');
  });
}

/**
 * Preload component for faster subsequent loads
 */
export function preloadComponent<T extends React.ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>
): void {
  componentImport();
}

// ============ VIRTUAL SCROLLING ============

/**
 * Calculate visible items for virtual scrolling
 */
export function useVirtualScroll<T>(
  items: T[],
  itemHeight: number,
  containerHeight: number,
  overscan: number = 3
) {
  const [scrollTop, setScrollTop] = React.useState(0);

  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    items.length - 1,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  );

  const visibleItems = items.slice(startIndex, endIndex + 1);
  const totalHeight = items.length * itemHeight;
  const offsetY = startIndex * itemHeight;

  return {
    visibleItems,
    startIndex,
    endIndex,
    totalHeight,
    offsetY,
    setScrollTop,
  };
}

// ============ CACHING ============

/**
 * Simple in-memory cache with TTL
 */
export class Cache<T> {
  private cache = new Map<string, { value: T; expiry: number }>();
  private defaultTTL: number;

  constructor(defaultTTL: number = 5 * 60 * 1000) {
    // Default 5 minutes
    this.defaultTTL = defaultTTL;
  }

  set(key: string, value: T, ttl?: number): void {
    const expiry = Date.now() + (ttl || this.defaultTTL);
    this.cache.set(key, { value, expiry });
  }

  get(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;
    
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    
    return item.value;
  }

  has(key: string): boolean {
    return this.get(key) !== null;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  size(): number {
    return this.cache.size;
  }
}

/**
 * React hook for cached API calls
 */
const apiCache = new Cache<any>(5 * 60 * 1000); // 5 minutes cache

export function useCachedAPI<T>(
  key: string,
  fetchFn: () => Promise<T>,
  deps: any[] = []
): { data: T | null; loading: boolean; error: Error | null; refetch: () => void } {
  const [data, setData] = React.useState<T | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    // Check cache first
    const cached = apiCache.get(key);
    if (cached) {
      setData(cached);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchFn();
      apiCache.set(key, result);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, [key, ...deps]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(() => {
    apiCache.delete(key);
    fetchData();
  }, [key, fetchData]);

  return { data, loading, error, refetch };
}

// ============ BUNDLE OPTIMIZATION ============

/**
 * Dynamic import with error boundary
 */
export async function dynamicImport<T>(
  path: string,
  maxRetries: number = 3
): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const module = await import(/* @vite-ignore */ path);
      return module.default || module;
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
  throw new Error(`Failed to import ${path}`);
}

// ============ MEMORY MANAGEMENT ============

/**
 * Cleanup effect hook for proper memory management
 */
export function useCleanup(cleanupFn: () => void) {
  useEffect(() => {
    return cleanupFn;
  }, []);
}

/**
 * Detect memory leaks in development
 */
export function detectMemoryLeaks(componentName: string) {
  if (process.env.NODE_ENV === 'development') {
    const mounted = { current: true };
    
    console.log(`[Memory] ${componentName} mounted`);
    
    return () => {
      if (!mounted.current) {
        console.warn(`[Memory Leak] ${componentName} cleanup called twice!`);
      }
      mounted.current = false;
      console.log(`[Memory] ${componentName} unmounted`);
    };
  }
  return () => {};
}

// ============ NETWORK OPTIMIZATION ============

/**
 * Request deduplication - prevent duplicate API calls
 */
class RequestDeduplicator {
  private pending = new Map<string, Promise<any>>();

  async dedupe<T>(key: string, fetchFn: () => Promise<T>): Promise<T> {
    // If request is already pending, return the existing promise
    if (this.pending.has(key)) {
      return this.pending.get(key) as Promise<T>;
    }

    // Create new request
    const promise = fetchFn().finally(() => {
      this.pending.delete(key);
    });

    this.pending.set(key, promise);
    return promise;
  }

  clear() {
    this.pending.clear();
  }
}

export const requestDeduplicator = new RequestDeduplicator();

/**
 * Prefetch data for next page/route
 */
export function prefetchData(key: string, fetchFn: () => Promise<any>) {
  if (!apiCache.has(key)) {
    fetchFn().then((data) => apiCache.set(key, data));
  }
}

// ============ RENDER OPTIMIZATION ============

/**
 * Prevent unnecessary re-renders with memoization
 */
export function useMemoizedCallback<T extends (...args: any[]) => any>(
  callback: T,
  deps: any[]
): T {
  return useCallback(callback, deps);
}

/**
 * Memoize expensive computations
 */
export function useMemoizedValue<T>(factory: () => T, deps: any[]): T {
  return useMemo(factory, deps);
}

/**
 * Batch state updates to prevent multiple re-renders
 */
export function batchUpdates(callback: () => void) {
  if (typeof React.unstable_batchedUpdates === 'function') {
    React.unstable_batchedUpdates(callback);
  } else {
    callback();
  }
}

// ============ PERFORMANCE MONITORING ============

/**
 * Measure component render time
 */
export function useRenderTime(componentName: string) {
  const renderCount = useRef(0);
  const startTime = useRef(0);

  useEffect(() => {
    renderCount.current++;
    const endTime = performance.now();
    const renderTime = endTime - startTime.current;
    
    if (process.env.NODE_ENV === 'development') {
      console.log(
        `[Performance] ${componentName} render #${renderCount.current}: ${renderTime.toFixed(2)}ms`
      );
    }
  });

  startTime.current = performance.now();
}

/**
 * Track long tasks
 */
export function trackLongTasks() {
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.duration > 50) {
          console.warn(
            `[Performance] Long task detected: ${entry.duration.toFixed(2)}ms`,
            entry
          );
        }
      }
    });

    try {
      observer.observe({ entryTypes: ['longtask'] });
      return () => observer.disconnect();
    } catch (e) {
      // longtask may not be supported
    }
  }
  return () => {};
}

/**
 * Measure Time to Interactive (TTI)
 */
export function measureTTI() {
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          console.log(`[Performance] TTI: ${entry.startTime.toFixed(2)}ms`);
        }
      });
      
      observer.observe({ entryTypes: ['measure'] });
      
      // Mark when app becomes interactive
      window.addEventListener('load', () => {
        performance.mark('app-interactive');
        performance.measure('TTI', 'navigationStart', 'app-interactive');
      });
      
      return () => observer.disconnect();
    } catch (e) {
      console.warn('TTI measurement not supported');
    }
  }
  return () => {};
}

// ============ WEB VITALS ============

/**
 * Track Core Web Vitals
 */
export interface WebVitals {
  LCP?: number; // Largest Contentful Paint
  FID?: number; // First Input Delay
  CLS?: number; // Cumulative Layout Shift
  FCP?: number; // First Contentful Paint
  TTFB?: number; // Time to First Byte
}

export function trackWebVitals(callback: (vitals: WebVitals) => void) {
  const vitals: WebVitals = {};

  if ('PerformanceObserver' in window) {
    // LCP
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as any;
        vitals.LCP = lastEntry.renderTime || lastEntry.loadTime;
        callback(vitals);
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {}

    // FID
    try {
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry: any) => {
          vitals.FID = entry.processingStart - entry.startTime;
          callback(vitals);
        });
      });
      fidObserver.observe({ entryTypes: ['first-input'] });
    } catch (e) {}

    // CLS
    try {
      let clsValue = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
            vitals.CLS = clsValue;
            callback(vitals);
          }
        }
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {}
  }
}

// Global import for React
import * as React from 'react';
