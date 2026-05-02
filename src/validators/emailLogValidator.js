const Joi = require("joi");

const createEmailLogSchema = Joi.object({
  subject: Joi.string().min(3).required(),
  body: Joi.string().required(),
  memberId: Joi.string().required(),
});

module.exports = {
  createEmailLogSchema,
};