import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { useNotifications } from '../hooks/useNotifications';
import { 
  Bell, 
  BellOff, 
  Car, 
  MessageSquare, 
  CreditCard, 
  Star,
  AlertTriangle,
  CheckCircle,
  Clock,
  Check,
  Wifi,
  WifiOff,
  RefreshCw,
  CheckCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function NotificationCenter() {
  const { 
    notifications, 
    unreadCount, 
    loading, 
    connectionStatus,
    markAsRead, 
    markAllAsRead,
    refresh,
  } = useNotifications();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'trip_request':
      case 'booking_request':
      case 'trip_accepted':
      case 'booking_accepted':
      case 'trip_rejected':
      case 'trip_cancelled':
      case 'driver_arrived':
      case 'trip_started':
      case 'trip_completed':
        return Car;
      case 'message':
      case 'new_message':
        return MessageSquare;
      case 'payment_received':
      case 'payment_sent':
      case 'wallet_topup':
        return CreditCard;
      case 'rating_reminder':
        return Star;
      case 'verification_approved':
      case 'verification_rejected':
        return CheckCircle;
      case 'safety_alert':
        return AlertTriangle;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'trip_accepted':
      case 'booking_accepted':
      case 'verification_approved':
      case 'payment_received':
      case 'wallet_topup':
        return 'text-green-600';
      case 'trip_rejected':
      case 'trip_cancelled':
      case 'verification_rejected':
        return 'text-red-600';
      case 'safety_alert':
        return 'text-amber-600';
      default:
        return 'text-primary';
    }
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  const handleMarkAsRead = async (notificationId: string) => {
    await markAsRead(notificationId);
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading && notifications.length === 0) {
    return (
      <div className="flex justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <Bell className="size-6 text-primary" />
          <h1>Notifications</h1>
          {unreadCount > 0 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Badge className="bg-accent text-accent-foreground">
                {unreadCount} new
              </Badge>
            </motion.div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {/* Connection Status */}
          {connectionStatus === 'online' && (
            <Badge variant="outline" className="gap-1">
              <Wifi className="size-3 text-green-600" />
              <span className="text-green-600">Online</span>
            </Badge>
          )}
          {connectionStatus === 'offline' && (
            <Badge variant="outline" className="gap-1 animate-pulse">
              <WifiOff className="size-3 text-red-600" />
              <span className="text-red-600">Offline</span>
            </Badge>
          )}
          {connectionStatus === 'syncing' && (
            <Badge variant="outline" className="gap-1">
              <RefreshCw className="size-3 animate-spin text-blue-600" />
              <span className="text-blue-600">Syncing</span>
            </Badge>
          )}
          
          {/* Mark All Read */}
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="gap-2"
            >
              <CheckCheck className="size-4" />
              Mark all read
            </Button>
          )}
          
          {/* Refresh */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => refresh(true)}
            disabled={connectionStatus !== 'online'}
          >
            <RefreshCw className={`size-4 ${connectionStatus === 'syncing' ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        <Button 
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
          className="gap-2"
        >
          All 
          <Badge variant="secondary" className="ml-1">{notifications.length}</Badge>
        </Button>
        <Button 
          variant={filter === 'unread' ? 'default' : 'outline'}
          onClick={() => setFilter('unread')}
          className="gap-2"
        >
          Unread 
          {unreadCount > 0 && (
            <Badge variant="secondary" className="ml-1">{unreadCount}</Badge>
          )}
        </Button>
      </div>

      {/* Notifications List */}
      <Card>
        <ScrollArea className="h-[600px]">
          {filteredNotifications.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-12 text-center"
            >
              <BellOff className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-muted-foreground">No notifications</h3>
              <p className="text-sm text-muted-foreground mt-2">
                {filter === 'unread' ? "You're all caught up! 🎉" : "You don't have any notifications yet"}
              </p>
            </motion.div>
          ) : (
            <div className="divide-y">
              <AnimatePresence>
                {filteredNotifications.map((notification, index) => {
                  const Icon = getNotificationIcon(notification.type);
                  const iconColor = getNotificationColor(notification.type);

                  return (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className={`p-4 hover:bg-muted/50 transition-colors cursor-pointer ${
                        !notification.read ? 'bg-muted/30 border-l-4 border-l-primary' : ''
                      }`}
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex gap-4">
                        {/* Icon */}
                        <motion.div 
                          className={`size-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ${iconColor}`}
                          whileHover={{ rotate: 15 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <Icon className="size-5" />
                        </motion.div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="font-semibold">{notification.title}</p>
                              {!notification.read && (
                                <motion.div 
                                  className="size-2 rounded-full bg-primary"
                                  animate={{ scale: [1, 1.2, 1] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                />
                              )}
                              {notification.priority === 'urgent' && (
                                <Badge variant="destructive" className="text-xs">Urgent</Badge>
                              )}
                              {notification.priority === 'high' && (
                                <Badge variant="outline" className="text-xs border-orange-500 text-orange-600">High</Badge>
                              )}
                            </div>
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-2">
                            {notification.message}
                          </p>

                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="size-3" />
                              {formatTime(notification.created_at)}
                            </div>

                            <div className="flex items-center gap-2">
                              {notification.action_url && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => window.location.href = notification.action_url!}
                                >
                                  View
                                </Button>
                              )}
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleMarkAsRead(notification.id)}
                                >
                                  <Check className="size-4 mr-1" />
                                  Mark read
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>
      </Card>
    </div>
  );
}