const express = require('express');
const router = express.Router();
const FormData = require('../models/FormData');

router.post('/', async (req, res) => {
  const { firstName, lastName, email, phone, interest } = req.body;

  if (!firstName || !lastName || !email || !phone || !interest) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  try {
    const newEntry = new FormData({ firstName, lastName, email, phone, interest });
    await newEntry.save();
    res.status(201).json({ success: true, message: 'Form data saved successfully!' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

module.exports = router;
