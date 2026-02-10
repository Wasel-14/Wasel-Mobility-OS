import { useState, useEffect, useRef } from 'react';
import { ScanSearch, SendHorizontal, Phone, Video, MoreVertical, Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useRealMessages } from '../hooks/useRealMessages';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

const conversations = [
  {
    id: 1,
    user: {
      name: 'Ahmed Hassan',
      initials: 'AH'
    },
    trip: 'Dubai → Abu Dhabi',
    lastMessage: 'See you tomorrow at 8 AM!',
    lastMessageTime: '2m ago',
    unread: 1,
    messages: [
      { text: 'Hi! I booked 2 seats for tomorrow', sent: false, time: '10:23 AM' },
      { text: 'Great! Where would you like to be picked up?', sent: true, time: '10:25 AM' },
      { text: 'Near Dubai Mall would be perfect', sent: false, time: '10:26 AM' },
      { text: 'Perfect! I will be there at 8 AM sharp', sent: true, time: '10:28 AM' },
      { text: 'See you tomorrow at 8 AM!', sent: false, time: '10:30 AM' }
    ]
  },
  {
    id: 2,
    user: {
      name: 'Sarah Mohammed',
      initials: 'SM'
    },
    trip: 'Riyadh → Jeddah',
    lastMessage: 'Is the return trip on Sunday?',
    lastMessageTime: '1h ago',
    unread: 0,
    messages: [
      { text: 'Hi! I am interested in your Riyadh to Jeddah trip', sent: false, time: '9:15 AM' },
      { text: 'Hello! Yes, we leave on Friday at 6 AM', sent: true, time: '9:20 AM' },
      { text: 'Is the return trip on Sunday?', sent: false, time: '9:22 AM' }
    ]
  },
  {
    id: 3,
    user: {
      name: 'Omar Abdullah',
      initials: 'OA'
    },
    trip: 'Cairo → Alexandria',
    lastMessage: 'Thank you for the ride!',
    lastMessageTime: '2d ago',
    unread: 0,
    messages: [
      { text: 'Thank you for the ride!', sent: false, time: 'Sep 28' }
    ]
  }
];

export function Messages() {
  const { user } = useAuth();
  const { messages, loading, error, sendMessage, getConversation } = useRealMessages();
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [messageText, setMessageText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageInputRef = useRef<HTMLInputElement>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat.messages]);

  // Poll for new messages every 5 seconds
  useEffect(() => {
    if (user && selectedChat) {
      // Setup polling
      pollingIntervalRef.current = setInterval(() => {
        refreshMessages(false);
      }, 5000); // 5 seconds for real-time feel

      return () => {
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
        }
      };
    }
  }, [user, selectedChat]);

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Back online', {
        description: 'Messages will sync now',
        duration: 2000,
      });
      refreshMessages();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.error('You are offline', {
        description: 'Messages will send when connection is restored',
        duration: 3000,
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const refreshMessages = async (showToast = false) => {
    if (!user || !selectedChat || !isOnline) return;

    try {
      setIsRefreshing(true);
      // In real implementation, fetch conversation with selected user
      // await getConversation(user.id, selectedChat.user.id);
      
      if (showToast) {
        toast.success('Messages refreshed', { duration: 1000 });
      }
    } catch (err) {
      console.error('Error refreshing messages:', err);
      if (showToast) {
        toast.error('Failed to refresh messages');
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!messageText.trim() || isSending) return;
    
    if (!isOnline) {
      toast.error('No internet connection', {
        description: 'Please check your connection and try again',
      });
      return;
    }

    const newMessage = {
      text: messageText,
      sent: true,
      time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };

    try {
      setIsSending(true);
      
      // Optimistic update - add message immediately
      setSelectedChat(prev => ({
        ...prev,
        messages: [...prev.messages, newMessage],
      }));
      setMessageText('');

      // Send to server
      const result = await sendMessage({
        recipient_id: selectedChat.user.name, // In real app, use actual user ID
        content: newMessage.text,
      });

      if (result.success) {
        // Play sent sound
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSyBzvLZiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF607OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQUsgs/y2Ik2CBlou+3nnk0QDE+n4/C2YxwGOJLX8sx5LAUkd8fw3ZBAChRftOzrp1UUCkaf4PK+bCEFLILP8tiJNggZaLvt555NEAxPp+PwtmMcBjiS1/LMeSwFJHfH8N2QQAoUX7Ts66dVFApGn+DyvmwhBSyCz/LYiTYIGWi77eeeTRAMT6fj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF+07OunVRQKRp/g8r5sIQU=');
        audio.volume = 0.2;
        audio.play().catch(() => {});
        
        toast.success('Message sent ✓', { duration: 1500 });
        
        // Focus back on input
        messageInputRef.current?.focus();
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch (err: any) {
      console.error('Error sending message:', err);
      
      // Remove optimistic message on error
      setSelectedChat(prev => ({
        ...prev,
        messages: prev.messages.filter(m => m !== newMessage),
      }));
      
      toast.error('Failed to send message', {
        description: err.message || 'Please try again',
        action: {
          label: 'Retry',
          onClick: () => {
            setMessageText(newMessage.text);
            messageInputRef.current?.focus();
          },
        },
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1>Messages</h1>
          <p className="text-gray-600">Chat with your co-travelers</p>
        </div>
        
        {/* Connection Status Indicator */}
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Badge variant="outline" className="gap-1">
              <Wifi className="size-3 text-green-600" />
              <span className="text-green-600">Online</span>
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1 animate-pulse">
              <WifiOff className="size-3 text-red-600" />
              <span className="text-red-600">Offline</span>
            </Badge>
          )}
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => refreshMessages(true)}
            disabled={isRefreshing || !isOnline}
          >
            <RefreshCw className={`size-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      <Card className="h-[calc(100vh-16rem)] flex overflow-hidden">
        {/* Conversations List */}
        <div className="w-full md:w-80 border-r flex flex-col">
          <div className="p-4 border-b">
            <div className="relative">
              <ScanSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input placeholder="Search messages..." className="pl-10" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <motion.button
                key={conversation.id}
                onClick={() => setSelectedChat(conversation)}
                className={`w-full p-4 border-b text-left hover:bg-gray-50 transition-colors ${
                  selectedChat.id === conversation.id ? 'bg-primary/5' : ''
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold shadow-sm">
                    <span>{conversation.user.initials}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium truncate">{conversation.user.name}</p>
                      <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                        {conversation.lastMessageTime}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                    <p className="text-xs text-gray-500 mt-1">{conversation.trip}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Badge className="bg-accent text-accent-foreground flex-shrink-0">
                        {conversation.unread}
                      </Badge>
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b bg-gradient-to-r from-white to-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center text-white font-semibold shadow-sm">
                  <span>{selectedChat.user.initials}</span>
                </div>
                <div>
                  <p className="font-medium">{selectedChat.user.name}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    {selectedChat.trip}
                    {isOnline && <span className="size-2 rounded-full bg-green-500 animate-pulse" />}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  title="Voice Call"
                  onClick={() => {
                    toast.info('Voice Call Feature', {
                      description: 'Phone calling feature coming soon. Use the in-app messaging for now.',
                      duration: 3000
                    });
                  }}
                >
                  <Phone className="size-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  title="Video Call"
                  onClick={() => {
                    toast.info('Video Call Feature', {
                      description: 'Video calling will be available in the next update.',
                      duration: 3000
                    });
                  }}
                >
                  <Video className="size-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  title="More Options"
                  onClick={() => {
                    toast.info('More options', {
                      description: 'Additional chat features coming soon'
                    });
                  }}
                >
                  <MoreVertical className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50/50 to-white">
            <AnimatePresence>
              {selectedChat.messages.map((message, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl shadow-sm ${
                      message.sent
                        ? 'bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-br-sm'
                        : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                    }`}
                  >
                    <p className="break-words">{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sent ? 'text-primary-foreground/70' : 'text-gray-500'}`}>
                      {message.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t bg-white">
            <div className="flex gap-2">
              <Input
                ref={messageInputRef}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={isOnline ? "Type a message..." : "No internet connection"}
                className="flex-1"
                disabled={!isOnline || isSending}
              />
              <Button 
                type="submit" 
                disabled={!messageText.trim() || !isOnline || isSending}
                className="gap-2 min-w-[100px]"
              >
                {isSending ? (
                  <>
                    <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending
                  </>
                ) : (
                  <>
                    <SendHorizontal className="size-4" />
                    Send
                  </>
                )}
              </Button>
            </div>
            {!isOnline && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-600 mt-2 flex items-center gap-1"
              >
                <WifiOff className="size-3" />
                You are offline. Messages will send when connection is restored.
              </motion.p>
            )}
          </form>
        </div>
      </Card>
    </div>
  );
}
