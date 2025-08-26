// models/Application.js (REVISED)
const mongoose = require('mongoose');

const WorkExperienceSchema = new mongoose.Schema({
  organization: { type: String },
  post: { type: String },
  location: { type: String },
  fromDate: { type: String },
  toDate: { type: String },
  duties: { type: String },
});

const ApplicationSchema = new mongoose.Schema({
  // Personal Information
  fullName: { type: String, required: true },
  fatherName: { type: String, required: true },
  motherName: { type: String, required: true },
  gender: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  
  // CORRECTED: Two distinct fields for the two dropdowns
  positionAppliedFor: { type: String, required: true },
  casteCategory: { type: String, required: true },

  // NEW: Field for the uploaded photograph path
  photographUrl: { type: String, required: true },

  // Contact Information
  addressLine1: { type: String, required: true },
  addressLine2: { type: String },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pinCode: { type: String, required: true },
  mobile: { type: String, required: true },
  landline: { type: String },
  email: { type: String, required: true },

  // Educational Qualifications
  highestQualification: { type: String, required: true },
  degree: { type: String, required: true },
  subject: { type: String, required: true },
  boardUniversity: { type: String, required: true },
  yearOfPassing: { type: String, required: true },
  percentage: { type: String, required: true },

  // Test Qualifications
  testQualified: { type: String, required: true },
  netGateYear: { type: String },

  // Work Experience
  totalExperience: { type: String, required: true },
  workExperience: [WorkExperienceSchema],
  
  // These were correctly in the initial state, keeping them is good practice.
  discipline: { type: String },
}, {
  timestamps: true 
});

module.exports = mongoose.model('Application', ApplicationSchema);