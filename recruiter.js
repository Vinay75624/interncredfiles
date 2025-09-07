const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
const Application = require('../models/Application');

function ensureRecruiter(req, res, next) {
  if (req.session.user && req.session.user.role === 'Recruiter') return next();
  return res.redirect('/login');
}

router.get('/dashboard', ensureRecruiter, async (req,res) => {
  const internships = await Internship.find({ recruiter: req.session.user.id }).sort({createdAt:-1});
  res.render('recruiter_dashboard', { internships });
});

router.get('/post', ensureRecruiter, (req,res) => res.render('post_internship'));
router.post('/post', ensureRecruiter, async (req,res) => {
  const { title, company, description, location, stipend } = req.body;
  try {
    const internship = new Internship({ title, company, description, location, stipend, recruiter: req.session.user.id });
    await internship.save();
    res.redirect('/recruiter/dashboard');
  } catch (err) {
    console.error(err);
    res.render('post_internship', { error: 'Could not post', form: req.body });
  }
});

router.get('/internship/:id/applicants', ensureRecruiter, async (req,res) => {
  const internship = await Internship.findById(req.params.id);
  if (!internship) return res.redirect('/recruiter/dashboard');
  if (String(internship.recruiter) !== String(req.session.user.id)) return res.redirect('/recruiter/dashboard');
  const applications = await Application.find({ internship: internship._id }).populate('student').sort({createdAt:-1});
  res.render('applicants', { internship, applications });
});

module.exports = router;
