import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/apiService';
import socketService from '../services/socketService';

const ChatScreen = ({ route, navigation }) => {
  const { user: otherUser, conversationId } = route.params;
  const { user: currentUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [otherUserTyping, setOtherUserTyping] = useState(false);
  const flatListRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    navigation.setOptions({
      title: otherUser.username,
      headerRight: () => (
        <View style={styles.headerRight}>
          <Text style={[styles.statusText, otherUser.isOnline && styles.onlineText]}>
            {otherUser.isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      ),
    });

    loadMessages();
    setupSocketListeners();

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  const setupSocketListeners = () => {
    const unsubscribeMessage = socketService.onMessage((type, data) => {
      if (type === 'new' && data.message.sender._id === otherUser.id) {
        setMessages(prev => [...prev, data.message]);
        scrollToBottom();
        // Mark message as read
        socketService.markMessageAsRead(data.message._id, data.message.sender._id);
      } else if (type === 'sent') {
        setMessages(prev => [...prev, data.message]);
        scrollToBottom();
      } else if (type === 'read' && data.readBy === otherUser.id) {
        setMessages(prev => 
          prev.map(msg => 
            msg._id === data.messageId 
              ? { ...msg, status: 'read', readAt: data.readAt }
              : msg
          )
        );
      }
    });

    const unsubscribeTyping = socketService.onTyping((type, data) => {
      if (data.userId === otherUser.id) {
        setOtherUserTyping(type === 'start');
      }
    });

    return () => {
      unsubscribeMessage();
      unsubscribeTyping();
    };
  };

  const loadMessages = async () => {
    try {
      const response = await apiService.getMessages(conversationId);
      setMessages(response.messages);
      setTimeout(scrollToBottom, 100);
    } catch (error) {
      Alert.alert('Error', 'Failed to load messages');
      console.error('Load messages error:', error);
    }
  };

  const scrollToBottom = () => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;

    try {
      console.log('Sending message:', {
        receiverId: otherUser.id,
        content: inputText.trim(),
        conversationId,
        socketConnected: socketService.getConnectionStatus()
      });
      
      socketService.sendMessage(otherUser.id, inputText.trim(), conversationId);
      setInputText('');
      stopTyping();
    } catch (error) {
      Alert.alert('Error', 'Failed to send message: ' + error.message);
      console.error('Send message error:', error);
    }
  };

  const handleInputChange = (text) => {
    setInputText(text);
    
    if (text.trim() && !isTyping) {
      startTyping();
    } else if (!text.trim() && isTyping) {
      stopTyping();
    }

    // Reset typing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    if (text.trim()) {
      typingTimeoutRef.current = setTimeout(() => {
        stopTyping();
      }, 2000);
    }
  };

  const startTyping = () => {
    if (!isTyping) {
      setIsTyping(true);
      socketService.startTyping(otherUser.id);
    }
  };

  const stopTyping = () => {
    if (isTyping) {
      setIsTyping(false);
      socketService.stopTyping(otherUser.id);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = ({ item }) => {
    const isOwnMessage = item.sender._id === currentUser.id;
    
    return (
      <View style={[
        styles.messageContainer,
        isOwnMessage ? styles.ownMessage : styles.otherMessage
      ]}>
        <View style={[
          styles.messageBubble,
          isOwnMessage ? styles.ownBubble : styles.otherBubble
        ]}>
          <Text style={[
            styles.messageText,
            isOwnMessage ? styles.ownMessageText : styles.otherMessageText
          ]}>
            {item.content}
          </Text>
        </View>
        <View style={styles.messageInfo}>
          <Text style={styles.timeText}>{formatTime(item.createdAt)}</Text>
          {isOwnMessage && (
            <Text style={[
              styles.statusText,
              item.status === 'read' && styles.readStatus
            ]}>
              {item.status === 'sent' ? '✓' : item.status === 'delivered' ? '✓✓' : '✓✓'}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item._id}
        renderItem={renderMessage}
        style={styles.messagesList}
        onContentSizeChange={scrollToBottom}
        onLayout={scrollToBottom}
      />
      
      {otherUserTyping && (
        <View style={styles.typingIndicator}>
          <Text style={styles.typingText}>{otherUser.username} is typing...</Text>
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputText}
          onChangeText={handleInputChange}
          placeholder="Type a message..."
          multiline
          maxLength={1000}
        />
        <TouchableOpacity
          style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
          onPress={sendMessage}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerRight: {
    marginRight: 15,
  },
  statusText: {
    fontSize: 12,
    color: '#999',
  },
  onlineText: {
    color: '#4CAF50',
  },
  messagesList: {
    flex: 1,
    padding: 10,
  },
  messageContainer: {
    marginVertical: 5,
    maxWidth: '80%',
  },
  ownMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    padding: 12,
    borderRadius: 18,
    maxWidth: '100%',
  },
  ownBubble: {
    backgroundColor: '#667eea',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
  },
  ownMessageText: {
    color: 'white',
  },
  otherMessageText: {
    color: '#333',
  },
  messageInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  timeText: {
    fontSize: 11,
    color: '#999',
    marginRight: 4,
  },
  readStatus: {
    color: '#4CAF50',
  },
  typingIndicator: {
    padding: 10,
    paddingLeft: 20,
  },
  typingText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#667eea',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ChatScreen;
