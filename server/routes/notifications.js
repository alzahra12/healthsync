const express = require("express");
const router = express.Router();
const Meeting = require("../models/Meeting");

// Just return all meetings as notifications
router.get("/", async (req, res) => {
  try {
    const notifications = await Meeting.find();
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
