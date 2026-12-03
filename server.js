const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');
const { protectRoute, TOKEN_KEY } = require('./middleware/authMiddleware');

const app = express();
const PORT = 4001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'secure_gate_db'
});

// 1. SIGN UP
app.post('/api/user/signup', (req, res) => {
  const { full_name, user_email, password } = req.body;

  if (!full_name || !user_email || !password || password.length < 6) {
    return res.status(400).json({ message: 'Provide name, valid email, and a 6+ character password.' });
  }

  db.query('SELECT account_id FROM accounts WHERE user_email = ?', [user_email.trim()], async (err, rows) => {
    if (err) return res.status(500).json({ message: 'Server database error.' });
    if (rows.length > 0) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const hashedPass = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO accounts (full_name, user_email, hashed_pass) VALUES (?, ?, ?)';
    db.query(sql, [full_name.trim(), user_email.trim(), hashedPass], (insertErr) => {
      if (insertErr) return res.status(500).json({ message: 'Could not create account.' });
      res.status(201).json({ message: 'Account created! You can now sign in.' });
    });
  });
});

// 2. SIGN IN
app.post('/api/user/signin', (req, res) => {
  const { user_email, password } = req.body;

  if (!user_email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  db.query('SELECT * FROM accounts WHERE user_email = ?', [user_email.trim()], async (err, rows) => {
    if (err) return res.status(500).json({ message: 'Database lookup failed.' });
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const account = rows[0];
    const valid = await bcrypt.compare(password, account.hashed_pass);
    if (!valid) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const token = jwt.sign(
      { id: account.account_id, name: account.full_name, email: account.user_email },
      TOKEN_KEY,
      { expiresIn: '2h' }
    );

    res.json({ message: 'Signed in successfully!', token });
  });
});

// 3. PROTECTED PROFILE ROUTE
app.get('/api/user/profile', protectRoute, (req, res) => {
  res.json({
    greeting: `Hello, ${req.account.name}!`,
    account: req.account,
    notice: 'Protected Member Area: Verified via JWT authorization middleware.'
  });
});

app.listen(PORT, () => {
  console.log(`SecureGate Portal running on http://localhost:${PORT}`);
});