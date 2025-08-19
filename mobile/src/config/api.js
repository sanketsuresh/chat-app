import Constants from 'expo-constants';

// API Configuration
// Use your computer's IP address for mobile development
// Replace 192.168.1.16 with your actual local IP address if different
export const API_BASE_URL = __DEV__ 
  ? 'http://192.168.1.16:3000'  // Development - use computer's IP address
  : 'https://your-production-api.com';  // Production

export const SOCKET_URL = API_BASE_URL;

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me'
  },
  USERS: '/users',
  CONVERSATIONS: '/conversations'
};

// Default headers
export const getAuthHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
});
