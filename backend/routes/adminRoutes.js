// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { loginAdmin, getAllApplications, getDashboardStats, changePassword } = require('../controllers/adminController');
const { adminAuth } = require('../middleware/authMiddleware');

// Public route for admin login
router.post('/login', loginAdmin);
router.post('/change-password', adminAuth, changePassword);
// Protected routes - require valid token
router.get('/applications', adminAuth, getAllApplications);
router.get('/stats', adminAuth, getDashboardStats);

module.exports = router;