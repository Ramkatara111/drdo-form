// backend/controllers/applicationController.js (UPDATED)

const Application = require('../models/Application');

const submitApplication = async (req, res) => {
  try {
    const applicationData = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Photograph is required.' });
    }

    // THE FIX: Use the environment variable to build a secure URL
    const photographUrl = `${process.env.BACKEND_PUBLIC_URL}/uploads/${req.file.filename}`;
    
    const workExperience = JSON.parse(applicationData.workExperience);

    const newApplication = new Application({
      ...applicationData,
      workExperience: workExperience,
      photographUrl: photographUrl, // Save the correct, secure URL
    });

    await newApplication.save();

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      data: newApplication,
    });
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error: Could not submit application.',
      error: error.message,
    });
  }
};

module.exports = {
  submitApplication,
};