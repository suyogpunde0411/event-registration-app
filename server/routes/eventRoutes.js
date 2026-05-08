const express = require('express');
const Event = require('../models/Event');
const { protect, authorizeOrganizer } = require('../middleware/auth');

const router = express.Router();

// @route GET /api/events
// @desc Get all events
// @access Public
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route GET /api/events/my-events
// @desc Get organizer's own events
// @access Private (Organizer)
router.get('/my-events', protect, authorizeOrganizer, async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user.id });
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route POST /api/events
// @desc Create a new event
// @access Private (Organizer)
router.post('/', protect, authorizeOrganizer, async (req, res) => {
  try {
    const { title, description, date, time, location } = req.body;

    if (!title || !description || !date || !time || !location) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const event = new Event({
      title,
      description,
      date,
      time,
      location,
      organizer: req.user.id,
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
