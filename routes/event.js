const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { authenticate, requireOrganizer } = require('../middelwear/auth');
const { createEvent, getEvent, getAllEvents, updateEvent, deleteEvent, registerParticipant } = require('../services/eventService');
const { sendEmail } = require('../services/emailService');
router.post(
  '/',
  authenticate,
  requireOrganizer,
  [
    body('title').notEmpty(),
    body('description').notEmpty(),
    body('date').isISO8601(),
    body('time').notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const event = createEvent({
      title: req.body.title,
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      organizerId: req.user.id,
      participants: req.body.participants || []
    });
    await sendEmail(req.user.email, 'Event created', `Event ${event.title} created successfully`);

    res.status(201).json({ event });
  }
);

router.get('/', authenticate, (req, res) => {
  res.json({ events: getAllEvents() });
});

router.get('/:id', authenticate, (req, res) => {
  const event = getEvent(req.params.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json({ event });
});

router.put(
  '/:id',
  authenticate,
  requireOrganizer,
  [
    body('title').optional().notEmpty(),
    body('description').optional().notEmpty(),
    body('date').optional().isISO8601(),
    body('time').optional().notEmpty()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const event = updateEvent(req.params.id, req.body);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    res.json({ event });
  }
);

router.delete('/:id', authenticate, requireOrganizer, async (req, res) => {
  const result = deleteEvent(req.params.id);
  if (!result) return res.status(404).json({ error: 'Event not found' });
  await sendEmail(req.user.email, 'Event deleted', `Event ${req.params.id} deleted successfully`);
  res.json({ success: true });
});


router.post('/:id/register', authenticate, async (req, res) => {
  if (req.user.role !== 'attendee')
    return res.status(403).json({ error: 'Only attendees can register' });

  const event = registerParticipant(req.params.id, req.user.id);
  if (!event) return res.status(404).json({ error: 'Event not found' });

  await sendEmail(req.user.email, 'Event registered', `Event ${event.title} registered successfully`);
  res.json({ message: 'Registered successfully', event });
});

module.exports = router;
