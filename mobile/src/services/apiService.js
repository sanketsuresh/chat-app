import { API_BASE_URL, API_ENDPOINTS, getAuthHeaders } from '../config/api';
import authService from './authService';

class ApiService {
  async request(endpoint, options = {}) {
    const token = authService.getToken();
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // User endpoints
  async getUsers() {
    return this.request(API_ENDPOINTS.USERS);
  }

  async getUserById(userId) {
    return this.request(`${API_ENDPOINTS.USERS}/${userId}`);
  }

  // Conversation endpoints
  async createConversation(participantId) {
    return this.request(API_ENDPOINTS.CONVERSATIONS, {
      method: 'POST',
      body: JSON.stringify({ participantId }),
    });
  }

  async getMessages(conversationId, page = 1, limit = 50) {
    return this.request(
      `${API_ENDPOINTS.CONVERSATIONS}/${conversationId}/messages?page=${page}&limit=${limit}`
    );
  }
}

export default new ApiService();
