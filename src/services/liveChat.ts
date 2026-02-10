/**
 * Live Chat Service
 * Real-time WebSocket messaging for driver-passenger communication
 */

import { io, Socket } from 'socket.io-client';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export interface ChatMessage {
  id: string;
  trip_id: string;
  sender_id: string;
  sender_type: 'driver' | 'passenger';
  sender_name: string;
  message: string;
  timestamp: number;
  read: boolean;
  type: 'text' | 'image' | 'location';
  metadata?: {
    image_url?: string;
    location?: { lat: number; lng: number };
  };
}

export interface TypingIndicator {
  trip_id: string;
  user_id: string;
  user_name: string;
  is_typing: boolean;
}

class LiveChatService {
  private socket: Socket | null = null;
  private listeners: Map<string, Set<Function>> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private currentUserId: string | null = null;
  private currentUserType: 'driver' | 'passenger' | null = null;

  /**
   * Initialize WebSocket connection
   */
  async initialize(userId: string, userType: 'driver' | 'passenger'): Promise<void> {
    if (this.socket?.connected) {
      console.log('[LiveChat] Already connected');
      return;
    }

    this.currentUserId = userId;
    this.currentUserType = userType;

    try {
      // Connect to Supabase Realtime or custom WebSocket server
      const wsUrl = `wss://${projectId}.supabase.co/realtime/v1`;
      
      this.socket = io(wsUrl, {
        auth: {
          token: publicAnonKey,
        },
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: this.maxReconnectAttempts,
      });

      this.setupEventListeners();
      
      console.log('[LiveChat] Initialized');
    } catch (error) {
      console.error('[LiveChat] Initialization failed:', error);
      throw error;
    }
  }

  /**
   * Setup WebSocket event listeners
   */
  private setupEventListeners(): void {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      console.log('[LiveChat] Connected');
      this.reconnectAttempts = 0;
      this.emit('connection', { status: 'connected' });
    });

    this.socket.on('disconnect', (reason) => {
      console.log('[LiveChat] Disconnected:', reason);
      this.emit('connection', { status: 'disconnected', reason });
    });

    this.socket.on('reconnect_attempt', (attempt) => {
      console.log('[LiveChat] Reconnect attempt:', attempt);
      this.reconnectAttempts = attempt;
    });

    this.socket.on('message', (message: ChatMessage) => {
      console.log('[LiveChat] Message received:', message);
      this.emit('message', message);
    });

    this.socket.on('typing', (indicator: TypingIndicator) => {
      console.log('[LiveChat] Typing indicator:', indicator);
      this.emit('typing', indicator);
    });

    this.socket.on('read', (data: { message_id: string; reader_id: string }) => {
      console.log('[LiveChat] Message read:', data);
      this.emit('read', data);
    });

    this.socket.on('error', (error: any) => {
      console.error('[LiveChat] Socket error:', error);
      this.emit('error', error);
    });
  }

  /**
   * Join a trip chat room
   */
  async joinTrip(tripId: string): Promise<void> {
    if (!this.socket?.connected) {
      throw new Error('Socket not connected');
    }

    this.socket.emit('join_trip', {
      trip_id: tripId,
      user_id: this.currentUserId,
      user_type: this.currentUserType,
    });

    console.log('[LiveChat] Joined trip:', tripId);
  }

  /**
   * Leave a trip chat room
   */
  async leaveTrip(tripId: string): Promise<void> {
    if (!this.socket?.connected) return;

    this.socket.emit('leave_trip', {
      trip_id: tripId,
      user_id: this.currentUserId,
    });

    console.log('[LiveChat] Left trip:', tripId);
  }

  /**
   * Send a text message
   */
  async sendMessage(
    tripId: string,
    message: string,
    recipientId: string
  ): Promise<ChatMessage> {
    if (!this.socket?.connected) {
      throw new Error('Socket not connected');
    }

    const chatMessage: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      trip_id: tripId,
      sender_id: this.currentUserId!,
      sender_type: this.currentUserType!,
      sender_name: 'You', // Replace with actual name
      message,
      timestamp: Date.now(),
      read: false,
      type: 'text',
    };

    this.socket.emit('send_message', {
      ...chatMessage,
      recipient_id: recipientId,
    });

    // Also save to database via API
    try {
      await this.saveMessageToDatabase(chatMessage);
    } catch (error) {
      console.error('[LiveChat] Failed to save message:', error);
    }

    return chatMessage;
  }

  /**
   * Send image message
   */
  async sendImage(
    tripId: string,
    imageUrl: string,
    recipientId: string
  ): Promise<ChatMessage> {
    if (!this.socket?.connected) {
      throw new Error('Socket not connected');
    }

    const chatMessage: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      trip_id: tripId,
      sender_id: this.currentUserId!,
      sender_type: this.currentUserType!,
      sender_name: 'You',
      message: '[Image]',
      timestamp: Date.now(),
      read: false,
      type: 'image',
      metadata: { image_url: imageUrl },
    };

    this.socket.emit('send_message', {
      ...chatMessage,
      recipient_id: recipientId,
    });

    await this.saveMessageToDatabase(chatMessage);

    return chatMessage;
  }

  /**
   * Send location
   */
  async sendLocation(
    tripId: string,
    location: { lat: number; lng: number },
    recipientId: string
  ): Promise<ChatMessage> {
    if (!this.socket?.connected) {
      throw new Error('Socket not connected');
    }

    const chatMessage: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      trip_id: tripId,
      sender_id: this.currentUserId!,
      sender_type: this.currentUserType!,
      sender_name: 'You',
      message: '[Location]',
      timestamp: Date.now(),
      read: false,
      type: 'location',
      metadata: { location },
    };

    this.socket.emit('send_message', {
      ...chatMessage,
      recipient_id: recipientId,
    });

    await this.saveMessageToDatabase(chatMessage);

    return chatMessage;
  }

  /**
   * Send typing indicator
   */
  sendTyping(tripId: string, isTyping: boolean): void {
    if (!this.socket?.connected) return;

    this.socket.emit('typing', {
      trip_id: tripId,
      user_id: this.currentUserId,
      user_name: 'You',
      is_typing: isTyping,
    });
  }

  /**
   * Mark message as read
   */
  async markAsRead(messageId: string): Promise<void> {
    if (!this.socket?.connected) return;

    this.socket.emit('mark_read', {
      message_id: messageId,
      reader_id: this.currentUserId,
    });

    // Update in database
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071/messages/${messageId}/read`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
      });
    } catch (error) {
      console.error('[LiveChat] Failed to mark as read:', error);
    }
  }

  /**
   * Get message history
   */
  async getMessageHistory(tripId: string, limit = 50): Promise<ChatMessage[]> {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071/messages?trip_id=${tripId}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) throw new Error('Failed to fetch messages');

      const data = await response.json();
      return data.messages || [];
    } catch (error) {
      console.error('[LiveChat] Failed to get message history:', error);
      return [];
    }
  }

  /**
   * Save message to database
   */
  private async saveMessageToDatabase(message: ChatMessage): Promise<void> {
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-0b1f4071/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(message),
      });
    } catch (error) {
      console.error('[LiveChat] Failed to save message:', error);
      throw error;
    }
  }

  /**
   * Subscribe to events
   */
  on(event: string, callback: Function): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    // Return unsubscribe function
    return () => {
      this.listeners.get(event)?.delete(callback);
    };
  }

  /**
   * Emit event to listeners
   */
  private emit(event: string, data: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  /**
   * Disconnect
   */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.listeners.clear();
    console.log('[LiveChat] Disconnected');
  }

  /**
   * Check connection status
   */
  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const liveChatService = new LiveChatService();
