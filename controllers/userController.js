const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { success, error } = require('../views/jsonResponse');

// POST /api/users/register

exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// exports.registerUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     // Check if user already exists
//     const existing = await User.findOne({ email });
//     if (existing) return error(res, 409, 'User with this email already exists');

//     // Hash password
//     const salt = await bcrypt.genSalt(10);
//     const hashed = await bcrypt.hash(password, salt);

//     const user = new User({ name, email, password: hashed });
//     await user.save();

//     // Hide password in response
//     const userResp = { id: user._id, name: user.name, email: user.email, createdAt: user.createdAt };

//     return success(res, 201, { message: 'User registered', user: userResp });
//   } catch (err) {
//     console.error(err);
//     return error(res, 500, 'Server error');
//   }
// };
