import { useMemo, useCallback } from 'react';

export function useOptimizedCallbacks<T extends Record<string, (...args: any[]) => any>>(
  callbacks: T,
  dependencies: any[] = []
): T {
  return useMemo(() => {
    const optimized = {} as T;
    
    Object.keys(callbacks).forEach((key) => {
      optimized[key as keyof T] = useCallback(callbacks[key], dependencies) as T[keyof T];
    });
    
    return optimized;
  }, [callbacks, ...dependencies]);
}

export function useMemoizedValue<T>(factory: () => T, dependencies: any[]): T {
  return useMemo(factory, dependencies);
}

export function useStableCallback<T extends (...args: any[]) => any>(
  callback: T,
  dependencies: any[] = []
): T {
  return useCallback(callback, dependencies);
}
