const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sweet-shop');
    console.log('Connected to MongoDB');

    const email = process.argv[2];
    if (!email) {
      console.log('Usage: node createAdmin.js <email>');
      process.exit(1);
    }

    const user = await User.findOne({ email });
    if (!user) {
      console.log(`User with email ${email} not found. Please register first.`);
      process.exit(1);
    }

    user.role = 'admin';
    await user.save();
    console.log(`User ${user.username} (${user.email}) is now an admin!`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createAdmin();

