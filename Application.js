const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship' },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  coverLetter: String,
  resumeLink: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', ApplicationSchema);
