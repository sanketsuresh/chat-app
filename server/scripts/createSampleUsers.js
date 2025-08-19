const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const sampleUsers = [
  {
    username: 'alice_demo',
    email: 'alice@demo.com',
    password: 'password123'
  },
  {
    username: 'bob_demo',
    email: 'bob@demo.com', 
    password: 'password123'
  },
  {
    username: 'charlie_demo',
    email: 'charlie@demo.com',
    password: 'password123'
  },
  {
    username: 'diana_demo',
    email: 'diana@demo.com',
    password: 'password123'
  },
  {
    username: 'john_demo',
    email: 'john@demo.com',
    password: 'password123'
  }
];

async function createSampleUsers() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    console.log('🧹 Cleaning existing demo users...');
    await User.deleteMany({ username: { $regex: '_demo$' } });

    console.log('👥 Creating sample users...');
    for (const userData of sampleUsers) {
      const existingUser = await User.findOne({
        $or: [{ email: userData.email }, { username: userData.username }]
      });

      if (!existingUser) {
        const user = new User(userData);
        await user.save();
        console.log(`✅ Created user: ${userData.username} (${userData.email})`);
      } else {
        console.log(`⚠️  User ${userData.username} already exists`);
      }
    }

    console.log('\n🎉 Sample users created successfully!');
    console.log('\n📋 Demo Credentials (Use any of these to login):');
    sampleUsers.forEach(user => {
      console.log(`   Email: ${user.email} | Password: ${user.password}`);
    });

    console.log('\n💡 Quick Test:');
    console.log('   1. Register a new account or login with demo credentials');
    console.log('   2. You will see other users in the home screen');
    console.log('   3. Click on any user to start chatting');
    console.log('   4. Open another device/browser and login with different credentials to test real-time chat');

    await mongoose.connection.close();
    console.log('\n🔚 Database connection closed');
  } catch (error) {
    console.error('❌ Error creating sample users:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  createSampleUsers();
}

module.exports = createSampleUsers;
