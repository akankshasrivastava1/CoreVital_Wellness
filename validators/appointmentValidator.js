const Joi = require('joi');

const appointmentSchema = Joi.object({
  firstName: Joi.string().trim().required(),
  lastName: Joi.string().trim().required(),
  email: Joi.string().email().trim().required(),
  phone: Joi.string().trim().required(),
  serviceInterest: Joi.string().trim().required(),
  preferredDate: Joi.date().required(),
  preferredTime: Joi.string().trim().required(),
  message: Joi.string().trim().allow(''),
});

// Middleware for validation
const validateAppointment = (req, res, next) => {
  console.log('Validating appointment data...', req.body);
  const { error, value } = appointmentSchema.validate(req.body, { abortEarly: false });
  if (error) {
     console.log('Validating appointment data error', error.details);
    return res.status(422).json({ success: false, errors: error.details.map(d => d.message) });
  }
  req.body = value;
  next();
};

module.exports = { validateAppointment };
