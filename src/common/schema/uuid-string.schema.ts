import Joi from 'joi';

export const UuidStringSchema = (optional = true): Joi.StringSchema => {
  return optional
    ? Joi.string().uuid().optional().messages({
        'string.base': 'uuid must be a string',
        'string.guid': 'uuid must be a valid uuid',
      })
    : Joi.string().uuid().required().messages({
        'string.base': 'uuid must be a string',
        'string.guid': 'uuid must be a valid uuid',
        'string.empty': 'uuid is required',
      });
};
