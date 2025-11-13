import * as Joi from 'joi';
import { ValidationException } from '../../domain/exceptions/validation-exception';

const configSchema = Joi.object({
  APP_PORT: Joi.number().default(3000),
  DATABASE_URL: Joi.string().required(),
  COOKIE_SECRET: Joi.string().required(),
  CORS_ALLOWED_URLS: Joi.string().required(),
  LOG_LEVEL: Joi.string().default('info'),
  JWT_ALGORITHM: Joi.string().default('HS256'),
  JWT_ISSUER: Joi.string().required(),
  JWT_SECRET_KEY: Joi.string().required(),
  JWT_REFRESH_TOKEN_TTL: Joi.number().default(60 * 60 * 8),
  JWT_REFRESH_TOKEN_SECRET: Joi.string().required(),
  JWT_TOKEN_TTL: Joi.number().default(60 * 60 * 8),
  REDIS_HOST: Joi.string().required(),
  REDIS_PORT: Joi.string().required(),
  REDIS_USERNAME: Joi.string().required(),
  REDIS_PASSWORD: Joi.string().required(),
  NODE_ENV: Joi.string().required(),
  PHONE_HASH_SECRET: Joi.string().required().min(10),
}).unknown(true);

export function validate(
  config: Record<string, unknown>,
): Record<string, unknown> {
  const result = configSchema.validate(config);

  if (result.error) {
    throw new ValidationException(JSON.stringify(result.error.details));
  }

  return result.value;
}
