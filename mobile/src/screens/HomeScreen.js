import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/apiService';
import socketService from '../services/socketService';

const HomeScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const { user, logout } = useAuth();

  useEffect(() => {
    loadUsers();
    setupSocketListeners();
    
    return () => {
      // Cleanup socket listeners
    };
  }, []);

  const setupSocketListeners = () => {
    const unsubscribeStatus = socketService.onStatus((type, data) => {
      if (type === 'user_online') {
        setOnlineUsers(prev => new Set([...prev, data.userId]));
      } else if (type === 'user_offline') {
        setOnlineUsers(prev => {
          const newSet = new Set(prev);
          newSet.delete(data.userId);
          return newSet;
        });
      }
    });

    const unsubscribeMessage = socketService.onMessage((type, data) => {
      if (type === 'new') {
        // Update last message for the sender
        setUsers(prevUsers => 
          prevUsers.map(u => 
            u.id === data.message.sender._id 
              ? { ...u, lastMessage: data.message }
              : u
          )
        );
      }
    });

    return () => {
      unsubscribeStatus();
      unsubscribeMessage();
    };
  };

  const loadUsers = async () => {
    try {
      const response = await apiService.getUsers();
      setUsers(response.users);
      
      // Set initial online status  
      const onlineUserIds = response.users
        .filter(u => u.isOnline)
        .map(u => u._id || u.id);
      setOnlineUsers(new Set(onlineUserIds));
    } catch (error) {
      Alert.alert('Error', 'Failed to load users');
      console.error('Load users error:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    setRefreshing(false);
  };

  const handleUserPress = async (selectedUser) => {
    try {
      console.log('Selected user:', selectedUser);
      // Use _id or id consistently
      const userId = selectedUser._id || selectedUser.id;
      
      // Create or get conversation
      const response = await apiService.createConversation(userId);
      
      navigation.navigate('Chat', {
        user: {
          ...selectedUser,
          id: userId
        },
        conversationId: response.conversation._id,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to start conversation');
      console.error('Create conversation error:', error);
    }
  };

  const handleLogout = async () => {
    console.log('🔴 Logout button clicked');
    
    // Use native confirm for web compatibility
    const confirmed = window?.confirm ? 
      window.confirm('Are you sure you want to logout?') :
      true; // Fallback to direct logout for mobile
    
    if (confirmed) {
      console.log('🔴 Logout confirmed, calling logout function');
      try {
        await logout();
        console.log('🔴 Logout completed successfully');
      } catch (error) {
        console.error('🔴 Logout error:', error);
        // Try Alert as fallback
        Alert.alert('Logout Error', error.message || 'Failed to logout');
      }
    } else {
      console.log('🔴 Logout cancelled');
    }
  };

  const formatLastSeen = (lastSeen) => {
    const now = new Date();
    const lastSeenDate = new Date(lastSeen);
    const diffInMinutes = Math.floor((now - lastSeenDate) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const renderUserItem = ({ item }) => (
    <TouchableOpacity
      style={styles.userItem}
      onPress={() => handleUserPress(item)}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.username.charAt(0).toUpperCase()}
          </Text>
        </View>
        {onlineUsers.has(item._id || item.id) && <View style={styles.onlineIndicator} />}
      </View>
      
      <View style={styles.userInfo}>
        <Text style={styles.username}>{item.username}</Text>
        {item.lastMessage ? (
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage.content}
          </Text>
        ) : (
          <Text style={styles.noMessages}>No messages yet</Text>
        )}
      </View>
      
      <View style={styles.rightSection}>
        <Text style={styles.statusText}>
          {onlineUsers.has(item._id || item.id) ? 'Online' : formatLastSeen(item.lastSeen)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            onPress={() => navigation.navigate('LogoutTest')}
            style={[styles.logoutButton, { marginRight: 10 }]}
          >
            <Text style={styles.logoutText}>Test</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={handleLogout} 
            style={styles.logoutButton}
            activeOpacity={0.7}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item._id || item.id}
        renderItem={renderUserItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={users.length === 0 ? styles.emptyContainer : null}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No users found</Text>
            <Text style={styles.emptySubtext}>Pull down to refresh</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#667eea',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutButton: {
    padding: 8,
    borderWidth: 1,
    borderColor: 'white',
    borderRadius: 5,
    minWidth: 60,
    alignItems: 'center',
  },
  logoutText: {
    color: 'white',
    fontSize: 16,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: 'white',
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  lastMessage: {
    fontSize: 14,
    color: '#666',
  },
  noMessages: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  statusText: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
  },
});

export default HomeScreen;
