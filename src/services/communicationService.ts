/**
 * Communication Service
 * 
 * Handles all communication features including:
 * - Phone calls via Twilio
 * - SMS messaging
 * - In-app messaging
 * - Emergency communications
 */

import { toast } from 'sonner@2.0.3';

// Get Supabase config
const getConfig = () => {
  try {
    // Direct values to avoid import issues
    const projectId = 'djccmatubyyudeosrngm';
    const publicAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqY2NtYXR1Ynl5dWRlb3NybmdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwNjY5MjUsImV4cCI6MjA3NzQyNjkyNX0.WlYJmK-OUKlNyp3ktcb2ShILFN1vgCumAL4tOATziTQ';
    
    return {
      baseUrl: `https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071`,
      publicAnonKey,
    };
  } catch (error) {
    console.error('Config error:', error);
    return {
      baseUrl: '',
      publicAnonKey: '',
    };
  }
};

interface CallOptions {
  to: string;
  from?: string;
  userId?: string;
  tripId?: string;
  callType: 'driver' | 'rider' | 'support' | 'emergency';
}

interface MessageOptions {
  to: string;
  message: string;
  userId?: string;
  tripId?: string;
  messageType: 'sms' | 'in-app' | 'whatsapp';
}

class CommunicationService {
  private config = getConfig();

  /**
   * Initiate a phone call using Twilio
   */
  async initiateCall(options: CallOptions): Promise<{ success: boolean; callSid?: string; error?: string }> {
    try {
      const response = await fetch(`${this.config.baseUrl}/twilio/call`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.publicAnonKey}`,
        },
        body: JSON.stringify({
          to: options.to,
          from: options.from,
          userId: options.userId,
          tripId: options.tripId,
          callType: options.callType,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to initiate call');
      }

      const data = await response.json();
      
      toast.success('Call initiated', {
        description: 'Connecting you now...',
      });

      return { success: true, callSid: data.callSid };
    } catch (error) {
      console.error('Call initiation error:', error);
      
      // Fallback to native phone dialer
      if (options.to) {
        toast.info('Opening phone dialer...', {
          description: 'Twilio unavailable, using native dialer',
        });
        
        window.location.href = `tel:${options.to}`;
        return { success: true };
      }

      toast.error('Failed to initiate call', {
        description: error instanceof Error ? error.message : 'Unknown error',
      });

      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  /**
   * Send an SMS message using Twilio
   */
  async sendSMS(options: MessageOptions): Promise<{ success: boolean; messageSid?: string; error?: string }> {
    try {
      const response = await fetch(`${this.config.baseUrl}/twilio/sms`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.publicAnonKey}`,
        },
        body: JSON.stringify({
          to: options.to,
          message: options.message,
          userId: options.userId,
          tripId: options.tripId,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to send SMS');
      }

      const data = await response.json();
      
      toast.success('Message sent', {
        description: 'Your message has been delivered',
      });

      return { success: true, messageSid: data.messageSid };
    } catch (error) {
      console.error('SMS send error:', error);
      
      toast.error('Failed to send message', {
        description: error instanceof Error ? error.message : 'Unknown error',
      });

      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  /**
   * Send an in-app message
   */
  async sendInAppMessage(options: MessageOptions): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      const response = await fetch(`${this.config.baseUrl}/messages/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.publicAnonKey}`,
        },
        body: JSON.stringify({
          to: options.to,
          message: options.message,
          userId: options.userId,
          tripId: options.tripId,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to send message');
      }

      const data = await response.json();
      
      toast.success('Message sent', {
        description: 'Delivered to recipient',
      });

      return { success: true, messageId: data.messageId };
    } catch (error) {
      console.error('In-app message error:', error);
      
      toast.error('Failed to send message', {
        description: error instanceof Error ? error.message : 'Unknown error',
      });

      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  /**
   * Call driver during active trip
   */
  async callDriver(driverPhone: string, tripId: string, userId?: string): Promise<boolean> {
    const result = await this.initiateCall({
      to: driverPhone,
      userId,
      tripId,
      callType: 'driver',
    });

    return result.success;
  }

  /**
   * Call rider (for drivers)
   */
  async callRider(riderPhone: string, tripId: string, userId?: string): Promise<boolean> {
    const result = await this.initiateCall({
      to: riderPhone,
      userId,
      tripId,
      callType: 'rider',
    });

    return result.success;
  }

  /**
   * Call customer support
   */
  async callSupport(userId?: string): Promise<boolean> {
    const supportNumber = '+971-4-XXX-XXXX'; // Replace with actual support number
    
    const result = await this.initiateCall({
      to: supportNumber,
      userId,
      callType: 'support',
    });

    return result.success;
  }

  /**
   * Emergency call
   */
  async callEmergency(location?: { lat: number; lng: number }, tripId?: string, userId?: string): Promise<boolean> {
    const emergencyNumber = '999'; // UAE emergency number
    
    toast.error('🚨 EMERGENCY ALERT', {
      description: 'Contacting emergency services...',
      duration: 5000,
    });

    // Log emergency call to backend
    try {
      await fetch(`${this.config.baseUrl}/emergency/alert`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.config.publicAnonKey}`,
        },
        body: JSON.stringify({
          userId,
          tripId,
          location,
          type: 'emergency_call',
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (error) {
      console.error('Failed to log emergency alert:', error);
    }

    // Initiate call
    const result = await this.initiateCall({
      to: emergencyNumber,
      userId,
      tripId,
      callType: 'emergency',
    });

    return result.success;
  }

  /**
   * Message driver
   */
  async messageDriver(driverPhone: string, message: string, tripId: string, userId?: string): Promise<boolean> {
    // Try in-app messaging first
    const inAppResult = await this.sendInAppMessage({
      to: driverPhone,
      message,
      userId,
      tripId,
      messageType: 'in-app',
    });

    if (inAppResult.success) {
      return true;
    }

    // Fallback to SMS
    const smsResult = await this.sendSMS({
      to: driverPhone,
      message,
      userId,
      tripId,
      messageType: 'sms',
    });

    return smsResult.success;
  }

  /**
   * Message rider (for drivers)
   */
  async messageRider(riderPhone: string, message: string, tripId: string, userId?: string): Promise<boolean> {
    // Try in-app messaging first
    const inAppResult = await this.sendInAppMessage({
      to: riderPhone,
      message,
      userId,
      tripId,
      messageType: 'in-app',
    });

    if (inAppResult.success) {
      return true;
    }

    // Fallback to SMS
    const smsResult = await this.sendSMS({
      to: riderPhone,
      message,
      userId,
      tripId,
      messageType: 'sms',
    });

    return smsResult.success;
  }

  /**
   * Send trip updates via SMS
   */
  async sendTripUpdate(phone: string, updateType: string, details: any): Promise<boolean> {
    const messages: Record<string, string> = {
      'trip_started': `Your Wassel trip has started! Tracking: ${window.location.origin}/track/${details.tripId}`,
      'driver_arrived': `Your driver has arrived at the pickup location. Verification code: ${details.verificationCode}`,
      'trip_completed': `Your Wassel trip is complete. Thank you for riding with us!`,
      'trip_cancelled': `Your trip has been cancelled. Ref: ${details.tripId}`,
    };

    const message = messages[updateType] || 'Trip update from Wassel';

    const result = await this.sendSMS({
      to: phone,
      message,
      tripId: details.tripId,
      messageType: 'sms',
    });

    return result.success;
  }

  /**
   * Send verification code
   */
  async sendVerificationCode(phone: string, code: string): Promise<boolean> {
    const message = `Your Wassel verification code is: ${code}. Valid for 10 minutes.`;

    const result = await this.sendSMS({
      to: phone,
      message,
      messageType: 'sms',
    });

    return result.success;
  }

  /**
   * Share trip link with emergency contacts
   */
  async shareTrip(tripId: string, contacts: string[], verificationCode: string): Promise<boolean> {
    const trackingUrl = `${window.location.origin}/track/${tripId}`;
    const message = `I'm on a Wassel trip. Track me: ${trackingUrl}\nVerification code: ${verificationCode}`;

    const promises = contacts.map(contact => 
      this.sendSMS({
        to: contact,
        message,
        tripId,
        messageType: 'sms',
      })
    );

    const results = await Promise.all(promises);
    const allSuccessful = results.every(r => r.success);

    if (allSuccessful) {
      toast.success('Trip shared', {
        description: `Sent to ${contacts.length} contact(s)`,
      });
    } else {
      toast.warning('Partially shared', {
        description: 'Some contacts may not have received the link',
      });
    }

    return allSuccessful;
  }

  /**
   * Check communication service health
   */
  async checkHealth(): Promise<{ twilio: boolean; messaging: boolean }> {
    try {
      const response = await fetch(`${this.config.baseUrl}/health`, {
        headers: {
          'Authorization': `Bearer ${this.config.publicAnonKey}`,
        },
      });

      if (!response.ok) {
        return { twilio: false, messaging: false };
      }

      const data = await response.json();
      return {
        twilio: data.twilio === 'connected',
        messaging: data.messaging === 'connected',
      };
    } catch (error) {
      console.error('Health check error:', error);
      return { twilio: false, messaging: false };
    }
  }
}

export const communicationService = new CommunicationService();
