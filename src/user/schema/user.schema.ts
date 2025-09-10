import * as Joi from 'joi';

export const UserSchema = Joi.object({
  id: Joi.string()
    .uuid({ version: 'uuidv4' })
    .required()
    .messages({
      'string.empty': 'ID cannot be empty',
      'string.guid': 'ID must be a valid UUID',
      'any.required': 'ID is required',
    }),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      'string.empty': 'Email cannot be empty',
      'string.email': 'Email must be valid',
      'any.required': 'Email is required',
    }),

  firstname: Joi.string()
    .min(1)
    .max(50)
    .required()
    .messages({
      'string.empty': 'First name cannot be empty',
      'string.min': 'First name must be at least 1 character',
      'string.max': 'First name cannot be longer than 50 characters',
      'any.required': 'First name is required',
    }),

  lastname: Joi.string()
    .min(1)
    .max(50)
    .required()
    .messages({
      'string.empty': 'Last name cannot be empty',
      'string.min': 'Last name must be at least 1 character',
      'string.max': 'Last name cannot be longer than 50 characters',
      'any.required': 'Last name is required',
    }),
});
