const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string().min(3).max(50).required().messages({
    "any.required": "Name is required",
    "string.min": "Name must be at least 3 characters",
  }),
  email: Joi.string().email().trim().lowercase().required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(8).required().messages({
    "string.min": "Password must be at least 8 characters long",
    "any.required": "Password is required",
  }),
  role: Joi.string().valid("High Board", "Committee Head").optional(),
});

// For updates, all fields are optional but at least one must be provided
const updateUserSchema = Joi.object({
  name: Joi.string().min(3).max(50).optional(),
  email: Joi.string().email().trim().lowercase().optional(),
  password: Joi.string().min(8).optional(),
  role: Joi.string().valid("High Board", "Committee Head").optional(),
}).min(1).messages({
  "object.min": "At least one field must be provided to update",
});

module.exports = {
  createUserSchema,
  updateUserSchema,
};