import * as Joi from 'joi';

export const CreateUserSchema = Joi.object({
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.empty': 'Email cannot be empty',
      'string.email': 'Email must be valid',
      'any.required': 'Email is required',
    }),
  password: Joi.string()
    .min(6)
    .max(20)
    .required()
    .messages({
      'string.empty': 'Password cannot be empty',
      'string.min': 'Password must be at least 6 characters',
      'string.max': 'Password cannot be longer than 20 characters',
      'any.required': 'Password is required',
    }),
  phone: Joi.string()
    .pattern(/^\+?[1-9]\d{1,14}$/)
    .required()
    .messages({
      'string.empty': 'Phone cannot be empty',
      'string.pattern.base': 'Phone must be a valid international phone number',
      'any.required': 'Phone is required',
    }),
});
