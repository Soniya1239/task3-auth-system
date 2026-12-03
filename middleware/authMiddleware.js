const jwt = require('jsonwebtoken');
const TOKEN_KEY = 'secure_gate_private_key_2026';

function protectRoute(req, res, next) {
  const header = req.headers['authorization'];
  const token = header && header.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized: No access token provided.' });
  }

  jwt.verify(token, TOKEN_KEY, (err, payload) => {
    if (err) {
      return res.status(403).json({ message: 'Session expired. Please sign in again.' });
    }
    req.account = payload;
    next();
  });
}

module.exports = { protectRoute, TOKEN_KEY };