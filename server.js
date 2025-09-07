require('dotenv').config();
const express = require('express');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

// middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// session
app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboardcat',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// make user available in templates
app.use((req, res, next) => {
  if (req.session.user) {
    res.locals.user = req.session.user;
  } else res.locals.user = null;
  next();
});

// routes
const authRoutes = require('./routes/auth');
const recruiterRoutes = require('./routes/recruiter');
const studentRoutes = require('./routes/student');

app.use('/', authRoutes);
app.use('/recruiter', recruiterRoutes);
app.use('/student', studentRoutes);

// home
app.get('/', (req, res) => {
  res.render('index');
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
