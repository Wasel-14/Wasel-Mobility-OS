/**
 * Feature Flags System for Wassel Launch
 * Controls rollout phases and A/B testing
 */

export type FeatureFlag = 
  | 'ENABLE_PUBLIC_SIGNUP'
  | 'ENABLE_REFERRALS'
  | 'ENABLE_PAYMENT'
  | 'ENABLE_VOICE_ASSISTANT'
  | 'ENABLE_AR_NAVIGATION'
  | 'ENABLE_SOCIAL_FEATURES'
  | 'ENABLE_LOYALTY_PROGRAM'
  | 'ENABLE_STUDENT_DISCOUNT'
  | 'ENABLE_DRIVER_GUARANTEE'
  | 'ENABLE_SCHEDULED_TRIPS'
  | 'MAX_DAILY_SIGNUPS'
  | 'ENABLE_CAMPUS_MODE';

export type LaunchPhase = 'week0' | 'week1' | 'week2' | 'week3' | 'week4' | 'production';

interface FeatureFlagConfig {
  enabled: boolean;
  value?: any;
  description: string;
  rolloutDate?: string;
}

type FeatureFlagMap = {
  [K in FeatureFlag]: FeatureFlagConfig;
};

// Week 0-1: Soft Launch (Invite-only, 50 drivers, 100 riders)
const WEEK0_FLAGS: FeatureFlagMap = {
  ENABLE_PUBLIC_SIGNUP: { 
    enabled: false, 
    description: 'Invite-only access during soft launch' 
  },
  ENABLE_REFERRALS: { 
    enabled: false, 
    description: 'Referral system disabled for controlled start' 
  },
  ENABLE_PAYMENT: { 
    enabled: true, 
    value: 'test_mode',
    description: 'Stripe test mode only' 
  },
  ENABLE_VOICE_ASSISTANT: { 
    enabled: true, 
    description: 'Voice booking available for early users' 
  },
  ENABLE_AR_NAVIGATION: { 
    enabled: true, 
    description: 'AR navigation for finding drivers' 
  },
  ENABLE_SOCIAL_FEATURES: { 
    enabled: false, 
    description: 'Social features disabled until Week 2' 
  },
  ENABLE_LOYALTY_PROGRAM: { 
    enabled: false, 
    description: 'Launch in Week 3' 
  },
  ENABLE_STUDENT_DISCOUNT: { 
    enabled: false, 
    description: 'Campus activation in Week 2' 
  },
  ENABLE_DRIVER_GUARANTEE: { 
    enabled: true, 
    value: { amount: 2000, trips_required: 100 },
    description: 'Founding driver guarantee: 2,000 JOD for 100 trips' 
  },
  ENABLE_SCHEDULED_TRIPS: { 
    enabled: true, 
    description: 'Users can schedule future trips' 
  },
  MAX_DAILY_SIGNUPS: { 
    enabled: true, 
    value: 50,
    description: 'Limit signups during soft launch' 
  },
  ENABLE_CAMPUS_MODE: { 
    enabled: false, 
    description: 'University-specific features' 
  },
};

// Week 2: Limited Public Launch
const WEEK2_FLAGS: FeatureFlagMap = {
  ...WEEK0_FLAGS,
  ENABLE_PUBLIC_SIGNUP: { 
    enabled: true, 
    description: 'Public signups enabled' 
  },
  ENABLE_REFERRALS: { 
    enabled: true, 
    value: { referrer_credit: 3, referee_credit: 5 },
    description: 'Viral growth activated: 3 JOD referrer, 5 JOD referee' 
  },
  ENABLE_STUDENT_DISCOUNT: { 
    enabled: true, 
    value: 0.20,
    description: '20% student discount with .edu email' 
  },
  ENABLE_CAMPUS_MODE: { 
    enabled: true, 
    description: 'University of Jordan targeting' 
  },
  MAX_DAILY_SIGNUPS: { 
    enabled: true, 
    value: 200,
    description: 'Increased daily signup limit' 
  },
};

// Week 3-4: Scale Phase
const WEEK3_FLAGS: FeatureFlagMap = {
  ...WEEK2_FLAGS,
  ENABLE_SOCIAL_FEATURES: { 
    enabled: true, 
    description: 'Ride splitting and social features' 
  },
  ENABLE_LOYALTY_PROGRAM: { 
    enabled: true, 
    value: { 
      bronze: { trips: 5, discount: 0.05 },
      silver: { trips: 10, discount: 0.10 },
      gold: { trips: 20, discount: 0.15 }
    },
    description: 'Tiered loyalty rewards' 
  },
  MAX_DAILY_SIGNUPS: { 
    enabled: false,
    description: 'No signup limits' 
  },
};

// Production: Full Features
const PRODUCTION_FLAGS: FeatureFlagMap = {
  ...WEEK3_FLAGS,
  ENABLE_PAYMENT: { 
    enabled: true, 
    value: 'live_mode',
    description: 'Stripe live mode' 
  },
  ENABLE_DRIVER_GUARANTEE: { 
    enabled: false, 
    description: 'Founding program ended' 
  },
};

// Phase configurations
const PHASE_CONFIGS: Record<LaunchPhase, FeatureFlagMap> = {
  week0: WEEK0_FLAGS,
  week1: WEEK0_FLAGS, // Same as week 0
  week2: WEEK2_FLAGS,
  week3: WEEK3_FLAGS,
  week4: WEEK3_FLAGS, // Same as week 3
  production: PRODUCTION_FLAGS,
};

/**
 * Get current launch phase from environment or date
 */
export function getCurrentPhase(): LaunchPhase {
  // Check environment variable first
  const envPhase = import.meta.env.VITE_LAUNCH_PHASE as LaunchPhase;
  if (envPhase && PHASE_CONFIGS[envPhase]) {
    return envPhase;
  }

  // Auto-detect based on launch date
  const LAUNCH_DATE = new Date('2026-02-17'); // Day 0
  const now = new Date();
  const daysSinceLaunch = Math.floor((now.getTime() - LAUNCH_DATE.getTime()) / (1000 * 60 * 60 * 24));

  if (daysSinceLaunch < 0) return 'week0'; // Pre-launch
  if (daysSinceLaunch < 7) return 'week1';
  if (daysSinceLaunch < 14) return 'week2';
  if (daysSinceLaunch < 21) return 'week3';
  if (daysSinceLaunch < 30) return 'week4';
  return 'production';
}

/**
 * Check if a feature flag is enabled
 */
export function isFeatureEnabled(flag: FeatureFlag): boolean {
  const phase = getCurrentPhase();
  const config = PHASE_CONFIGS[phase][flag];
  return config?.enabled ?? false;
}

/**
 * Get feature flag value
 */
export function getFeatureValue<T = any>(flag: FeatureFlag): T | undefined {
  const phase = getCurrentPhase();
  const config = PHASE_CONFIGS[phase][flag];
  return config?.value as T;
}

/**
 * Get all feature flags for current phase
 */
export function getAllFeatureFlags(): FeatureFlagMap {
  const phase = getCurrentPhase();
  return PHASE_CONFIGS[phase];
}

/**
 * Admin override: Set custom phase (stored in localStorage)
 */
export function setAdminPhaseOverride(phase: LaunchPhase | null) {
  if (phase === null) {
    localStorage.removeItem('admin_phase_override');
  } else {
    localStorage.setItem('admin_phase_override', phase);
  }
}

/**
 * Get admin phase override
 */
export function getAdminPhaseOverride(): LaunchPhase | null {
  const override = localStorage.getItem('admin_phase_override');
  return override as LaunchPhase | null;
}

/**
 * React hook for feature flags
 */
export function useFeatureFlag(flag: FeatureFlag) {
  const enabled = isFeatureEnabled(flag);
  const value = getFeatureValue(flag);
  const phase = getCurrentPhase();
  
  return { enabled, value, phase };
}

/**
 * Check if user can sign up (respects daily limit)
 */
export async function canUserSignUp(): Promise<{ allowed: boolean; reason?: string }> {
  if (!isFeatureEnabled('ENABLE_PUBLIC_SIGNUP')) {
    return { allowed: false, reason: 'Public signups not yet enabled. Join our waitlist!' };
  }

  const maxDaily = getFeatureValue<number>('MAX_DAILY_SIGNUPS');
  if (!maxDaily) {
    return { allowed: true }; // No limit
  }

  // Check today's signup count from backend
  try {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/make-server-0b1f4071/signups/today-count`, {
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
      }
    });
    
    const { count } = await response.json();
    
    if (count >= maxDaily) {
      return { 
        allowed: false, 
        reason: `We've hit our signup limit for today (${maxDaily} users). Try again tomorrow!` 
      };
    }
    
    return { allowed: true };
  } catch (error) {
    console.error('Error checking signup limit:', error);
    return { allowed: true }; // Fail open
  }
}

/**
 * Get feature flag description for admin UI
 */
export function getFeatureFlagInfo(flag: FeatureFlag): FeatureFlagConfig {
  const phase = getCurrentPhase();
  return PHASE_CONFIGS[phase][flag];
}

/**
 * Get launch progress (0-100%)
 */
export function getLaunchProgress(): number {
  const phase = getCurrentPhase();
  const progressMap: Record<LaunchPhase, number> = {
    week0: 0,
    week1: 20,
    week2: 40,
    week3: 60,
    week4: 80,
    production: 100,
  };
  return progressMap[phase];
}

/**
 * Get days remaining in current phase
 */
export function getDaysRemainingInPhase(): number {
  const LAUNCH_DATE = new Date('2026-02-17');
  const now = new Date();
  const daysSinceLaunch = Math.floor((now.getTime() - LAUNCH_DATE.getTime()) / (1000 * 60 * 60 * 24));
  
  if (daysSinceLaunch < 0) return Math.abs(daysSinceLaunch);
  if (daysSinceLaunch < 7) return 7 - daysSinceLaunch;
  if (daysSinceLaunch < 14) return 14 - daysSinceLaunch;
  if (daysSinceLaunch < 21) return 21 - daysSinceLaunch;
  if (daysSinceLaunch < 30) return 30 - daysSinceLaunch;
  return 0;
}
