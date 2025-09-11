import * as Joi from 'joi';

export const CreateUserSchema = Joi.object({
  firstname: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Firstname cannot be empty',
      'string.min': 'Firstname must be at least 2 characters',
      'string.max': 'Firstname cannot be longer than 50 characters',
      'any.required': 'Firstname is required',
    }),

  lastname: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Lastname cannot be empty',
      'string.min': 'Lastname must be at least 2 characters',
      'string.max': 'Lastname cannot be longer than 50 characters',
      'any.required': 'Lastname is required',
    }),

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
