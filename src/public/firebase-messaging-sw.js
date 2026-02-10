/**
 * Firebase Cloud Messaging Service Worker
 * Handles background push notifications
 */

// Import Firebase scripts
importScripts('https://www.gstatic.com/firebasejs/10.7.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.2/firebase-messaging-compat.js');

// Initialize Firebase
firebase.initializeApp({
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
});

// Retrieve Firebase Messaging instance
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[FCM SW] Background message received:', payload);

  const notificationTitle = payload.notification?.title || 'Wassel';
  const notificationOptions = {
    body: payload.notification?.body || '',
    icon: payload.notification?.icon || '/icon-192.png',
    badge: '/icon-192.png',
    data: payload.data || {},
    actions: getNotificationActions(payload.data?.type),
    vibrate: getVibrationPattern(payload.data?.type),
    requireInteraction: isHighPriority(payload.data?.type),
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

/**
 * Get notification actions based on type
 */
function getNotificationActions(type) {
  switch (type) {
    case 'ride_request':
      return [
        { action: 'accept', title: 'Accept', icon: '/icons/check.png' },
        { action: 'reject', title: 'Reject', icon: '/icons/close.png' },
      ];
    
    case 'driver_arriving':
    case 'driver_arrived':
      return [
        { action: 'view', title: 'View Trip', icon: '/icons/map.png' },
        { action: 'message', title: 'Message', icon: '/icons/chat.png' },
      ];
    
    case 'new_message':
      return [
        { action: 'reply', title: 'Reply', icon: '/icons/reply.png' },
        { action: 'view', title: 'View', icon: '/icons/eye.png' },
      ];
    
    default:
      return [
        { action: 'open', title: 'Open' },
      ];
  }
}

/**
 * Get vibration pattern based on notification type
 */
function getVibrationPattern(type) {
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
 * Check if notification requires user interaction
 */
function isHighPriority(type) {
  const highPriorityTypes = [
    'ride_request',
    'driver_arrived',
    'payment_failed',
    'system_alert',
  ];
  return highPriorityTypes.includes(type);
}

// Handle notification clicks
self.addEventListener('notificationclick', (event) => {
  console.log('[FCM SW] Notification clicked:', event.action);

  event.notification.close();

  const data = event.notification.data;
  const action = event.action;

  // Handle different actions
  let url = '/';

  if (action === 'accept' && data.type === 'ride_request') {
    url = `/app/driver-ride-requests?action=accept&id=${data.request_id}`;
  } else if (action === 'reject' && data.type === 'ride_request') {
    url = `/app/driver-ride-requests?action=reject&id=${data.request_id}`;
  } else if (action === 'view' || action === 'open') {
    url = data.url || '/app/dashboard';
  } else if (action === 'message') {
    url = `/app/messages?trip_id=${data.trip_id}`;
  } else if (action === 'reply') {
    url = `/app/messages?trip_id=${data.trip_id}&reply=true`;
  }

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // Focus existing window if available
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.navigate(url);
          return client.focus();
        }
      }

      // Open new window
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});

console.log('[FCM SW] Firebase Messaging Service Worker loaded');
