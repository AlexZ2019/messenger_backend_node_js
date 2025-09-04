import Joi from 'joi';
import { ValidationException } from '../../domain/exceptions/validation-exception';

const configSchema = Joi.object({
  API_KEY: Joi.string().required(),
  APP_PORT: Joi.number().default(3000),
  DATABASE_URL: Joi.string().required(),
  COOKIE_SECRET: Joi.string().required(),
  CORS_ALLOWED_URLS: Joi.string().required(),
  CURRENCIES_URL: Joi.string().uri().required(),
  DATASOURCE_ENCRYPTION_ALGORITHM: Joi.string().required(),
  DATASOURCE_ENCRYPTION_KEY: Joi.string().required(),
  DINNER_BOOKING_URL: Joi.string().uri().required(),
  LOG_LEVEL: Joi.string().default('info'),
  JWT_ALGORITHM: Joi.string().default('HS256'),
  JWT_ISSUER: Joi.string().required(),
  JWT_SECRET_KEY: Joi.string().required(),
  JWT_REFRESH_TOKEN_TTL: Joi.number().default(60 * 60 * 8),
  JWT_REFRESH_TOKEN_SECRET: Joi.string().required(),
  JWT_TOKEN_TTL: Joi.number().default(60 * 60 * 8),
  ROLLBAR_ACCESS_TOKEN: Joi.string().required(),
  REDIS_URL: Joi.string().required(),
  PLANDAY_API_VERSION: Joi.string().required(),
  PLANDAY_API_BASE_URL: Joi.string().required(),
  PLANDAY_API_AUTH_URL: Joi.string().required(),
  NODE_ENV: Joi.string().required(),
  STAGING_QUEUES_FLAG: Joi.optional().default(false),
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
