const Joi = require('joi');

const messageSchema = Joi.object({
  name: Joi.string().trim().required(),
  email: Joi.string().email().trim().required(),
  subject: Joi.string().trim().required(),
  message: Joi.string().trim().required(),
});


// Middleware for validation
const validateMessage = (req, res, next) => {
  const { error, value } = messageSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(422).json({ success: false, errors: error.details.map(d => d.message) });
  }
  req.body = value;
  next();
};

module.exports = { validateMessage };
