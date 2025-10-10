const express = require('express');
const router = express.Router();
const { createUser } = require('../controllers/userController');
const { validateUser } = require('../validators/userValidator');

//POST /api/users
router.post('/users', validateUser, createUser);

module.exports = router;
