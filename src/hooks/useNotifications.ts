import { useState, useEffect, useCallback, useRef } from 'react';
import { notificationsAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

// Mock type
export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  data?: any;
  read: boolean;
  created_at: string;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  action_url?: string;
}

// Sound notification helper
const playNotificationSound = () => {
  try {
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSyBzvLZiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF607OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQU=');
    audio.volume = 0.3;
    audio.play().catch(() => {
      // Silently fail if autoplay is blocked
    });
  } catch (e) {
    // Ignore errors
  }
};

// Browser notification helper
const showBrowserNotification = (title: string, body: string) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body,
        icon: '/logo192.png',
        badge: '/logo192.png',
        tag: 'wassel-notification',
        requireInteraction: false,
        silent: false,
      });
    } catch (e) {
      console.warn('Browser notification failed:', e);
    }
  }
};

// Request notification permissions
const requestNotificationPermission = async () => {
  if ('Notification' in window && Notification.permission === 'default') {
    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (e) {
      console.warn('Notification permission request failed:', e);
      return false;
    }
  }
  return Notification.permission === 'granted';
};

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<'online' | 'offline' | 'syncing'>('online');
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastFetchRef = useRef<string>('');
  const retryCountRef = useRef(0);
  const MAX_RETRIES = 3;

  // Enhanced fetch with retry logic and error handling
  const fetchNotifications = useCallback(async (showToastOnError = false) => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      setConnectionStatus('syncing');
      const response = await notificationsAPI.getNotifications();
      const data = response.notifications || [];

      // Check for new notifications
      const prevLastId = lastFetchRef.current;
      const currentLastId = data[0]?.id || '';

      if (prevLastId && currentLastId && prevLastId !== currentLastId) {
        // New notifications arrived
        const newNotifications = data.filter((n: Notification) => 
          !notifications.find(existing => existing.id === n.id)
        );

        // Show toast and play sound for new notifications
        newNotifications.forEach((n: Notification) => {
          if (!n.read) {
            playNotificationSound();
            showBrowserNotification(n.title, n.message);
            
            // Show in-app toast with action
            toast(n.title, {
              description: n.message,
              action: n.action_url ? {
                label: 'View',
                onClick: () => window.location.href = n.action_url!,
              } : undefined,
              duration: n.priority === 'urgent' ? 10000 : 5000,
            });
          }
        });
      }

      lastFetchRef.current = currentLastId;
      setNotifications(data);
      setUnreadCount(data.filter((n: Notification) => !n.read).length || 0);
      setConnectionStatus('online');
      retryCountRef.current = 0; // Reset retry count on success
    } catch (err: any) {
      // Don't log authentication errors as errors - user might not be logged in yet
      if (err.message === 'Not authenticated' || err.message.includes('Unauthorized')) {
        setConnectionStatus('offline');
        setLoading(false);
        return;
      }

      // Don't treat "Failed to fetch notifications" as a critical error during login
      if (err.message.includes('Failed to fetch notifications')) {
        console.warn('Notifications not yet available (user may be logging in)');
        setConnectionStatus('offline');
        setLoading(false);
        return;
      }

      console.error('Error fetching notifications:', err);
      setConnectionStatus('offline');
      
      if (showToastOnError && retryCountRef.current < MAX_RETRIES) {
        toast.error('Connection issue', {
          description: 'Retrying to fetch notifications...',
          duration: 2000,
        });
      }

      // Retry with exponential backoff
      retryCountRef.current++;
      if (retryCountRef.current < MAX_RETRIES) {
        setTimeout(() => {
          fetchNotifications(false);
        }, Math.min(1000 * Math.pow(2, retryCountRef.current), 10000));
      }
    } finally {
      setLoading(false);
    }
  }, [user, notifications]);

  // Setup polling with adaptive interval
  useEffect(() => {
    if (user) {
      // Initial fetch
      fetchNotifications();

      // Request notification permissions
      requestNotificationPermission();

      // Start aggressive polling (every 10 seconds for real-time feel)
      pollingIntervalRef.current = setInterval(() => {
        fetchNotifications();
      }, 10000); // 10 seconds for maximum responsiveness

      // Also listen for page visibility to fetch immediately when user returns
      const handleVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
          fetchNotifications();
        }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);

      // Listen for online/offline events
      const handleOnline = () => {
        setConnectionStatus('online');
        fetchNotifications(true);
      };
      const handleOffline = () => {
        setConnectionStatus('offline');
        toast.error('You are offline', {
          description: 'Notifications will sync when connection is restored',
        });
      };
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);

      return () => {
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
        }
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      };
    }
  }, [user, fetchNotifications]);

  const markAsRead = async (notificationId: string) => {
    if (!user) return;

    try {
      // Optimistic update
      setNotifications(prev =>
        prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
      );
      setUnreadCount(prev => Math.max(0, prev - 1));

      await notificationsAPI.markAsRead(notificationId);
      
      toast.success('Marked as read', { duration: 1000 });
    } catch (err: any) {
      // Handle authentication errors gracefully
      if (err.message === 'Not authenticated') {
        toast.error('Please log in to mark notifications', { duration: 2000 });
        return;
      }

      console.error('Error marking notification as read:', err);
      // Revert on error
      fetchNotifications();
      toast.error('Failed to mark as read', {
        description: 'Please try again',
      });
    }
  };

  const markAllAsRead = async () => {
    if (!user) return;

    try {
      const unread = notifications.filter(n => !n.read);
      
      if (unread.length === 0) {
        toast.info('No unread notifications', { duration: 1000 });
        return;
      }

      // Optimistic update
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);

      // Mark all as read
      await Promise.all(unread.map(n => notificationsAPI.markAsRead(n.id)));

      toast.success(`${unread.length} notifications marked as read`, { duration: 2000 });
    } catch (err: any) {
      // Handle authentication errors gracefully
      if (err.message === 'Not authenticated') {
        toast.error('Please log in to mark notifications', { duration: 2000 });
        return;
      }

      console.error('Error marking all as read:', err);
      // Revert on error
      fetchNotifications();
      toast.error('Failed to mark all as read', {
        description: 'Please try again',
      });
    }
  };

  const deleteNotification = async (notificationId: string) => {
    // Not supported by API yet, but provide optimistic update
    console.warn('deleteNotification not supported by API yet');
    toast.info('This feature is coming soon');
  };

  // Create notification manually (for testing or internal use)
  const createNotification = async (data: {
    title: string;
    message: string;
    type: string;
    priority?: 'low' | 'medium' | 'high' | 'urgent';
  }) => {
    if (!user) {
      toast.error('Please log in to send notifications', { duration: 2000 });
      return;
    }

    try {
      await notificationsAPI.createNotification(data);
      await fetchNotifications();
      toast.success('Notification sent');
    } catch (err: any) {
      // Handle authentication errors gracefully
      if (err.message === 'Not authenticated') {
        toast.error('Please log in to send notifications', { duration: 2000 });
        return;
      }

      console.error('Error creating notification:', err);
      toast.error('Failed to send notification');
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    connectionStatus,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    createNotification,
    refresh: fetchNotifications,
  };
}