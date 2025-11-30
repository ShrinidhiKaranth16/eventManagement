const jwt = require('jsonwebtoken');
const { users } = require('../services/userService');

function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer '))
    return res.status(401).json({ error: 'Unauthorized' });

  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, 'secret');
    const user = users.get(decoded.sub);
    if (!user) return res.status(401).json({ error: 'Unauthorized' });
    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

function requireOrganizer(req, res, next) {
  if (req.user.role !== 'organizer')
    return res.status(403).json({ error: 'Organizer access required' });
  next();
}

module.exports = { authenticate, requireOrganizer };
