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
  phoneHash: Joi.string()
    .length(64)
    .pattern(/^[0-9a-f]{64}$/i)
    .required()
    .messages({
      'string.empty': 'Phone hash cannot be empty',
      'string.length': 'Phone hash must be 64 characters',
      'string.pattern.base': 'Phone hash must be a valid SHA256 hex string',
      'any.required': 'Phone hash is required',
    }),
});
