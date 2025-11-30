const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { findUserByEmail, createToken, nextUserId, users, SALT_ROUNDS } = require('../services/userService');
const bcrypt = require('bcrypt');

router.post(
  '/',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;

    const user = findUserByEmail(email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = createToken(user);
    const { passwordHash, ...safeUser } = user;

    res.json({ user: safeUser, token });
  }
);

module.exports = router;
