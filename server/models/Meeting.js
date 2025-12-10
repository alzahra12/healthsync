const mongoose = require("mongoose");

const MeetingSchema = new mongoose.Schema({
  date: { type: String, required: true },
  time: { type: String, required: true },
  purpose: { type: String },
  from: { type: String }, // "patient" or "doctor"
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Meeting", MeetingSchema);
