/**
 * Firebase Configuration
 * Push notifications and real-time messaging
 */

import { useState, useEffect } from 'react';

// Initialize Firebase only when enabled and in browser
let app: any = null;
let messaging: any = null;

// Lazy load Firebase to avoid import errors
async function initializeFirebase() {
  try {
    const { initializeApp, getApps } = await import('firebase/app');
    const { getMessaging, getToken, onMessage } = await import('firebase/messaging');
    const { INTEGRATION_CONFIG } = await import('../services/integrations');

    if (!INTEGRATION_CONFIG.firebase.enabled) {
      // Silent return when Firebase not configured - this is expected behavior
      return { app: null, messaging: null };
    }

    const firebaseConfig = {
      apiKey: INTEGRATION_CONFIG.firebase.apiKey,
      projectId: INTEGRATION_CONFIG.firebase.projectId,
      messagingSenderId: INTEGRATION_CONFIG.firebase.messagingSenderId,
      appId: INTEGRATION_CONFIG.firebase.appId,
    };

    // Initialize Firebase app only if not already initialized
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApps()[0];
    }

    // Initialize messaging only in browser environment with service worker support
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        messaging = getMessaging(app);
      } catch (error) {
        console.error('Error initializing Firebase Messaging:', error);
      }
    }

    return { app, messaging };
  } catch (error) {
    console.error('Error loading Firebase:', error);
    return { app: null, messaging: null };
  }
}

/**
 * Request notification permission and get FCM token
 */
export async function requestNotificationPermission(): Promise<string | null> {
  try {
    const { messaging } = await initializeFirebase();
    
    if (!messaging) {
      console.warn('Firebase Messaging is not configured');
      return null;
    }

    const { getToken } = await import('firebase/messaging');
    const { INTEGRATION_CONFIG } = await import('../services/integrations');

    // Request permission
    const permission = await Notification.requestPermission();
    
    if (permission === 'granted') {
      console.log('Notification permission granted');
      
      // Register service worker
      const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
      console.log('Service Worker registered:', registration);

      // Get FCM token
      const token = await getToken(messaging, {
        vapidKey: INTEGRATION_CONFIG.firebase.vapidKey,
        serviceWorkerRegistration: registration,
      });

      if (token) {
        console.log('FCM Token:', token);
        return token;
      } else {
        console.log('No registration token available');
        return null;
      }
    } else {
      console.log('Notification permission denied');
      return null;
    }
  } catch (error) {
    console.error('Error getting notification permission:', error);
    return null;
  }
}

/**
 * Listen for foreground messages
 */
export function onForegroundMessage(callback: (payload: any) => void) {
  initializeFirebase().then(({ messaging }) => {
    if (!messaging) {
      console.warn('Firebase Messaging is not configured');
      return;
    }

    import('firebase/messaging').then(({ onMessage }) => {
      onMessage(messaging, (payload) => {
        console.log('Foreground message received:', payload);
        callback(payload);
      });
    });
  });

  return () => {};
}

/**
 * Save FCM token to Supabase
 */
export async function saveFCMToken(userId: string, token: string) {
  try {
    const { INTEGRATION_CONFIG } = await import('../services/integrations');
    
    const response = await fetch(`${INTEGRATION_CONFIG.supabase.url}/rest/v1/fcm_tokens`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': INTEGRATION_CONFIG.supabase.anonKey,
        'Authorization': `Bearer ${INTEGRATION_CONFIG.supabase.anonKey}`,
      },
      body: JSON.stringify({
        user_id: userId,
        token,
        platform: 'web',
        created_at: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to save FCM token');
    }

    console.log('FCM token saved successfully');
  } catch (error) {
    console.error('Error saving FCM token:', error);
  }
}

/**
 * Delete FCM token from Supabase (on logout)
 */
export async function deleteFCMToken(token: string) {
  try {
    const { INTEGRATION_CONFIG } = await import('../services/integrations');
    
    const response = await fetch(
      `${INTEGRATION_CONFIG.supabase.url}/rest/v1/fcm_tokens?token=eq.${token}`,
      {
        method: 'DELETE',
        headers: {
          'apikey': INTEGRATION_CONFIG.supabase.anonKey,
          'Authorization': `Bearer ${INTEGRATION_CONFIG.supabase.anonKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to delete FCM token');
    }

    console.log('FCM token deleted successfully');
  } catch (error) {
    console.error('Error deleting FCM token:', error);
  }
}

/**
 * Hook to manage push notifications
 */
export function usePushNotifications() {
  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [loading, setLoading] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check current permission status
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
    }

    // Check if Firebase is supported
    initializeFirebase().then(({ messaging }) => {
      setIsSupported(!!messaging);
    });
  }, []);

  const requestPermission = async (userId?: string) => {
    setLoading(true);
    try {
      const token = await requestNotificationPermission();
      if (token) {
        setFcmToken(token);
        setPermission('granted');
        
        // Save token if userId provided
        if (userId) {
          await saveFCMToken(userId, token);
        }
        
        return token;
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const deleteToken = async () => {
    if (fcmToken) {
      await deleteFCMToken(fcmToken);
      setFcmToken(null);
    }
  };

  return {
    fcmToken,
    permission,
    loading,
    requestPermission,
    deleteToken,
    isSupported,
  };
}

export { messaging, app as firebaseApp };