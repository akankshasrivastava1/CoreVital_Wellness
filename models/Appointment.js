// models/Appointment.js
const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  serviceInterest: String,
  preferredDate: Date,
  preferredTime: String,
  message: String,
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
