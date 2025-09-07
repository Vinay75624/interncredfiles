const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Register GET
router.get('/register', (req,res) => res.render('register', { error:null, form:{} }));

// Register POST
router.post('/register', async (req,res) => {
  const { name, email, password, role, company } = req.body;
  if (!name || !email || !password || !role) {
    return res.render('register', { error: 'All fields required', form: req.body });
  }

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.render('register', { error: 'Email already registered', form: req.body });
    }

    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    user = new User({ name, email, password: hashed, role, company });
    await user.save();

    // save session
    req.session.user = { id: user._id, name: user.name, role: user.role, company: user.company, email: user.email };
    console.log("✅ Registered:", req.session.user);

    res.redirect('/dashboard');
  } catch (err) {
    console.error("Register error:", err);
    res.render('register', { error: 'Something went wrong', form: req.body });
  }
});

// Login GET
router.get('/login', (req,res) => res.render('login', { error:null, form:{} }));

// Login POST
router.post('/login', async (req,res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.render('login', { error: 'All fields required', form: req.body });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) return res.render('login', { error: 'Invalid credentials', form: req.body });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.render('login', { error: 'Invalid credentials', form: req.body });

    req.session.user = { id: user._id, name: user.name, role: user.role, company: user.company, email: user.email };
    console.log("✅ Logged in:", req.session.user);

    res.redirect('/dashboard');
  } catch (err) {
    console.error("Login error:", err);
    res.render('login', { error: 'Something went wrong', form: req.body });
  }
});

// Logout
router.get('/logout', (req,res) => {
  req.session.destroy(err => {
    res.redirect('/');
  });
});

// Dashboard redirect
router.get('/dashboard', (req,res) => {
  if (!req.session.user) return res.redirect('/login');
  if (req.session.user.role === 'Recruiter') return res.redirect('/recruiter/dashboard');
  return res.redirect('/student/dashboard');
});

module.exports = router;
