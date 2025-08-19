#!/bin/bash

# 🚀 Chat App Startup Script
echo "🚀 Starting Real-Time Chat App..."

# Kill any existing servers
echo "🧹 Cleaning up existing processes..."
pkill -f "node server.js" 2>/dev/null || true
pkill -f "expo start" 2>/dev/null || true
sleep 2

# Start backend server
echo "⚙️  Starting backend server..."
cd /home/sanket/Downloads/chat-app/server
nohup npm start > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "✅ Backend server started (PID: $BACKEND_PID) - http://localhost:3000"

# Wait for backend to start
sleep 3

# Start frontend server
echo "📱 Starting frontend server..."
cd /home/sanket/Downloads/chat-app/mobile
nohup npx expo start --web > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo "✅ Frontend server started (PID: $FRONTEND_PID)"

# Wait for frontend to compile
echo "⏳ Waiting for servers to initialize..."
sleep 10

# Check server status
echo "🔍 Checking server status..."

# Check backend
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Backend server: http://localhost:3000"
else
    echo "❌ Backend server: Not responding"
fi

# Check frontend (try both possible ports)
if curl -s http://localhost:19006 > /dev/null; then
    echo "✅ Frontend server: http://localhost:19006"
elif curl -s http://localhost:8081 > /dev/null; then
    echo "✅ Frontend server: http://localhost:8081"
else
    echo "❌ Frontend server: Not responding"
fi

echo ""
echo "🎉 Chat App is ready!"
echo ""
echo "📱 Open your browser and go to:"
echo "   Frontend App: http://localhost:19006"
echo "   Backend API:  http://localhost:3000"
echo ""
echo "🧪 Demo credentials:"
echo "   Email: alice@demo.com"
echo "   Password: password123"
echo ""
echo "📋 To stop servers:"
echo "   pkill -f 'node server.js'"
echo "   pkill -f 'expo start'"
echo ""
echo "📄 Logs:"
echo "   Backend: tail -f /home/sanket/Downloads/chat-app/backend.log"
echo "   Frontend: tail -f /home/sanket/Downloads/chat-app/frontend.log"
