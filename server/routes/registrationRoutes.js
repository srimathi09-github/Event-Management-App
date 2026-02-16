const express = require("express");
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const protect = require("../middleware/protect");

const router = express.Router();

// REGISTER FOR EVENT
router.post("/:eventId", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event)
      return res.status(404).json({ message: "Event not found" });

    if (event.availableSeats <= 0)
      return res.status(400).json({ message: "No seats available" });

    const alreadyRegistered = await Registration.findOne({
      user: req.user.id,
      event: event._id,
    });

    if (alreadyRegistered)
      return res.status(400).json({ message: "Already registered" });

    await Registration.create({
      user: req.user.id,
      event: event._id,
    });

    event.availableSeats -= 1;
    await event.save();

    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// CANCEL REGISTRATION
router.delete("/:eventId", protect, async (req, res) => {
  try {
    const registration = await Registration.findOne({
      user: req.user.id,
      event: req.params.eventId,
    });

    if (!registration)
      return res.status(404).json({ message: "Not registered" });

    await registration.deleteOne();

    const event = await Event.findById(req.params.eventId);
    event.availableSeats += 1;
    await event.save();

    res.json({ message: "Registration cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
