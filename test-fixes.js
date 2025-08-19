#!/usr/bin/env node

// Quick test script to verify API functionality
const axios = require('axios');

const API_BASE = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testing Chat App API...\n');

  try {
    // Test 1: Health check
    console.log('1. Testing health endpoint...');
    const health = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check passed:', health.data);

    // Test 2: Register a test user
    console.log('\n2. Testing user registration...');
    const registerData = {
      username: 'testuser_' + Date.now(),
      email: 'test_' + Date.now() + '@example.com',
      password: 'password123'
    };

    const registerResponse = await axios.post(`${API_BASE}/auth/register`, registerData);
    console.log('✅ Registration successful:', registerResponse.data.user.username);
    
    const token = registerResponse.data.token;

    // Test 3: Get users list
    console.log('\n3. Testing users endpoint...');
    const usersResponse = await axios.get(`${API_BASE}/users`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`✅ Found ${usersResponse.data.users.length} users`);

    // Test 4: Create conversation
    if (usersResponse.data.users.length > 0) {
      console.log('\n4. Testing conversation creation...');
      const firstUser = usersResponse.data.users[0];
      const convResponse = await axios.post(`${API_BASE}/conversations`, {
        participantId: firstUser._id
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('✅ Conversation created:', convResponse.data.conversation._id);
    }

    console.log('\n🎉 All API tests passed! The fixes are working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testAPI();
