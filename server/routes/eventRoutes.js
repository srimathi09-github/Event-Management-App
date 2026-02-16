const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const protect = require("../middleware/protect");

// CREATE EVENT (Protected)
router.post("/", protect, async (req, res) => {
  try {
    const { title, description, date, location, category, capacity, image, price } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      location,
      category,
      capacity,
      image,
      price,
      createdBy: req.user._id
    });

    res.status(201).json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL EVENTS (Public)
router.get("/", async (req, res) => {
  try {
    const { search, category, location } = req.query;
    let query = {};

    if (search) query.title = { $regex: search, $options: "i" };
    if (category) query.category = category;
    if (location) query.location = location;

    const events = await Event.find(query);
    res.json(events); 
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch events" });
  }
});

// GET SINGLE EVENT BY ID
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch event" });
  }
});


module.exports = router;
