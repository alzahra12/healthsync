const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  o2Level: Number,
  temperature: Number,
  bloodPressure: Number,
  age: String,
  condition: String,
  contact: String,
  phone: String,
  ageGender: String,
  notes: String,
  status: String
}, { timestamps: true });

module.exports = mongoose.model("Patient", patientSchema);
