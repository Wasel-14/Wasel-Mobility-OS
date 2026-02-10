/**
 * Referral Tracking Service
 * Manages referral codes, tracking, and rewards
 */

import { projectId, publicAnonKey } from '../utils/supabase/info';

export interface ReferralCode {
  code: string;
  user_id: string;
  created_at: string;
  expires_at?: string;
  max_uses?: number;
  current_uses: number;
  active: boolean;
}

export interface ReferralSignup {
  id: string;
  referral_code: string;
  referrer_id: string;
  referee_id: string;
  signup_date: string;
  first_ride_date?: string;
  referrer_bonus: number;
  referee_bonus: number;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface ReferralStats {
  total_signups: number;
  completed_referrals: number;
  pending_referrals: number;
  total_earnings: number;
  conversion_rate: number;
}

class ReferralService {
  private baseUrl = `https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071`;

  /**
   * Generate unique referral code
   */
  async generateReferralCode(userId: string): Promise<ReferralCode> {
    try {
      const response = await fetch(`${this.baseUrl}/referrals/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ user_id: userId }),
      });

      if (!response.ok) throw new Error('Failed to generate code');

      const data = await response.json();
      return data.code;
    } catch (error) {
      console.error('[Referral] Generate error:', error);
      throw error;
    }
  }

  /**
   * Get user's referral code
   */
  async getReferralCode(userId: string): Promise<ReferralCode | null> {
    try {
      const response = await fetch(`${this.baseUrl}/referrals/code?user_id=${userId}`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data.code;
    } catch (error) {
      console.error('[Referral] Get code error:', error);
      return null;
    }
  }

  /**
   * Apply referral code during signup
   */
  async applyReferralCode(code: string, newUserId: string): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/referrals/apply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          code,
          referee_id: newUserId,
        }),
      });

      return response.ok;
    } catch (error) {
      console.error('[Referral] Apply error:', error);
      return false;
    }
  }

  /**
   * Get referral stats
   */
  async getReferralStats(userId: string): Promise<ReferralStats> {
    try {
      const response = await fetch(`${this.baseUrl}/referrals/stats?user_id=${userId}`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch stats');

      const data = await response.json();
      return data.stats;
    } catch (error) {
      console.error('[Referral] Stats error:', error);
      return {
        total_signups: 0,
        completed_referrals: 0,
        pending_referrals: 0,
        total_earnings: 0,
        conversion_rate: 0,
      };
    }
  }

  /**
   * Get referral history
   */
  async getReferralHistory(userId: string): Promise<ReferralSignup[]> {
    try {
      const response = await fetch(`${this.baseUrl}/referrals/history?user_id=${userId}`, {
        headers: {
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch history');

      const data = await response.json();
      return data.referrals || [];
    } catch (error) {
      console.error('[Referral] History error:', error);
      return [];
    }
  }

  /**
   * Share referral code
   */
  async shareReferralCode(
    code: string,
    method: 'sms' | 'whatsapp' | 'email' | 'copy',
    recipient?: string
  ): Promise<boolean> {
    const shareUrl = `https://wassel.app/signup?ref=${code}`;
    const message = `Join Wassel and get 10 JOD off your first ride! Use my code: ${code}\n${shareUrl}`;

    try {
      switch (method) {
        case 'sms':
          if (recipient) {
            window.location.href = `sms:${recipient}?body=${encodeURIComponent(message)}`;
          }
          break;

        case 'whatsapp':
          const whatsappUrl = recipient
            ? `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`
            : `https://wa.me/?text=${encodeURIComponent(message)}`;
          window.open(whatsappUrl, '_blank');
          break;

        case 'email':
          const emailSubject = 'Join Wassel and get 10 JOD off!';
          window.location.href = `mailto:${recipient || ''}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(message)}`;
          break;

        case 'copy':
          await navigator.clipboard.writeText(shareUrl);
          break;
      }

      return true;
    } catch (error) {
      console.error('[Referral] Share error:', error);
      return false;
    }
  }
}

export const referralService = new ReferralService();
