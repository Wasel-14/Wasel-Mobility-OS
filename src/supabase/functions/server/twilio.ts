/**
 * Twilio Integration Module
 * 
 * Provides SMS and Voice functionality for Wassel:
 * - Phone verification (OTP)
 * - SMS notifications
 * - Voice calls between users
 * - Trip alerts
 */

import Twilio from "npm:twilio@4";

// Get Twilio credentials from environment
const TWILIO_ACCOUNT_SID = Deno.env.get('TWILIO_ACCOUNT_SID');
const TWILIO_AUTH_TOKEN = Deno.env.get('TWILIO_AUTH_TOKEN');
const TWILIO_PHONE_NUMBER = Deno.env.get('TWILIO_PHONE_NUMBER');

// Initialize Twilio client
export const twilioClient = TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN
  ? Twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
  : null;

// Check if Twilio is configured
export function isTwilioConfigured(): boolean {
  return !!twilioClient;
}

// ============ SMS FUNCTIONS ============

export interface SendSMSOptions {
  to: string;
  message: string;
  statusCallback?: string;
}

/**
 * Send SMS message
 */
export async function sendSMS(options: SendSMSOptions): Promise<{ success: boolean; messageId?: string; error?: string }> {
  if (!twilioClient) {
    console.error('Twilio not configured');
    return { success: false, error: 'SMS service not configured' };
  }

  try {
    const message = await twilioClient.messages.create({
      body: options.message,
      from: TWILIO_PHONE_NUMBER,
      to: options.to,
      statusCallback: options.statusCallback,
    });

    console.log('SMS sent successfully:', message.sid);
    return { success: true, messageId: message.sid };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to send SMS' 
    };
  }
}

/**
 * Send OTP verification code
 */
export async function sendVerificationOTP(phoneNumber: string, code: string): Promise<{ success: boolean; error?: string }> {
  const message = `Your Wassel verification code is: ${code}. Valid for 10 minutes. Do not share this code.`;
  
  const result = await sendSMS({
    to: phoneNumber,
    message,
  });

  return result;
}

/**
 * Send trip confirmation SMS
 */
export async function sendTripConfirmationSMS(phoneNumber: string, tripDetails: {
  from: string;
  to: string;
  date: string;
  time: string;
  driverName: string;
}): Promise<{ success: boolean; error?: string }> {
  const message = `Wassel Trip Confirmed! 
Driver: ${tripDetails.driverName}
From: ${tripDetails.from}
To: ${tripDetails.to}
Date: ${tripDetails.date} at ${tripDetails.time}

Have a safe trip! 🚗`;

  return await sendSMS({ to: phoneNumber, message });
}

/**
 * Send booking request SMS to driver
 */
export async function sendBookingRequestSMS(phoneNumber: string, details: {
  passengerName: string;
  seats: number;
  from: string;
  to: string;
}): Promise<{ success: boolean; error?: string }> {
  const message = `New Booking Request! 
Passenger: ${details.passengerName}
Seats: ${details.seats}
Route: ${details.from} → ${details.to}

Check your Wassel app to accept or decline.`;

  return await sendSMS({ to: phoneNumber, message });
}

/**
 * Send trip starting soon reminder
 */
export async function sendTripReminderSMS(phoneNumber: string, details: {
  from: string;
  to: string;
  time: string;
}): Promise<{ success: boolean; error?: string }> {
  const message = `Wassel Reminder: Your trip from ${details.from} to ${details.to} starts in 1 hour (${details.time}). Be ready! 🚗`;

  return await sendSMS({ to: phoneNumber, message });
}

/**
 * Send emergency alert SMS
 */
export async function sendEmergencyAlertSMS(phoneNumber: string, details: {
  userName: string;
  location: string;
  tripId: string;
}): Promise<{ success: boolean; error?: string }> {
  const message = `⚠️ EMERGENCY ALERT from Wassel
User: ${details.userName}
Location: ${details.location}
Trip ID: ${details.tripId}

This is an automated emergency notification.`;

  return await sendSMS({ to: phoneNumber, message });
}

// ============ VOICE CALL FUNCTIONS ============

export interface InitiateCallOptions {
  from: string;
  to: string;
  statusCallback?: string;
}

/**
 * Initiate voice call between two users (masked numbers)
 */
export async function initiateCall(options: InitiateCallOptions): Promise<{ success: boolean; callId?: string; error?: string }> {
  if (!twilioClient) {
    console.error('Twilio not configured');
    return { success: false, error: 'Voice service not configured' };
  }

  try {
    // Create a call using TwiML to connect caller to recipient
    // This masks both numbers for privacy
    const call = await twilioClient.calls.create({
      twiml: `<Response><Dial>${options.to}</Dial></Response>`,
      from: TWILIO_PHONE_NUMBER,
      to: options.from,
      statusCallback: options.statusCallback,
      statusCallbackEvent: ['initiated', 'ringing', 'answered', 'completed'],
    });

    console.log('Call initiated successfully:', call.sid);
    return { success: true, callId: call.sid };
  } catch (error) {
    console.error('Error initiating call:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to initiate call' 
    };
  }
}

/**
 * Create a conference call (for 3+ participants)
 */
export async function createConferenceCall(participants: string[], friendlyName: string): Promise<{ success: boolean; conferenceId?: string; error?: string }> {
  if (!twilioClient) {
    return { success: false, error: 'Voice service not configured' };
  }

  try {
    // Create conference room
    const conference = await twilioClient.conferences.create({
      friendlyName,
      statusCallback: undefined,
    });

    // Add participants
    for (const participant of participants) {
      await twilioClient.calls.create({
        twiml: `<Response><Dial><Conference>${friendlyName}</Conference></Dial></Response>`,
        from: TWILIO_PHONE_NUMBER,
        to: participant,
      });
    }

    return { success: true, conferenceId: conference.sid };
  } catch (error) {
    console.error('Error creating conference:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to create conference' 
    };
  }
}

// ============ PHONE VERIFICATION ============

/**
 * Generate 6-digit OTP code
 */
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

/**
 * Validate phone number format (international format)
 */
export function validatePhoneNumber(phoneNumber: string): boolean {
  // Basic validation for international format: +[country code][number]
  const phoneRegex = /^\+[1-9]\d{1,14}$/;
  return phoneRegex.test(phoneNumber);
}

/**
 * Format phone number for display (e.g., +971501234567 → +971 50 123 4567)
 */
export function formatPhoneNumber(phoneNumber: string): string {
  if (!phoneNumber.startsWith('+')) return phoneNumber;
  
  // UAE format example
  if (phoneNumber.startsWith('+971')) {
    const number = phoneNumber.slice(4);
    return `+971 ${number.slice(0, 2)} ${number.slice(2, 5)} ${number.slice(5)}`;
  }
  
  // Generic format
  return phoneNumber;
}

// ============ TWILIO WEBHOOK HANDLERS ============

/**
 * Handle SMS delivery status webhook
 */
export function handleSMSStatusWebhook(body: any): { messageId: string; status: string } {
  return {
    messageId: body.MessageSid,
    status: body.MessageStatus, // queued, sent, delivered, failed, etc.
  };
}

/**
 * Handle call status webhook
 */
export function handleCallStatusWebhook(body: any): { callId: string; status: string; duration?: number } {
  return {
    callId: body.CallSid,
    status: body.CallStatus, // initiated, ringing, in-progress, completed, etc.
    duration: body.CallDuration ? parseInt(body.CallDuration) : undefined,
  };
}

// ============ UTILITY FUNCTIONS ============

/**
 * Get SMS delivery status
 */
export async function getSMSStatus(messageId: string): Promise<{ status: string; error?: string }> {
  if (!twilioClient) {
    return { status: 'unknown', error: 'Twilio not configured' };
  }

  try {
    const message = await twilioClient.messages(messageId).fetch();
    return { status: message.status };
  } catch (error) {
    return { status: 'unknown', error: error instanceof Error ? error.message : 'Failed to fetch status' };
  }
}

/**
 * Get call details
 */
export async function getCallDetails(callId: string): Promise<{ status: string; duration?: number; error?: string }> {
  if (!twilioClient) {
    return { status: 'unknown', error: 'Twilio not configured' };
  }

  try {
    const call = await twilioClient.calls(callId).fetch();
    return { 
      status: call.status,
      duration: call.duration ? parseInt(call.duration) : undefined,
    };
  } catch (error) {
    return { status: 'unknown', error: error instanceof Error ? error.message : 'Failed to fetch call' };
  }
}

/**
 * Calculate SMS cost estimate (approximate)
 */
export function estimateSMSCost(destination: string, messageCount: number = 1): number {
  // Rough estimates in USD
  const rates: { [key: string]: number } = {
    'US': 0.0079,
    'CA': 0.0100,
    'GB': 0.0530,
    'AE': 0.0400, // UAE
    'SA': 0.0440, // Saudi Arabia
    'EG': 0.0650, // Egypt
    'JO': 0.0800, // Jordan
  };

  const countryCode = destination.slice(1, 3);
  const rate = rates[countryCode] || 0.05; // Default rate

  return rate * messageCount;
}

/**
 * Check Twilio account balance (for monitoring)
 */
export async function getAccountBalance(): Promise<{ balance: number; currency: string; error?: string }> {
  if (!twilioClient) {
    return { balance: 0, currency: 'USD', error: 'Twilio not configured' };
  }

  try {
    const account = await twilioClient.api.accounts(TWILIO_ACCOUNT_SID!).fetch();
    return {
      balance: parseFloat(account.balance || '0'),
      currency: account.currency || 'USD',
    };
  } catch (error) {
    return { 
      balance: 0, 
      currency: 'USD', 
      error: error instanceof Error ? error.message : 'Failed to fetch balance' 
    };
  }
}
