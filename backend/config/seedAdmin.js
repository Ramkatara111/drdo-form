// backend/config/seedAdmin.js
const Admin = require('../models/Admin');
const dotenv = require('dotenv');

dotenv.config();

const seedAdminUser = async () => {
  try {
    // Check if an admin user already exists
    const adminExists = await Admin.countDocuments({ username: process.env.ADMIN_USERNAME });

    if (adminExists === 0) {
      console.log('No admin user found. Creating one...');
      const admin = new Admin({
        username: process.env.ADMIN_USERNAME,
        password: process.env.ADMIN_PASSWORD, // The pre-save hook will hash this
      });
      await admin.save();
      console.log('✅ Default admin user has been created.');
    }
  } catch (error) {
    console.error('❌ Error during admin user seeding:', error);
    process.exit(1);
  }
};

module.exports = seedAdminUser;