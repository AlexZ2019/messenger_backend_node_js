import * as Joi from 'joi';

export const LoginSchema = Joi.object({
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
});
