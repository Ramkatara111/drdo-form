// controllers/adminController.js
const Admin = require('../models/Admin');
const Application = require('../models/Application');

// @desc    Login admin
// @route   POST /api/admin/login
const loginAdmin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const admin = await Admin.findOne({ username });
    if (admin && (await admin.matchPassword(password))) {
      res.json({
        success: true,
        message: 'Admin login successful',
        token: process.env.ADMIN_SECRET_TOKEN,
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Change admin password
// @route   POST /api/admin/change-password
// @access  Private (Admin)
const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  try {
    // In our simple case, we know the admin's username from the .env file
    const admin = await Admin.findOne({ username: process.env.ADMIN_USERNAME });
    if (!admin) {
        return res.status(404).json({ success: false, message: 'Admin user not found.' });
    }

    const isMatch = await admin.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Incorrect current password.' });
    }

    admin.password = newPassword; // The pre-save hook will hash this
    await admin.save();
    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get all applications
// @route   GET /api/admin/applications
// @access  Private (Admin)
const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: applications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};



// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private (Admin)
const getDashboardStats = async (req, res) => {
  try {
    // We'll run multiple queries in parallel for efficiency
    const [
      totalApplicants,
      applicationsByPosition,
      applicationsByQualification,
    ] = await Promise.all([
      // 1. Get total count
      Application.countDocuments(),
      // 2. Group by position applied for
      Application.aggregate([
        { $group: { _id: '$positionAppliedFor', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      // 3. Group by highest qualification
      Application.aggregate([
        { $group: { _id: '$highestQualification', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        totalApplicants,
        applicationsByPosition,
        applicationsByQualification,
      },
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};




module.exports = {
  loginAdmin,
  getAllApplications,
  getDashboardStats,
  changePassword
};