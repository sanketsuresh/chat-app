# Real-Time 1:1 Chat App

A full-stack real-time chat application built with React Native (Expo) frontend and Node.js backend with Socket.IO for real-time messaging.

## Features

### Backend (Node.js + Express + MongoDB)
- ✅ JWT authentication with `/auth/register` and `/auth/login` endpoints
- ✅ `/users` API to fetch all users
- ✅ `/conversations/:id/messages` to fetch messages between users
- ✅ Socket.IO for real-time chat with events:
  - `message:send` (send message)
  - `message:new` (receive message)
  - `typing:start` | `typing:stop` (typing indicators)
  - `message:read` (read receipts)
- ✅ MongoDB with Mongoose models (User, Message, Conversation)

### Frontend (React Native with Expo)
- ✅ Authentication screens (Register, Login)
- ✅ Home screen showing list of users with last message
- ✅ Chat screen with:
  - Real-time messages
  - Scrollable message list
  - Input box with typing indicator
  - Online/offline status
  - Delivery/read receipts

## Project Structure

```
chat-app/
├── server/                 # Node.js Backend
│   ├── models/            # MongoDB Models
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Conversation.js
│   ├── routes/            # API Routes
│   │   ├── auth.js
│   │   ├── users.js
│   │   └── conversations.js
│   ├── middleware/        # Middleware
│   │   └── auth.js
│   ├── socket/           # Socket.IO Handlers
│   │   └── socketHandlers.js
│   ├── server.js         # Main server file
│   ├── package.json
│   ├── .env
│   └── .env.example
├── mobile/               # React Native Frontend
│   ├── src/
│   │   ├── config/       # API Configuration
│   │   ├── context/      # React Context
│   │   ├── services/     # API & Socket Services
│   │   ├── screens/      # App Screens
│   │   └── navigation/   # Navigation Setup
│   ├── App.js
│   ├── package.json
│   ├── app.json
│   └── babel.config.js
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator or Android Emulator (or physical device with Expo Go)

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Backend setup
cd server
npm install

# Frontend setup
cd ../mobile
npm install
```

### 2. Database Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# macOS with Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb/brew/mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### 3. Environment Configuration

```bash
# In server directory
cp .env.example .env

# Edit .env file with your settings:
PORT=3000
MONGODB_URI=mongodb://localhost:27017/chatapp
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
NODE_ENV=development
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Server will start on http://localhost:3000
```

**Terminal 2 - Frontend:**
```bash
cd mobile
npm start
# Follow Expo instructions to open on device/simulator
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user profile

### Users
- `GET /users` - Get all users (excluding current user)
- `GET /users/:id` - Get user by ID

### Conversations
- `POST /conversations` - Create or get conversation
- `GET /conversations/:id/messages` - Get messages for conversation

### Health Check
- `GET /health` - Server health status

## Socket.IO Events

### Client → Server
- `message:send` - Send a message
- `typing:start` - Start typing indicator
- `typing:stop` - Stop typing indicator
- `message:read` - Mark message as read

### Server → Client
- `message:new` - New message received
- `message:sent` - Message sent confirmation
- `message:read` - Message read receipt
- `typing:start` - User started typing
- `typing:stop` - User stopped typing
- `user:online` - User came online
- `user:offline` - User went offline

## Demo Script for Video Recording

### 1. Registration & Login (2-3 minutes)

```bash
# Terminal 1: Start backend
cd server && npm run dev

# Terminal 2: Start mobile app
cd mobile && npm start
```

**Demo Steps:**
1. Open app on two devices/simulators
2. **Device 1:** Register user "Alice" (alice@test.com)
3. **Device 2:** Register user "Bob" (bob@test.com)
4. Show successful registration and auto-login

### 2. User Discovery (1 minute)
1. **Alice's device:** Show home screen with Bob in user list
2. **Bob's device:** Show home screen with Alice in user list
3. Demonstrate online/offline status indicators

### 3. Real-time Messaging (3-4 minutes)
1. **Alice:** Tap on Bob to start conversation
2. **Alice:** Send message "Hey Bob! 👋"
3. **Bob:** Show real-time message arrival
4. **Bob:** Reply "Hi Alice! How are you?"
5. **Alice:** Show message delivery and read receipts

### 4. Advanced Features (2-3 minutes)
1. **Alice:** Start typing → **Bob:** Show typing indicator
2. **Alice:** Send longer message
3. **Bob:** Reply and show read receipts
4. Demonstrate message history scrolling
5. Show online/offline status changes

### 5. Multiple Conversations (1-2 minutes)
1. Register third user "Charlie" on one device
2. Show multiple conversations in home screen
3. Switch between conversations
4. Show last message preview

## Sample Test Users

You can create these users for testing:

```json
[
  {
    "username": "alice",
    "email": "alice@test.com",
    "password": "password123"
  },
  {
    "username": "bob", 
    "email": "bob@test.com",
    "password": "password123"
  },
  {
    "username": "charlie",
    "email": "charlie@test.com", 
    "password": "password123"
  }
]
```

## Troubleshooting

### Common Issues

**1. Connection Refused Error**
```bash
# Make sure MongoDB is running
brew services start mongodb/brew/mongodb-community

# Check if server is running
curl http://localhost:3000/health
```

**2. Socket Connection Issues**
- Ensure backend is running on port 3000
- Check firewall settings
- Verify API_BASE_URL in mobile/src/config/api.js

**3. Expo/Metro Issues**
```bash
# Clear Expo cache
expo start -c

# Reset Metro cache
npx react-native start --reset-cache
```

**4. MongoDB Connection Issues**
```bash
# Check MongoDB status
brew services list | grep mongodb

# View MongoDB logs
tail -f /usr/local/var/log/mongodb/mongo.log
```

### Development Tips

1. **Hot Reload:** Both backend (nodemon) and frontend (Expo) support hot reload
2. **Debugging:** Use React Native Debugger or browser dev tools
3. **Database:** Use MongoDB Compass for database visualization
4. **API Testing:** Use Postman or curl for API endpoint testing

## Production Deployment

### Backend (Node.js)
- Deploy to Heroku, AWS, or DigitalOcean
- Use MongoDB Atlas for production database
- Set strong JWT_SECRET
- Enable CORS for your domain only

### Frontend (React Native)
- Build with `expo build:android` or `expo build:ios`
- Deploy to Google Play Store / Apple App Store
- Update API_BASE_URL to production server

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License.

---

**Built with ❤️ using React Native, Node.js, Socket.IO, and MongoDB**
