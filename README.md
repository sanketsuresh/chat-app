# 💬 Real-Time Chat App

A full-stack real-time 1:1 chat application built with **React Native (Expo)** frontend and **Node.js + Express + Socket.IO** backend, using **MongoDB** for data persistence.

## 🚀 Features

### Backend Features
- ✅ JWT Authentication (Register/Login)
- ✅ RESTful API endpoints
- ✅ Real-time messaging with Socket.IO
- ✅ User online/offline status
- ✅ Typing indicators
- ✅ Message delivery & read receipts
- ✅ Conversation management
- ✅ MongoDB with Mongoose ODM

### Frontend Features
- ✅ Beautiful authentication screens
- ✅ Users list with online status
- ✅ Real-time chat interface
- ✅ Typing indicators
- ✅ Message status indicators
- ✅ Responsive design
- ✅ Pull-to-refresh functionality

## 📱 Screenshots

The app includes:
- **Login/Register screens** with gradient backgrounds
- **Home screen** showing users list with online status and last messages
- **Chat screen** with real-time messaging, typing indicators, and read receipts

## 🏗️ Project Structure

```
chat-app/
├── server/                 # Node.js backend
│   ├── models/            # Mongoose models
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Conversation.js
│   ├── routes/            # Express routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── conversations.js
│   ├── middleware/        # Custom middleware
│   │   └── auth.js
│   ├── socket/           # Socket.IO handlers
│   │   └── socketHandlers.js
│   ├── scripts/          # Utility scripts
│   │   └── createSampleUsers.js
│   ├── server.js         # Main server file
│   ├── package.json
│   └── .env
│
└── mobile/               # React Native frontend
    ├── src/
    │   ├── screens/      # App screens
    │   │   ├── LoginScreen.js
    │   │   ├── RegisterScreen.js
    │   │   ├── HomeScreen.js
    │   │   └── ChatScreen.js
    │   ├── navigation/   # Navigation setup
    │   │   └── AppNavigator.js
    │   ├── context/      # React context
    │   │   └── AuthContext.js
    │   ├── services/     # API services
    │   │   ├── authService.js
    │   │   ├── apiService.js
    │   │   └── socketService.js
    │   └── config/       # Configuration
    │       └── api.js
    ├── App.js
    └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- Expo CLI (`npm install -g expo-cli`)
- React Native development environment

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd chat-app
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Environment setup (already configured)
# The .env file contains:
# PORT=3000
# MONGODB_URI=mongodb://localhost:27017/chatapp
# JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
# NODE_ENV=development

# Create sample users (optional)
node scripts/createSampleUsers.js

# Start the server
npm start
# or for development with auto-restart:
npm run dev
```

The server will start on `http://localhost:3000`

### 3. Frontend Setup

```bash
# Navigate to mobile directory (from project root)
cd mobile

# Install dependencies
npm install

# Update API configuration if needed
# Edit src/config/api.js to match your server IP/URL

# Start the Expo development server
npm start

# Choose your platform:
# - Press 'a' for Android
# - Press 'i' for iOS
# - Scan QR code with Expo Go app
```

### 4. Database Setup

Make sure MongoDB is running:

```bash
# For Ubuntu/Linux:
sudo systemctl start mongod
sudo systemctl status mongod

# For macOS with Homebrew:
brew services start mongodb/brew/mongodb-community

# For Windows:
net start MongoDB
```

## 🧪 Testing the Application

### Demo Credentials
After running `node scripts/createSampleUsers.js`, you can use these accounts:

| Email | Password |
|-------|----------|
| alice@demo.com | password123 |
| bob@demo.com | password123 |
| charlie@demo.com | password123 |
| diana@demo.com | password123 |
| john@demo.com | password123 |

### Testing Steps

1. **Registration/Login Test:**
   - Register a new account or login with demo credentials
   - Verify JWT token storage and authentication flow

2. **Real-time Messaging Test:**
   - Login with two different accounts on different devices/browsers
   - Send messages between users
   - Verify real-time message delivery

3. **Feature Testing:**
   - Test typing indicators
   - Test online/offline status
   - Test message read receipts
   - Test conversation persistence

## 🔌 API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login  
- `POST /auth/logout` - User logout
- `GET /auth/me` - Get current user profile

### Users
- `GET /users` - Get all users (excluding current user)
- `GET /users/:id` - Get user by ID

### Conversations
- `POST /conversations` - Create conversation
- `GET /conversations/:id/messages` - Get messages

### Health
- `GET /` - API info
- `GET /health` - Health check

## 🔌 Socket.IO Events

### Client to Server
- `message:send` - Send a message
- `typing:start` - Start typing indicator
- `typing:stop` - Stop typing indicator  
- `message:read` - Mark message as read

### Server to Client
- `message:new` - New message received
- `message:sent` - Message sent confirmation
- `message:read` - Message read receipt
- `typing:start` - User started typing
- `typing:stop` - User stopped typing
- `user:online` - User came online
- `user:offline` - User went offline

## 🎬 Video Demo Script

Follow this script to record a comprehensive demo:

### 1. **Introduction** (30 seconds)
```
"Welcome to our real-time chat application built with React Native and Node.js. 
Let me show you the complete functionality."
```

### 2. **Backend Demo** (30 seconds)
```
# Show server running
curl http://localhost:3000
# Show sample data creation
node scripts/createSampleUsers.js
```

### 3. **Registration Flow** (45 seconds)
```
"First, let's register a new user account."
- Open the app
- Navigate to Register screen
- Fill in: username=demo_user, email=demo@test.com, password=password123
- Click "Sign Up"
- Show successful registration and automatic login
```

### 4. **Home Screen Features** (30 seconds)
```
"After login, we see the home screen with a list of all users."
- Show users list with avatars
- Point out online/offline indicators
- Show last message previews
- Demonstrate pull-to-refresh
```

### 5. **Chat Functionality** (90 seconds)
```
"Now let's test the real-time chat functionality."
- Click on a user (e.g., alice@demo.com)
- Send several messages: "Hello!", "How are you?", "This is a real-time chat!"
- Show message delivery status (✓ sent, ✓✓ delivered)
- Switch to another device/browser
- Login as alice@demo.com (password: password123)
- Show messages appearing in real-time
- Reply from Alice: "Hello back! This is amazing!"
- Show read receipts (✓✓ turning green)
```

### 6. **Typing Indicators** (30 seconds)
```
"The app includes typing indicators for better user experience."
- Start typing on one device
- Show "Alice is typing..." indicator on the other device
- Stop typing and show indicator disappears
```

### 7. **Online Status** (30 seconds)
```
"Users can see real-time online/offline status."
- Close app on one device
- Show user goes offline on the other device
- Reopen app, show user comes back online
```

### 8. **Conclusion** (15 seconds)
```
"This demonstrates a complete real-time chat application with all modern messaging features. 
The code is production-ready and includes proper error handling and authentication."
```

## 🔧 Configuration

### Environment Variables (server/.env)
```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/chatapp
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
FRONTEND_URL=http://localhost:8081
```

### API Configuration (mobile/src/config/api.js)
```javascript
export const API_BASE_URL = __DEV__ 
  ? 'http://192.168.1.16:3000'  // Your computer's IP
  : 'https://your-production-api.com';
```

**Important:** Update the IP address in `mobile/src/config/api.js` to match your computer's local IP address for mobile testing.

## 🚀 Production Deployment

### Backend Deployment
1. Set up MongoDB Atlas or cloud MongoDB instance
2. Update `MONGODB_URI` in environment variables
3. Generate secure `JWT_SECRET`
4. Deploy to services like Heroku, Vercel, or AWS

### Frontend Deployment
1. Update `API_BASE_URL` to production URL
2. Build APK: `expo build:android`
3. Build IPA: `expo build:ios`
4. Publish to app stores

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎯 Future Enhancements

- [ ] Group chat functionality  
- [ ] File/image sharing
- [ ] Push notifications
- [ ] Message encryption
- [ ] User profiles and avatars
- [ ] Message search functionality
- [ ] Dark mode support

---

**Built with ❤️ using React Native, Node.js, Express, Socket.IO, and MongoDB**
