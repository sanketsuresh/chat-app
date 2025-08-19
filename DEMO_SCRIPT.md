# 🎬 Chat App Demo Script

A step-by-step guide to demonstrate all features of the real-time chat application.

## 🚀 Pre-Demo Setup (5 minutes)

### 1. Environment Check
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Check server status  
curl http://localhost:3000/health

# Verify current directory
pwd  # Should be in /home/sanket/Downloads/chat-app
```

### 2. Create Fresh Demo Data
```bash
cd server
node scripts/createSampleUsers.js
```

### 3. Start Applications (if not already running)
```bash
# Terminal 1: Backend
cd server && npm start

# Terminal 2: Mobile App  
cd mobile && npm start
```

## 📱 Demo Flow (8-10 minutes total)

### PART 1: Introduction & Setup (1 minute)
**Script:** *"Today I'll demonstrate a complete real-time chat application built with React Native and Node.js. This app includes JWT authentication, real-time messaging, typing indicators, and online status tracking."*

**Actions:**
- Show project structure briefly
- Show server running at localhost:3000

### PART 2: User Registration (1.5 minutes)  
**Script:** *"First, let's register two users to test the chat functionality."*

**Device 1 Actions:**
- Open mobile app
- Click "Sign Up"
- Fill form:
  - Username: `demo_alice`
  - Email: `alice.demo@test.com`
  - Password: `password123`
  - Confirm Password: `password123`
- Click "Sign Up"
- Show successful registration → auto-login → home screen

**Device 2 Actions:**
- Open mobile app (different device/simulator)
- Click "Sign Up"  
- Fill form:
  - Username: `demo_bob`
  - Email: `bob.demo@test.com`
  - Password: `password123`
- Click "Sign Up"

### PART 3: Home Screen Features (1 minute)
**Script:** *"After login, users see a home screen with all available users. Notice the online indicators and user avatars."*

**Actions:**
- **Alice's device:** Show home screen with user list
- Point out:
  - Bob is online (green indicator)
  - Demo users from sample data
  - User avatars with initials
  - "No messages yet" status
- **Bob's device:** Show same view with Alice online
- Demonstrate pull-to-refresh

### PART 4: Real-Time Messaging (3 minutes)
**Script:** *"Now let's test the core feature - real-time messaging between users."*

**Phase A: Start Conversation**
- **Alice:** Tap on "demo_bob" 
- Show chat screen opens with Bob's name in header
- Show "Online" status in header

**Phase B: Send Messages**
- **Alice:** Type and send: "Hey Bob! 👋"
- **Bob:** Show message appears instantly in real-time
- **Bob:** Reply: "Hi Alice! How are you doing?"
- **Alice:** Show Bob's reply appears instantly
- **Alice:** Send: "This real-time chat is amazing! 🚀"

**Phase C: Message Status**
- Point out message status indicators:
  - ✓ (sent)
  - ✓✓ (delivered) 
  - ✓✓ (green = read)

### PART 5: Advanced Features (2 minutes)
**Script:** *"The app includes several advanced features that enhance the user experience."*

**Typing Indicators:**
- **Alice:** Start typing (don't send)
- **Bob:** Show "Alice is typing..." appears
- **Alice:** Stop typing
- **Bob:** Show typing indicator disappears
- **Bob:** Type and send: "I can see when you're typing!"

**Read Receipts:**
- **Alice:** Send: "Can you see my read receipts?"
- **Bob:** Open chat (if not already)
- **Alice:** Watch ✓✓ turn green (read status)
- **Bob:** Reply: "Yes! I can see when you read my messages"

**Message History:**
- Send several more messages back and forth
- Scroll up/down in chat to show message persistence
- Show timestamps on messages

### PART 6: Online/Offline Status (1.5 minutes)
**Script:** *"Users can see real-time online and offline status of other users."*

**Actions:**
- **Alice:** Go back to home screen
- **Bob:** Close app completely (force close)
- **Alice:** Watch Bob's status change from "Online" to "Offline" with timestamp
- **Bob:** Reopen app and login
- **Alice:** Watch Bob's status change back to "Online"
- **Alice:** Go back to chat with Bob
- Show header status changed to "Online"

### PART 7: Multiple Conversations (1 minute)
**Script:** *"Users can maintain multiple conversations simultaneously."*

**Actions:**
- **Alice:** Go to home screen
- **Alice:** Start chat with "alice_demo" (sample user)
- Send message: "Hello from the demo!"
- Go back to home screen
- Show multiple conversations listed
- Show last message previews
- Switch between Bob and Alice conversations

### PART 8: Demo Login with Sample Data (30 seconds)
**Script:** *"The app comes with pre-created sample users for easy testing."*

**Actions:**
- **Show login screen**
- Login with: `alice@demo.com` / `password123`
- Show home screen with other demo users
- Point out existing conversations/users

## 📋 Key Features Demonstrated

✅ **Authentication**
- User registration with validation
- Automatic login after registration
- JWT token-based auth

✅ **Real-Time Messaging**
- Instant message delivery
- Message persistence
- Conversation management

✅ **User Interface**
- Clean, modern design
- Intuitive navigation
- Responsive layout

✅ **Advanced Features**
- Typing indicators
- Online/offline status
- Message read receipts
- Pull-to-refresh

✅ **User Experience**
- Smooth animations
- Error handling
- Loading states

## 🔧 Troubleshooting During Demo

### If Socket Connection Fails:
```bash
# Check server is running
curl http://localhost:3000

# Restart server if needed
cd server && npm start
```

### If Mobile App Crashes:
```bash
# Clear Expo cache
expo start -c

# Restart with clean cache
npm start -- --clear
```

### If MongoDB Issues:
```bash
# Restart MongoDB
sudo systemctl restart mongod

# Check status
sudo systemctl status mongod
```

## 📝 Demo Checklist

**Before Demo:**
- [ ] MongoDB running
- [ ] Server running on port 3000
- [ ] Mobile app started
- [ ] Sample users created
- [ ] Two devices/simulators ready

**During Demo:**
- [ ] Registration flow
- [ ] Real-time messaging
- [ ] Typing indicators
- [ ] Online/offline status
- [ ] Read receipts
- [ ] Multiple conversations

**Key Points to Mention:**
- [ ] Built with React Native + Node.js
- [ ] Socket.IO for real-time features
- [ ] MongoDB for data persistence
- [ ] JWT authentication
- [ ] Production-ready code
- [ ] Mobile-first design

## 🎯 Closing Statement

*"This demonstrates a complete, production-ready real-time chat application. The code includes proper error handling, authentication, and all the features users expect from modern messaging apps. The architecture is scalable and can be extended with additional features like group chat, file sharing, and push notifications."*

---

**Demo Duration:** ~8-10 minutes total
**Preparation Time:** ~5 minutes
