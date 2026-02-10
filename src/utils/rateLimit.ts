/**
 * Rate Limiting Middleware
 * Protects API endpoints from abuse and DDoS attacks
 */

import { Context } from "npm:hono";

interface RateLimitConfig {
  windowMs: number; // Time window in milliseconds
  maxRequests: number; // Max requests per window
  message?: string;
  statusCode?: number;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

// In-memory store (use Redis in production for distributed systems)
const store: RateLimitStore = {};

// Cleanup old entries every 60 seconds
setInterval(() => {
  const now = Date.now();
  Object.keys(store).forEach((key) => {
    if (store[key].resetTime < now) {
      delete store[key];
    }
  });
}, 60000);

/**
 * Rate limiter middleware factory
 */
export function rateLimit(config: RateLimitConfig) {
  const {
    windowMs,
    maxRequests,
    message = 'Too many requests, please try again later.',
    statusCode = 429,
    skipSuccessfulRequests = false,
    skipFailedRequests = false,
  } = config;

  return async (c: Context, next: () => Promise<void>) => {
    // Get client identifier (IP address or user ID)
    const clientId = getClientIdentifier(c);
    
    const now = Date.now();
    const key = `${clientId}:${c.req.path}`;

    // Initialize or get existing rate limit data
    if (!store[key] || store[key].resetTime < now) {
      store[key] = {
        count: 0,
        resetTime: now + windowMs,
      };
    }

    // Increment request count
    store[key].count++;

    // Check if limit exceeded
    if (store[key].count > maxRequests) {
      const retryAfter = Math.ceil((store[key].resetTime - now) / 1000);
      
      return c.json(
        {
          error: message,
          retryAfter,
        },
        statusCode,
        {
          'Retry-After': retryAfter.toString(),
          'X-RateLimit-Limit': maxRequests.toString(),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': new Date(store[key].resetTime).toISOString(),
        }
      );
    }

    // Add rate limit headers
    c.header('X-RateLimit-Limit', maxRequests.toString());
    c.header('X-RateLimit-Remaining', (maxRequests - store[key].count).toString());
    c.header('X-RateLimit-Reset', new Date(store[key].resetTime).toISOString());

    // Execute request
    await next();

    // Handle skip options
    const statusCode = c.res.status;
    if (
      (skipSuccessfulRequests && statusCode >= 200 && statusCode < 400) ||
      (skipFailedRequests && statusCode >= 400)
    ) {
      store[key].count--;
    }
  };
}

/**
 * Get client identifier from request
 */
function getClientIdentifier(c: Context): string {
  // Try to get user ID from auth header
  const authHeader = c.req.header('Authorization');
  if (authHeader?.startsWith('Bearer ')) {
    // Extract user ID from token (simplified - in production, verify JWT)
    try {
      const token = authHeader.split(' ')[1];
      // Return token hash as identifier
      return `user:${hashString(token)}`;
    } catch {
      // Fall through to IP-based limiting
    }
  }

  // Fall back to IP address
  const forwardedFor = c.req.header('x-forwarded-for');
  const ip = forwardedFor?.split(',')[0].trim() || 
             c.req.header('x-real-ip') || 
             'unknown';
  
  return `ip:${ip}`;
}

/**
 * Simple string hash function
 */
function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36);
}

/**
 * Predefined rate limit configurations
 */
export const rateLimitPresets = {
  // Strict - for sensitive endpoints (auth, payment)
  strict: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 5,
    message: 'Too many attempts. Please try again in 15 minutes.',
  },

  // Standard - for general API endpoints
  standard: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
  },

  // Relaxed - for read-only endpoints
  relaxed: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 1000,
  },

  // Per second - for high-frequency endpoints
  perSecond: {
    windowMs: 1000, // 1 second
    maxRequests: 10,
  },

  // Login attempts
  login: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 5,
    message: 'Too many login attempts. Please try again in 1 hour.',
    skipSuccessfulRequests: true,
  },

  // Password reset
  passwordReset: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 3,
    message: 'Too many password reset requests. Please try again in 1 hour.',
  },

  // OTP verification
  otpVerification: {
    windowMs: 5 * 60 * 1000, // 5 minutes
    maxRequests: 3,
    message: 'Too many verification attempts. Please try again in 5 minutes.',
  },

  // Payment processing
  payment: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 10,
    message: 'Too many payment attempts. Please contact support.',
  },

  // File upload
  fileUpload: {
    windowMs: 60 * 60 * 1000, // 1 hour
    maxRequests: 20,
    message: 'Upload limit exceeded. Please try again later.',
  },
};

/**
 * IP-based rate limiter (for public endpoints)
 */
export function rateLimitByIP(maxRequestsPerMinute: number) {
  return rateLimit({
    windowMs: 60 * 1000,
    maxRequests: maxRequestsPerMinute,
  });
}

/**
 * User-based rate limiter (for authenticated endpoints)
 */
export function rateLimitByUser(maxRequestsPerMinute: number) {
  return rateLimit({
    windowMs: 60 * 1000,
    maxRequests: maxRequestsPerMinute,
  });
}

/**
 * Dynamic rate limiter based on endpoint sensitivity
 */
export function dynamicRateLimit(endpoint: string) {
  // Sensitive endpoints
  if (
    endpoint.includes('/auth/') ||
    endpoint.includes('/payment/') ||
    endpoint.includes('/admin/')
  ) {
    return rateLimit(rateLimitPresets.strict);
  }

  // Write operations
  if (
    endpoint.includes('POST') ||
    endpoint.includes('PUT') ||
    endpoint.includes('DELETE')
  ) {
    return rateLimit(rateLimitPresets.standard);
  }

  // Read operations
  return rateLimit(rateLimitPresets.relaxed);
}
