const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    console.log('Schemema appointment Saving...', req.body);
    await appointment.save();
    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    console.error('Schemema appointment Saving error', err);
    res.status(500).json({ success: false, error: err.message });
  }
};