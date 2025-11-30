const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { body, validationResult } = require('express-validator');
const { findUserByEmail, createToken, nextUserId, users, SALT_ROUNDS } = require('../services/userService');

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('role').optional().isIn(['organizer', 'attendee'])
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password, role = 'attendee' } = req.body;

    if (findUserByEmail(email)) return res.status(409).json({ error: 'Email in use' });

    const passHash = await bcrypt.hash(password, SALT_ROUNDS);
    const id = String(nextUserId());
    const now = new Date().toISOString();

    const user = {
      id,
      name,
      email: email.toLowerCase(),
      passwordHash: passHash,
      role,
      bio: '',
      createdAt: now,
      updatedAt: now
    };

    users.set(id, user);

    const token = createToken(user);
    const { passwordHash, ...safeUser } = user;

    res.status(201).json({ user: safeUser, token });
  }
);

module.exports = router;
