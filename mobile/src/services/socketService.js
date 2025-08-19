import io from 'socket.io-client';
import { SOCKET_URL } from '../config/api';
import authService from './authService';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.messageCallbacks = [];
    this.typingCallbacks = [];
    this.statusCallbacks = [];
  }

  connect() {
    const token = authService.getToken();
    if (!token) {
      console.error('No token available for socket connection');
      return;
    }

    this.socket = io(SOCKET_URL, {
      auth: {
        token: token
      },
      transports: ['websocket', 'polling'],
      upgrade: true,
      rememberUpgrade: true
    });

    console.log('Attempting to connect to:', SOCKET_URL);

    this.socket.on('connect', () => {
      console.log('Socket connected');
      this.isConnected = true;
      this.notifyStatusCallbacks('connected');
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
      this.isConnected = false;
      this.notifyStatusCallbacks('disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
      this.notifyStatusCallbacks('error', error);
    });

    // Message events
    this.socket.on('message:new', (data) => {
      this.notifyMessageCallbacks('new', data);
    });

    this.socket.on('message:sent', (data) => {
      this.notifyMessageCallbacks('sent', data);
    });

    this.socket.on('message:read', (data) => {
      this.notifyMessageCallbacks('read', data);
    });

    // Typing events
    this.socket.on('typing:start', (data) => {
      this.notifyTypingCallbacks('start', data);
    });

    this.socket.on('typing:stop', (data) => {
      this.notifyTypingCallbacks('stop', data);
    });

    // User status events
    this.socket.on('user:online', (data) => {
      this.notifyStatusCallbacks('user_online', data);
    });

    this.socket.on('user:offline', (data) => {
      this.notifyStatusCallbacks('user_offline', data);
    });

    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  sendMessage(receiverId, content, conversationId = null) {
    if (!this.isConnected || !this.socket) {
      throw new Error('Socket not connected');
    }

    this.socket.emit('message:send', {
      receiverId,
      content,
      conversationId
    });
  }

  startTyping(receiverId) {
    if (this.isConnected && this.socket) {
      this.socket.emit('typing:start', { receiverId });
    }
  }

  stopTyping(receiverId) {
    if (this.isConnected && this.socket) {
      this.socket.emit('typing:stop', { receiverId });
    }
  }

  markMessageAsRead(messageId, senderId) {
    if (this.isConnected && this.socket) {
      this.socket.emit('message:read', { messageId, senderId });
    }
  }

  // Callback management
  onMessage(callback) {
    this.messageCallbacks.push(callback);
    return () => {
      this.messageCallbacks = this.messageCallbacks.filter(cb => cb !== callback);
    };
  }

  onTyping(callback) {
    this.typingCallbacks.push(callback);
    return () => {
      this.typingCallbacks = this.typingCallbacks.filter(cb => cb !== callback);
    };
  }

  onStatus(callback) {
    this.statusCallbacks.push(callback);
    return () => {
      this.statusCallbacks = this.statusCallbacks.filter(cb => cb !== callback);
    };
  }

  notifyMessageCallbacks(type, data) {
    this.messageCallbacks.forEach(callback => {
      try {
        callback(type, data);
      } catch (error) {
        console.error('Message callback error:', error);
      }
    });
  }

  notifyTypingCallbacks(type, data) {
    this.typingCallbacks.forEach(callback => {
      try {
        callback(type, data);
      } catch (error) {
        console.error('Typing callback error:', error);
      }
    });
  }

  notifyStatusCallbacks(type, data) {
    this.statusCallbacks.forEach(callback => {
      try {
        callback(type, data);
      } catch (error) {
        console.error('Status callback error:', error);
      }
    });
  }

  getConnectionStatus() {
    return this.isConnected;
  }
}

export default new SocketService();
