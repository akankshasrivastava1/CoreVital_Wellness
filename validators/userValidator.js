const Joi = require('joi');

const userValidator = Joi.object({
  name: Joi.string().trim().required(),
  email: Joi.string().email().trim().required(),
  password: Joi.string().min(6).required(),
});

 // Middleware for validation
const validateUser = (req, res, next) => {
  const { error, value } = userSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(422).json({ success: false, errors: error.details.map(d => d.message) });
  }
  req.body = value;
  next();
};

module.exports = { validateUser };

// const registerSchema = Joi.object({
//   name: Joi.string().min(2).max(50).required(),
//   email: Joi.string().email().required(),
//   password: Joi.string().min(6).max(128).required(),
// });

// // Middleware for validation
// const validateBody = (schema) => {
//   return (req, res, next) => {
//     const { error, value } = schema.validate(req.body, { abortEarly: false });
//     if (error) {
//       // format Joi errors
//       const details = error.details.map(d => d.message);
//       return res.status(422).json({ success: false, errors: details });
//     }
//     req.body = value; // sanitized value
//     next();
//   };
// };

// module.exports = {
//   registerSchema,
//   validateBody,
// };
