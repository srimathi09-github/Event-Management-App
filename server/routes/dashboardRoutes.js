const express = require("express");
const Registration = require("../models/Registration");
const protect = require("../middleware/protect");

const router = express.Router();

router.get("/", protect, async (req, res) => {
  try {
    const registrations = await Registration.find({
      user: req.user.id,
    }).populate("event");

    const now = new Date();

    const upcoming = registrations.filter(
      (r) => new Date(r.event.date) >= now
    );

    const past = registrations.filter(
      (r) => new Date(r.event.date) < now
    );

    res.json({
      total: registrations.length,
      upcoming,
      past,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
