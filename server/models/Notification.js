const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  from: { type: String, required: true }, // doctor/patient
  recipient: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  purpose: { type: String, required: true },
  type: { type: String, required: true }, // "doctor" or "patient"
});

module.exports = mongoose.model("Notification", notificationSchema);
