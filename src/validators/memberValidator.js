const Joi = require("joi");

const createMemberSchema = Joi.object({
  name: Joi.string().min(3).max(100).required().messages({
    "any.required": "Name is required",
    "string.min": "Name must be at least 3 characters",
    "string.max": "Name must be at most 100 characters",
  }),
  email: Joi.string().email().trim().lowercase().required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
  phone: Joi.string()
    .pattern(/^\+?[0-9]{7,15}$/)
    .optional()
    .messages({
      "string.pattern.base": "Phone must be a valid number (7–15 digits)",
    }),
  committeeId: Joi.string().required().messages({
    "any.required": "Committee ID is required",
  }),
  status: Joi.string().valid("ACTIVE", "INACTIVE").optional(),
  userId: Joi.string().optional(),
});

// For updates, all fields are optional but at least one must be provided
const updateMemberSchema = Joi.object({
  name: Joi.string().min(3).max(100).optional(),
  email: Joi.string().email().trim().lowercase().optional(),
  phone: Joi.string()
    .pattern(/^\+?[0-9]{7,15}$/)
    .optional(),
  committeeId: Joi.string().optional(),
  status: Joi.string().valid("ACTIVE", "INACTIVE").optional(),
  userId: Joi.string().optional(),
})
  .min(1)
  .messages({
    "object.min": "At least one field must be provided to update",
  });

module.exports = {
  createMemberSchema,
  updateMemberSchema,
};
