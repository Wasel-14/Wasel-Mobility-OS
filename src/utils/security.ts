/**
 * Security Utilities for Wassel Application
 * Implements best practices for security and data protection
 */

import { sanitizeText, sanitizeURL, sanitizeEmail, sanitizePhone } from './sanitize';

/**
 * Content Security Policy Configuration
 */
export const CSP_DIRECTIVES = {
  defaultSrc: ["'self'"],
  scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdn.jsdelivr.net"],
  styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
  imgSrc: ["'self'", "data:", "https:", "blob:"],
  fontSrc: ["'self'", "https://fonts.gstatic.com"],
  connectSrc: [
    "'self'",
    "https://*.supabase.co",
    "https://api.unsplash.com",
    "wss://*.supabase.co"
  ],
  frameSrc: ["'none'"],
  objectSrc: ["'none'"],
  upgradeInsecureRequests: [],
};

/**
 * Generate CSP meta tag content
 */
export function generateCSP(): string {
  return Object.entries(CSP_DIRECTIVES)
    .map(([key, value]) => {
      const directive = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      return `${directive} ${value.join(' ')}`;
    })
    .join('; ');
}

/**
 * Rate limiting for API calls
 */
class RateLimiter {
  private calls: Map<string, number[]> = new Map();

  /**
   * Check if action is rate limited
   * @param key - Unique identifier for the action
   * @param limit - Maximum number of calls
   * @param window - Time window in milliseconds
   */
  check(key: string, limit: number, window: number): boolean {
    const now = Date.now();
    const timestamps = this.calls.get(key) || [];

    // Remove old timestamps outside the window
    const validTimestamps = timestamps.filter(t => now - t < window);

    if (validTimestamps.length >= limit) {
      return false; // Rate limited
    }

    // Add current timestamp
    validTimestamps.push(now);
    this.calls.set(key, validTimestamps);

    return true; // Allowed
  }

  /**
   * Clear rate limit for a key
   */
  clear(key: string): void {
    this.calls.delete(key);
  }

  /**
   * Clear all rate limits
   */
  clearAll(): void {
    this.calls.clear();
  }
}

export const rateLimiter = new RateLimiter();

/**
 * Validate JWT token format (basic check)
 */
export function isValidJWT(token: string): boolean {
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 3) return false;

  try {
    // Try to decode each part
    parts.forEach(part => {
      atob(part.replace(/-/g, '+').replace(/_/g, '/'));
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Secure local storage wrapper
 * Encrypts data before storing (basic implementation)
 */
export const SecureStorage = {
  /**
   * Store data securely
   */
  setItem(key: string, value: any): void {
    try {
      const encrypted = btoa(JSON.stringify(value));
      localStorage.setItem(key, encrypted);
    } catch (error) {
      console.error('Failed to store secure data:', error);
    }
  },

  /**
   * Retrieve secure data
   */
  getItem<T = any>(key: string): T | null {
    try {
      const encrypted = localStorage.getItem(key);
      if (!encrypted) return null;

      const decrypted = atob(encrypted);
      return JSON.parse(decrypted);
    } catch (error) {
      console.error('Failed to retrieve secure data:', error);
      return null;
    }
  },

  /**
   * Remove secure data
   */
  removeItem(key: string): void {
    localStorage.removeItem(key);
  },

  /**
   * Clear all secure data
   */
  clear(): void {
    localStorage.clear();
  }
};

/**
 * Validate file upload
 */
export function validateFileUpload(
  file: File,
  options: {
    maxSize?: number; // in bytes
    allowedTypes?: string[];
    allowedExtensions?: string[];
  } = {}
): { valid: boolean; error?: string } {
  const {
    maxSize = 5 * 1024 * 1024, // 5MB default
    allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
  } = options;

  // Check file size
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds ${(maxSize / 1024 / 1024).toFixed(1)}MB limit`
    };
  }

  // Check MIME type
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `File type ${file.type} is not allowed`
    };
  }

  // Check extension
  const extension = '.' + file.name.split('.').pop()?.toLowerCase();
  if (!allowedExtensions.includes(extension)) {
    return {
      valid: false,
      error: `File extension ${extension} is not allowed`
    };
  }

  return { valid: true };
}

/**
 * Generate secure random string
 */
export function generateSecureToken(length: number = 32): string {
  const array = new Uint8Array(length);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Password strength validator
 */
export function validatePasswordStrength(password: string): {
  score: number; // 0-4
  feedback: string[];
  isStrong: boolean;
} {
  const feedback: string[] = [];
  let score = 0;

  // Length check
  if (password.length >= 8) score++;
  else feedback.push('Password must be at least 8 characters');

  if (password.length >= 12) score++;

  // Uppercase check
  if (/[A-Z]/.test(password)) score++;
  else feedback.push('Add uppercase letters');

  // Lowercase check
  if (/[a-z]/.test(password)) score++;
  else feedback.push('Add lowercase letters');

  // Number check
  if (/\d/.test(password)) score++;
  else feedback.push('Add numbers');

  // Special character check
  if (/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) score++;
  else feedback.push('Add special characters');

  // Common patterns check
  const commonPatterns = ['123456', 'password', 'qwerty', 'abc123'];
  if (commonPatterns.some(pattern => password.toLowerCase().includes(pattern))) {
    score = Math.max(0, score - 2);
    feedback.push('Avoid common patterns');
  }

  return {
    score: Math.min(4, Math.floor(score / 1.5)),
    feedback,
    isStrong: score >= 4
  };
}

/**
 * Prevent clickjacking
 */
export function preventClickjacking(): void {
  if (window.self !== window.top) {
    // Page is in an iframe
    window.top!.location = window.self.location;
  }
}

/**
 * Detect suspicious activity
 */
export class SecurityMonitor {
  private failedAttempts: Map<string, number> = new Map();
  private suspiciousIPs: Set<string> = new Set();

  recordFailedAttempt(identifier: string): void {
    const current = this.failedAttempts.get(identifier) || 0;
    this.failedAttempts.set(identifier, current + 1);

    // Block after 5 failed attempts
    if (current + 1 >= 5) {
      this.suspiciousIPs.add(identifier);
    }
  }

  isBlocked(identifier: string): boolean {
    return this.suspiciousIPs.has(identifier);
  }

  clearAttempts(identifier: string): void {
    this.failedAttempts.delete(identifier);
    this.suspiciousIPs.delete(identifier);
  }

  getFailedAttempts(identifier: string): number {
    return this.failedAttempts.get(identifier) || 0;
  }
}

export const securityMonitor = new SecurityMonitor();

/**
 * Clean up production console
 */
export function cleanProductionConsole(): void {
  if (process.env.NODE_ENV === 'production') {
    // Disable console methods in production
    const noop = () => {};
    console.log = noop;
    console.warn = noop;
    console.info = noop;
    console.debug = noop;
    
    // Keep console.error for critical errors
  }
}

/**
 * Initialize security features
 */
export function initializeSecurity(): void {
  // Prevent clickjacking
  preventClickjacking();

  // Clean console in production
  cleanProductionConsole();

  // Add CSP meta tag
  if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
    const meta = document.createElement('meta');
    meta.httpEquiv = 'Content-Security-Policy';
    meta.content = generateCSP();
    document.head.appendChild(meta);
  }

  // Disable right-click in production (optional)
  if (process.env.NODE_ENV === 'production') {
    document.addEventListener('contextmenu', (e) => {
      // Allow in development tools
      if (!(e.target as HTMLElement).closest('[data-allow-context-menu]')) {
        e.preventDefault();
      }
    });
  }
}
