/**
 * Stripe Payment Integration
 * 
 * Production-ready Stripe.js integration for Wassel payments
 */

import { loadStripe, Stripe, StripeElements, StripeCardElement } from '@stripe/stripe-js';

const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;

let stripeInstance: Stripe | null = null;

/**
 * Initialize Stripe
 */
export async function initStripe(): Promise<Stripe> {
  if (stripeInstance) {
    return stripeInstance;
  }

  if (!STRIPE_PUBLISHABLE_KEY) {
    throw new Error('Stripe publishable key not found. Please set VITE_STRIPE_PUBLISHABLE_KEY');
  }

  const stripe = await loadStripe(STRIPE_PUBLISHABLE_KEY);
  
  if (!stripe) {
    throw new Error('Failed to initialize Stripe');
  }

  stripeInstance = stripe;
  return stripe;
}

// ============ INTERFACES ============

export interface PaymentIntentData {
  amount: number; // in smallest currency unit (fils for AED)
  currency: string; // 'aed', 'usd', 'sar', etc.
  description?: string;
  metadata?: Record<string, string>;
  receiptEmail?: string;
}

export interface PaymentMethodData {
  cardholderName: string;
  billingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
}

export interface PaymentResult {
  success: boolean;
  paymentIntentId?: string;
  error?: string;
}

export interface SetupIntentResult {
  success: boolean;
  paymentMethodId?: string;
  error?: string;
}

// ============ PAYMENT INTENT CREATION ============

/**
 * Create a payment intent on the backend
 * This should call your Supabase function
 */
export async function createPaymentIntent(
  data: PaymentIntentData,
  accessToken: string
): Promise<{ clientSecret: string; paymentIntentId: string }> {
  try {
    const response = await fetch(
      `https://djccmatubyudeosrngm.supabase.co/functions/v1/make-server-0b1f4071/stripe/create-payment-intent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create payment intent');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
}

// ============ CARD PAYMENT ============

/**
 * Confirm card payment using Stripe Elements
 */
export async function confirmCardPayment(
  clientSecret: string,
  cardElement: StripeCardElement,
  paymentMethodData?: PaymentMethodData
): Promise<PaymentResult> {
  try {
    const stripe = await initStripe();

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: paymentMethodData ? {
          name: paymentMethodData.cardholderName,
          address: paymentMethodData.billingAddress,
        } : undefined,
      },
    });

    if (result.error) {
      return {
        success: false,
        error: result.error.message,
      };
    }

    if (result.paymentIntent?.status === 'succeeded') {
      return {
        success: true,
        paymentIntentId: result.paymentIntent.id,
      };
    }

    return {
      success: false,
      error: 'Payment failed',
    };
  } catch (error) {
    console.error('Error confirming card payment:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment failed',
    };
  }
}

// ============ SETUP INTENT (SAVE CARD) ============

/**
 * Create setup intent for saving a card
 */
export async function createSetupIntent(
  accessToken: string
): Promise<{ clientSecret: string }> {
  try {
    const response = await fetch(
      `https://djccmatubyudeosrngm.supabase.co/functions/v1/make-server-0b1f4071/stripe/create-setup-intent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create setup intent');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating setup intent:', error);
    throw error;
  }
}

/**
 * Confirm setup intent to save card
 */
export async function confirmSetupIntent(
  clientSecret: string,
  cardElement: StripeCardElement,
  paymentMethodData?: PaymentMethodData
): Promise<SetupIntentResult> {
  try {
    const stripe = await initStripe();

    const result = await stripe.confirmCardSetup(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: paymentMethodData ? {
          name: paymentMethodData.cardholderName,
          address: paymentMethodData.billingAddress,
        } : undefined,
      },
    });

    if (result.error) {
      return {
        success: false,
        error: result.error.message,
      };
    }

    if (result.setupIntent?.status === 'succeeded') {
      return {
        success: true,
        paymentMethodId: result.setupIntent.payment_method as string,
      };
    }

    return {
      success: false,
      error: 'Setup failed',
    };
  } catch (error) {
    console.error('Error confirming setup intent:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Setup failed',
    };
  }
}

// ============ SAVED CARD PAYMENT ============

/**
 * Pay with a saved payment method
 */
export async function payWithSavedCard(
  paymentIntentClientSecret: string,
  paymentMethodId: string
): Promise<PaymentResult> {
  try {
    const stripe = await initStripe();

    const result = await stripe.confirmCardPayment(paymentIntentClientSecret, {
      payment_method: paymentMethodId,
    });

    if (result.error) {
      return {
        success: false,
        error: result.error.message,
      };
    }

    if (result.paymentIntent?.status === 'succeeded') {
      return {
        success: true,
        paymentIntentId: result.paymentIntent.id,
      };
    }

    return {
      success: false,
      error: 'Payment failed',
    };
  } catch (error) {
    console.error('Error paying with saved card:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Payment failed',
    };
  }
}

// ============ PAYMENT METHOD MANAGEMENT ============

/**
 * Get saved payment methods for user (call backend)
 */
export async function getSavedPaymentMethods(
  accessToken: string
): Promise<Array<{
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
}>> {
  try {
    const response = await fetch(
      `https://djccmatubyudeosrngm.supabase.co/functions/v1/make-server-0b1f4071/stripe/payment-methods`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch payment methods');
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching payment methods:', error);
    return [];
  }
}

/**
 * Remove a payment method
 */
export async function removePaymentMethod(
  paymentMethodId: string,
  accessToken: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `https://djccmatubyudeosrngm.supabase.co/functions/v1/make-server-0b1f4071/stripe/payment-methods/${paymentMethodId}`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      }
    );

    return response.ok;
  } catch (error) {
    console.error('Error removing payment method:', error);
    return false;
  }
}

// ============ STRIPE ELEMENTS ============

/**
 * Create Stripe Elements instance
 */
export async function createStripeElements(): Promise<StripeElements> {
  const stripe = await initStripe();
  
  return stripe.elements({
    appearance: {
      theme: 'stripe',
      variables: {
        colorPrimary: '#006666',
        colorBackground: '#ffffff',
        colorText: '#1f2937',
        colorDanger: '#dc2626',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        borderRadius: '8px',
      },
    },
  });
}

// ============ UTILITY FUNCTIONS ============

/**
 * Format amount for display (convert from smallest unit)
 */
export function formatAmount(amount: number, currency: string): string {
  const divisor = getCurrencyDivisor(currency);
  const value = amount / divisor;
  
  return new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(value);
}

/**
 * Convert amount to smallest currency unit
 */
export function toSmallestUnit(amount: number, currency: string): number {
  const divisor = getCurrencyDivisor(currency);
  return Math.round(amount * divisor);
}

/**
 * Get currency divisor (100 for most, 1000 for some)
 */
function getCurrencyDivisor(currency: string): number {
  const zeroCurrencies = ['jpy', 'krw']; // No decimal places
  const threeCurrencies = ['bhd', 'kwd', 'omr']; // 3 decimal places
  
  currency = currency.toLowerCase();
  
  if (zeroCurrencies.includes(currency)) return 1;
  if (threeCurrencies.includes(currency)) return 1000;
  return 100;
}

/**
 * Validate card number using Luhn algorithm
 */
export function validateCardNumber(cardNumber: string): boolean {
  const cleaned = cardNumber.replace(/\s+/g, '');
  
  if (!/^\d+$/.test(cleaned) || cleaned.length < 13 || cleaned.length > 19) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Get card brand from number
 */
export function getCardBrand(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s+/g, '');
  
  if (/^4/.test(cleaned)) return 'Visa';
  if (/^5[1-5]/.test(cleaned)) return 'Mastercard';
  if (/^3[47]/.test(cleaned)) return 'American Express';
  if (/^6(?:011|5)/.test(cleaned)) return 'Discover';
  if (/^35/.test(cleaned)) return 'JCB';
  if (/^62/.test(cleaned)) return 'UnionPay';
  
  return 'Unknown';
}

/**
 * Check if Stripe is available
 */
export function isStripeAvailable(): boolean {
  return !!STRIPE_PUBLISHABLE_KEY;
}
