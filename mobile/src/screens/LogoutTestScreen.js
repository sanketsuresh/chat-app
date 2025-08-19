import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

const LogoutTestScreen = () => {
  const { logout } = useAuth();

  const handleTestLogout = async () => {
    console.log('🧪 Test logout clicked');
    try {
      await logout();
      console.log('🧪 Test logout completed');
    } catch (error) {
      console.error('🧪 Test logout error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Logout Test</Text>
      <TouchableOpacity style={styles.button} onPress={handleTestLogout}>
        <Text style={styles.buttonText}>Test Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#667eea',
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LogoutTestScreen;
