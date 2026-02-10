/**
 * Sentry Error Tracking Configuration
 * Production-grade error monitoring and performance tracking
 */

import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

// Initialize Sentry only in production
const isProduction = import.meta.env.PROD;
const sentryDSN = import.meta.env.VITE_SENTRY_DSN;

export function initializeSentry() {
  if (!isProduction || !sentryDSN) {
    console.log('Sentry disabled in development mode');
    return;
  }

  Sentry.init({
    dsn: sentryDSN,
    
    // Environment
    environment: import.meta.env.MODE || 'production',
    release: `wassel-app@${import.meta.env.VITE_APP_VERSION || '1.0.0'}`,
    
    // Performance Monitoring
    integrations: [
      new BrowserTracing({
        // Trace all routes
        routingInstrumentation: Sentry.reactRouterV6Instrumentation(
          // @ts-ignore - React Router integration
          window.history as any
        ),
      }),
      new Sentry.Replay({
        // Session replay for debugging
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],

    // Performance traces sample rate (1.0 = 100%)
    tracesSampleRate: isProduction ? 0.1 : 1.0,

    // Session replay sample rate
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,

    // Before send callback - filter sensitive data
    beforeSend(event, hint) {
      // Remove sensitive data
      if (event.request?.headers) {
        delete event.request.headers.Authorization;
        delete event.request.headers['stripe-signature'];
      }

      // Remove PII from breadcrumbs
      if (event.breadcrumbs) {
        event.breadcrumbs = event.breadcrumbs.map(breadcrumb => {
          if (breadcrumb.data) {
            delete breadcrumb.data.password;
            delete breadcrumb.data.token;
            delete breadcrumb.data.accessToken;
          }
          return breadcrumb;
        });
      }

      return event;
    },

    // Ignore specific errors
    ignoreErrors: [
      // Browser extensions
      'top.GLOBALS',
      'originalCreateNotification',
      'canvas.contentDocument',
      'MyApp_RemoveAllHighlights',
      'atomicFindClose',
      
      // Network errors
      'Network request failed',
      'NetworkError',
      'Failed to fetch',
      
      // User cancelled actions
      'AbortError',
      'The operation was aborted',
      
      // React specific
      'ResizeObserver loop limit exceeded',
    ],

    // Deny URLs - don't track errors from these
    denyUrls: [
      // Browser extensions
      /extensions\//i,
      /^chrome:\/\//i,
      /^moz-extension:\/\//i,
    ],
  });

  // Set user context
  const setUserContext = (user: { id: string; email?: string; name?: string }) => {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.name,
    });
  };

  // Clear user context on logout
  const clearUserContext = () => {
    Sentry.setUser(null);
  };

  console.log('Sentry initialized successfully');

  return {
    setUserContext,
    clearUserContext,
  };
}

// Custom error boundary
export function logError(
  error: Error,
  context?: Record<string, any>,
  level: 'fatal' | 'error' | 'warning' | 'log' | 'info' | 'debug' = 'error'
) {
  if (isProduction) {
    Sentry.captureException(error, {
      level,
      contexts: context ? { custom: context } : undefined,
    });
  } else {
    console.error('Error:', error, context);
  }
}

// Custom event tracking
export function logEvent(
  message: string,
  data?: Record<string, any>,
  level: 'fatal' | 'error' | 'warning' | 'log' | 'info' | 'debug' = 'info'
) {
  if (isProduction) {
    Sentry.captureMessage(message, {
      level,
      contexts: data ? { custom: data } : undefined,
    });
  } else {
    console.log('Event:', message, data);
  }
}

// Performance monitoring helper
export function trackPerformance(
  operation: string,
  callback: () => void | Promise<void>
) {
  if (!isProduction) {
    callback();
    return;
  }

  const transaction = Sentry.startTransaction({
    name: operation,
    op: 'custom',
  });

  try {
    const result = callback();
    
    if (result instanceof Promise) {
      return result.finally(() => transaction.finish());
    }
    
    transaction.finish();
  } catch (error) {
    transaction.setStatus('internal_error');
    transaction.finish();
    throw error;
  }
}

// Network request tracking
export function trackAPICall(
  method: string,
  url: string,
  duration: number,
  status: number,
  error?: Error
) {
  if (!isProduction) return;

  const breadcrumb: Sentry.Breadcrumb = {
    type: 'http',
    category: 'api',
    data: {
      method,
      url,
      status_code: status,
      duration,
    },
    level: error ? 'error' : 'info',
  };

  Sentry.addBreadcrumb(breadcrumb);

  if (error) {
    logError(error, {
      api_endpoint: url,
      http_method: method,
      http_status: status,
    });
  }
}

// Feature flag tracking
export function trackFeatureFlag(flag: string, enabled: boolean) {
  if (!isProduction) return;

  Sentry.addBreadcrumb({
    type: 'default',
    category: 'feature-flag',
    data: {
      flag,
      enabled,
    },
    level: 'info',
  });
}

export default {
  initializeSentry,
  logError,
  logEvent,
  trackPerformance,
  trackAPICall,
  trackFeatureFlag,
};
