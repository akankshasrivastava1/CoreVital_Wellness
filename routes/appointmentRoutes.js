const express = require('express');
const router = express.Router();
const { createAppointment } = require('../controllers/appointmentController');
const { validateAppointment } = require('../validators/appointmentValidator');

router.post('/appointments', validateAppointment, createAppointment);

module.exports = router;
