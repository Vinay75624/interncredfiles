const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
const Application = require('../models/Application');

function ensureStudent(req, res, next) {
  if (req.session.user && req.session.user.role === 'Student') return next();
  return res.redirect('/login');
}

router.get('/dashboard', ensureStudent, async (req,res) => {
  const internships = await Internship.find().populate('recruiter').sort({createdAt:-1});
  res.render('student_dashboard', { internships });
});

router.get('/internship/:id', ensureStudent, async (req,res) => {
  const internship = await Internship.findById(req.params.id).populate('recruiter');
  if (!internship) return res.redirect('/student/dashboard');
  res.render('internship', { internship });
});

router.post('/internship/:id/apply', ensureStudent, async (req,res) => {
  const { coverLetter, resumeLink } = req.body;
  try {
    const application = new Application({ internship: req.params.id, student: req.session.user.id, coverLetter, resumeLink });
    await application.save();
    res.redirect('/student/dashboard');
  } catch (err) {
    console.error(err);
    res.redirect('/student/dashboard');
  }
});

module.exports = router;
