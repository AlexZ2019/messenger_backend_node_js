import { ValidationException } from '../../domain/exceptions/validation-exception';
import { validate } from './config.validator';

describe('ConfigValidator', () => {
  describe('Validate', () => {
    describe('Given a valid config', () => {
      it('should return the config', () => {
        const config = {
          API_KEY: 'ke4y',
          APP_PORT: 3000,
          DATABASE_URL: 'postgres://localhost:5432',
          COOKIE_SECRET: 'secret',
          CORS_ALLOWED_URLS: 'https://url.url.com,https://url.url.com',
          CURRENCIES_URL: 'https://url.url.com',
          DATASOURCE_ENCRYPTION_ALGORITHM: 'some-algorithm-yes',
          DATASOURCE_ENCRYPTION_KEY: 'asdads',
          DINNER_BOOKING_URL: 'https://url.url.com',
          JWT_ALGORITHM: 'HS256',
          JWT_ISSUER: 'issuer',
          JWT_SECRET_KEY: 'secret',
          JWT_REFRESH_TOKEN_SECRET: 'secret2',
          JWT_REFRESH_TOKEN_TTL: 28800,
          JWT_TOKEN_TTL: 28800,
          LOG_LEVEL: 'info',
          REDIS_URL: 'url:url/url',
          ROLLBAR_ACCESS_TOKEN: 'token',
          PLANDAY_API_VERSION: 'v1',
          PLANDAY_API_BASE_URL: 'https://api.planday.com',
          PLANDAY_API_AUTH_URL: 'https://auth.planday.com',
          NODE_ENV: 'development',
          STAGING_QUEUES_FLAG: false,
        };
        const result = validate(config);
        expect(result).toEqual(config);
      });
    });
  });
  describe('given an invalid config', () => {
    it('should throw a validation exception', () => {
      const invalidConfig = {
        APP_PORT: 3000,
        DATABASE_URL: 'postgres://localhost:5432',
        COOKIE_SECRET: 'secret',
        CURRENCIES_URL: 'https://url.url.com',
        ROLLBAR_ACCESS_TOKEN: 'token',
        REDIS_URL: 'url:url/url',
        PLANDAY_API_VERSION: 'v1',
        PLANDAY_API_BASE_URL: 'https://api.planday.com',
        NODE_ENV: 'development',
      };

      expect(() => validate(invalidConfig)).toThrow(ValidationException);
    });
  });
});
