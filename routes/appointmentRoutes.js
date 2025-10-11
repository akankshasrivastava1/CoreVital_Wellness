const express = require('express');
const router = express.Router();
const { createAppointment } = require('../controllers/appointmentController');
const { validateAppointment } = require('../validators/appointmentValidator');

router.post('/appointments', validateAppointment, createAppointment);
router.get('/check', (req, res) => res.json({ ok: true, message: 'Function is running smoothly' }));
module.exports = router;
