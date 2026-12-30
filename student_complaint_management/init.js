require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const mongoose = require('mongoose');

async function initialize() {
  try {
    await connectDB();
    const admin = await User.findOne({ id: 'ADMIN' });
    if (!admin) {
      const password = process.env.ADMIN_PASSWORD || 'admin123';
      await User.create({
        id: 'ADMIN', name: 'Administrator', role: 'admin',
        pass: await bcrypt.hash(password, 12)
      });
      console.log('Admin account created. Use ADMIN and the configured ADMIN_PASSWORD.');
    } else {
      console.log('Admin account already exists; its password was not changed.');
    }
  } catch (error) {
    console.error('Database initialization failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

initialize();
