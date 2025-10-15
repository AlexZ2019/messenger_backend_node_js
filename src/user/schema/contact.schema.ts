import * as Joi from 'joi';

export const UploadContactsSchema = Joi.object({
  localContacts: Joi.array()
    .items(
      Joi.object({
        phoneHash: Joi.string()
          .trim()
          .pattern(/^[a-f0-9]{32,64}$/i)
          .required()
          .messages({
            'string.base': 'phoneHash має бути рядком',
            'string.empty': 'phoneHash не може бути порожнім',
            'string.pattern.base': 'phoneHash має бути валідним хешем',
            'any.required': 'phoneHash є обов’язковим',
          }),
        localName: Joi.string()
          .trim()
          .max(100)
          .allow('', null)
          .messages({
            'string.base': 'localName має бути рядком',
            'string.max': 'localName не може перевищувати 100 символів',
          }),
      })
    )
    .min(1)
    .required()
    .messages({
      'array.base': 'contacts має бути масивом',
      'array.min': 'Потрібен хоча б один контакт',
      'any.required': 'contacts є обов’язковим полем',
    }),
});
