// routes/applicationRoutes.js (REVISED)
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { submitApplication } = require('../controllers/applicationController');

// Configure Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Make sure this 'uploads' directory exists
  },
  filename: function (req, file, cb) {
    // Create a unique filename to avoid overwrites
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + '.' + file.mimetype.split('/')[1]);
  }
});

const upload = multer({ storage: storage });

// Apply the multer middleware to the route. 
// 'photograph' is the field name we'll use in the FormData on the frontend.
router.post('/submit', upload.single('photograph'), submitApplication);

module.exports = router;