/**
 * Push Notification Service
 * Firebase Cloud Messaging integration for real-time notifications
 */

import { initializeApp } from 'firebase/app';
import { 
  getMessaging, 
  getToken, 
  onMessage, 
  deleteToken,
  type Messaging,
  type MessagePayload 
} from 'firebase/messaging';

// Conditional import for Supabase
let supabase: any = null;

// Lazy load Supabase only when needed
async function getSupabase() {
  if (!supabase) {
    const { supabase: sb } = await import('./api');
    supabase = sb;
  }
  return supabase;
}

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

// Notification types
export type NotificationType = 
  | 'ride_request'
  | 'ride_accepted'
  | 'ride_cancelled'
  | 'driver_assigned'
  | 'driver_arriving'
  | 'driver_arrived'
  | 'trip_started'
  | 'trip_completed'
  | 'payment_received'
  | 'payment_failed'
  | 'new_message'
  | 'rating_received'
  | 'promotion'
  | 'system_alert';

export interface PushNotification {
  type: NotificationType;
  title: string;
  body: string;
  data?: Record<string, any>;
  icon?: string;
  badge?: string;
  sound?: string;
  clickAction?: string;
  timestamp: number;
}

class PushNotificationService {
  private app: any;
  private messaging: Messaging | null = null;
  private isInitialized = false;
  private currentToken: string | null = null;
  private messageListeners: Set<(payload: MessagePayload) => void> = new Set();

  /**
   * Initialize Firebase and request notification permission
   */
  async initialize(): Promise<boolean> {
    try {
      // Check if browser supports notifications
      if (!('Notification' in window)) {
        console.warn('This browser does not support notifications');
        return false;
      }

      // Check if Firebase config is provided
      if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
        console.warn('Firebase configuration not found. Push notifications disabled.');
        return false;
      }

      // Initialize Firebase app
      this.app = initializeApp(firebaseConfig);
      this.messaging = getMessaging(this.app);

      // Request notification permission
      const permission = await Notification.requestPermission();
      
      if (permission !== 'granted') {
        console.log('Notification permission denied');
        return false;
      }

      // Get FCM token
      await this.getDeviceToken();

      // Listen for foreground messages
      this.setupForegroundListener();

      this.isInitialized = true;
      console.log('Push notifications initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize push notifications:', error);
      return false;
    }
  }

  /**
   * Get FCM device token and save to backend
   */
  async getDeviceToken(): Promise<string | null> {
    if (!this.messaging) {
      console.error('Messaging not initialized');
      return null;
    }

    try {
      const token = await getToken(this.messaging, {
        vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
      });

      if (token) {
        this.currentToken = token;
        
        // Save token to backend
        await this.saveTokenToBackend(token);
        
        console.log('FCM token obtained:', token);
        return token;
      } else {
        console.log('No registration token available');
        return null;
      }
    } catch (error) {
      console.error('Error getting FCM token:', error);
      return null;
    }
  }

  /**
   * Save FCM token to backend for sending notifications
   */
  private async saveTokenToBackend(token: string): Promise<void> {
    try {
      const sb = await getSupabase();
      const { data: { user } } = await sb.auth.getUser();
      
      if (!user) {
        console.error('User not authenticated');
        return;
      }

      // Get device info
      const deviceInfo = {
        platform: navigator.platform,
        user_agent: navigator.userAgent,
        language: navigator.language,
      };

      // Save to backend
      const { error } = await sb
        .from('push_tokens')
        .upsert({
          user_id: user.id,
          token,
          device_info: deviceInfo,
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'user_id,token',
        });

      if (error) {
        console.error('Failed to save FCM token:', error);
      } else {
        console.log('FCM token saved to backend');
      }
    } catch (error) {
      console.error('Error saving token to backend:', error);
    }
  }

  /**
   * Setup listener for foreground messages
   */
  private setupForegroundListener(): void {
    if (!this.messaging) return;

    onMessage(this.messaging, (payload) => {
      console.log('Foreground message received:', payload);

      // Show browser notification
      if (payload.notification) {
        this.showNotification({
          type: (payload.data?.type as NotificationType) || 'system_alert',
          title: payload.notification.title || 'Wassel',
          body: payload.notification.body || '',
          data: payload.data,
          icon: payload.notification.icon || '/icon-192.png',
          badge: '/icon-192.png',
          clickAction: payload.fcmOptions?.link,
          timestamp: Date.now(),
        });
      }

      // Notify listeners
      this.messageListeners.forEach(listener => listener(payload));
    });
  }

  /**
   * Show browser notification
   */
  async showNotification(notification: PushNotification): Promise<void> {
    if (!('Notification' in window)) {
      console.warn('Browser does not support notifications');
      return;
    }

    if (Notification.permission !== 'granted') {
      console.warn('Notification permission not granted');
      return;
    }

    try {
      const registration = await navigator.serviceWorker.ready;
      
      await registration.showNotification(notification.title, {
        body: notification.body,
        icon: notification.icon || '/icon-192.png',
        badge: notification.badge || '/icon-192.png',
        tag: notification.type,
        data: {
          ...notification.data,
          clickAction: notification.clickAction,
        },
        requireInteraction: this.isHighPriorityNotification(notification.type),
        vibrate: this.getVibrationPattern(notification.type),
        silent: false,
      });
    } catch (error) {
      console.error('Error showing notification:', error);
    }
  }

  /**
   * Determine if notification requires user interaction
   */
  private isHighPriorityNotification(type: NotificationType): boolean {
    const highPriorityTypes: NotificationType[] = [
      'ride_request',
      'driver_arrived',
      'payment_failed',
      'system_alert',
    ];
    return highPriorityTypes.includes(type);
  }

  /**
   * Get vibration pattern based on notification type
   */
  private getVibrationPattern(type: NotificationType): number[] {
    switch (type) {
      case 'ride_request':
        return [200, 100, 200, 100, 200];
      case 'driver_arriving':
      case 'driver_arrived':
        return [100, 50, 100];
      case 'payment_failed':
      case 'system_alert':
        return [300, 100, 300, 100, 300];
      default:
        return [100];
    }
  }

  /**
   * Add listener for incoming messages
   */
  addMessageListener(callback: (payload: MessagePayload) => void): () => void {
    this.messageListeners.add(callback);
    return () => this.messageListeners.delete(callback);
  }

  /**
   * Send notification to specific user (from backend)
   */
  async sendNotificationToUser(
    userId: string,
    notification: Omit<PushNotification, 'timestamp'>
  ): Promise<boolean> {
    try {
      const sb = await getSupabase();
      const { data: { user } } = await sb.auth.getUser();
      
      if (!user) {
        console.error('User not authenticated');
        return false;
      }

      // Call backend endpoint to send notification
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-notification`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${(await sb.auth.getSession()).data.session?.access_token}`,
          },
          body: JSON.stringify({
            userId,
            notification: {
              ...notification,
              timestamp: Date.now(),
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to send notification');
      }

      return true;
    } catch (error) {
      console.error('Error sending notification:', error);
      return false;
    }
  }

  /**
   * Delete FCM token (on logout)
   */
  async deleteToken(): Promise<void> {
    if (!this.messaging || !this.currentToken) return;

    try {
      await deleteToken(this.messaging);
      
      // Remove from backend
      const sb = await getSupabase();
      const { data: { user } } = await sb.auth.getUser();
      if (user) {
        await sb
          .from('push_tokens')
          .delete()
          .eq('user_id', user.id)
          .eq('token', this.currentToken);
      }

      this.currentToken = null;
      console.log('FCM token deleted');
    } catch (error) {
      console.error('Error deleting FCM token:', error);
    }
  }

  /**
   * Check if notifications are enabled
   */
  isEnabled(): boolean {
    return (
      this.isInitialized &&
      'Notification' in window &&
      Notification.permission === 'granted'
    );
  }

  /**
   * Request notification permission
   */
  async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      return false;
    }

    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
}

export const pushNotificationService = new PushNotificationService();

// Auto-initialize on app load
if (typeof window !== 'undefined') {
  pushNotificationService.initialize().catch(console.error);
}