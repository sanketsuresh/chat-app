import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL, API_ENDPOINTS, getAuthHeaders } from '../config/api';

class AuthService {
  constructor() {
    this.token = null;
    this.user = null;
  }

  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.REGISTER}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      await this.setAuthData(data.token, data.user);
      return data;
    } catch (error) {
      throw error;
    }
  }

  async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGIN}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Login failed');
      }

      await this.setAuthData(data.token, data.user);
      return data;
    } catch (error) {
      throw error;
    }
  }

  async logout() {
    try {
      console.log('🔴 authService: Starting logout, token exists:', !!this.token);
      if (this.token) {
        console.log('🔴 authService: Calling logout API');
        const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGOUT}`, {
          method: 'POST',
          headers: getAuthHeaders(this.token),
        });
        console.log('🔴 authService: Logout API response status:', response.status);
      }
    } catch (error) {
      console.error('🔴 authService: Logout error:', error);
    } finally {
      console.log('🔴 authService: Clearing auth data');
      await this.clearAuthData();
      console.log('🔴 authService: Auth data cleared');
    }
  }

  async getCurrentUser() {
    try {
      if (!this.token) {
        throw new Error('No token available');
      }

      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.ME}`, {
        headers: getAuthHeaders(this.token),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get user');
      }

      this.user = data.user;
      return data.user;
    } catch (error) {
      throw error;
    }
  }

  async setAuthData(token, user) {
    this.token = token;
    this.user = user;
    await AsyncStorage.setItem('token', token);
    await AsyncStorage.setItem('user', JSON.stringify(user));
  }

  async clearAuthData() {
    this.token = null;
    this.user = null;
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
  }

  async loadAuthData() {
    try {
      const token = await AsyncStorage.getItem('token');
      const userStr = await AsyncStorage.getItem('user');
      
      if (token && userStr) {
        this.token = token;
        this.user = JSON.parse(userStr);
        return { token, user: this.user };
      }
      
      return null;
    } catch (error) {
      console.error('Load auth data error:', error);
      return null;
    }
  }

  getToken() {
    return this.token;
  }

  getUser() {
    return this.user;
  }

  isAuthenticated() {
    return !!this.token;
  }
}

export default new AuthService();
