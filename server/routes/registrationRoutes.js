const express = require('express');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const { protect, authorizeCustomer, authorizeOrganizer } = require('../middleware/auth');

const router = express.Router();

// @route POST /api/registrations/:eventId
// @desc Register for an event
// @access Private (Customer)
router.post('/:eventId', protect, authorizeCustomer, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const eventId = req.params.eventId;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Prevent duplicate registration
    const existingRegistration = await Registration.findOne({
      event: eventId,
      customer: req.user.id,
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'You have already registered for this event' });
    }

    const registration = new Registration({
      event: eventId,
      customer: req.user.id,
      name: name || req.user.name,
      email: email || req.user.email,
      phone,
    });

    const createdRegistration = await registration.save();
    res.status(201).json(createdRegistration);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route GET /api/registrations/my-registrations
// @desc Get customer's registrations
// @access Private (Customer)
router.get('/my-registrations', protect, authorizeCustomer, async (req, res) => {
  try {
    const registrations = await Registration.find({ customer: req.user.id }).populate('event');
    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

// @route GET /api/registrations/event/:eventId
// @desc Get all registrations for a specific event
// @access Private (Organizer)
router.get('/event/:eventId', protect, authorizeOrganizer, async (req, res) => {
  try {
    const eventId = req.params.eventId;

    // Verify the organizer owns this event
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to view these registrations' });
    }

    const registrations = await Registration.find({ event: eventId }).populate('customer', 'name email');
    res.json(registrations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
