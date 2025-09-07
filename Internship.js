const mongoose = require('mongoose');

const InternshipSchema = new mongoose.Schema({
  title: String,
  company: String,
  description: String,
  location: String,
  stipend: String,
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Internship', InternshipSchema);
