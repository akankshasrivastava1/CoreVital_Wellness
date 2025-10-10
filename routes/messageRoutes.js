const express = require('express');
const router = express.Router();
const { createMessage } = require('../controllers/messageController');
const { validateMessage } = require('../validators/messageValidator');

//POST /api/messages
router.post('/messages', validateMessage, createMessage);

module.exports = router;
