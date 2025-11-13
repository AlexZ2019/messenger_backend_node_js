// import Rollbar from 'rollbar';
// import {Algorithm} from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import { SeederConstructor } from 'typeorm-extension';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { seeds } from '../../../database/seeds';

// import {prodSeeds} from '../../../core/database/seeds';

type TokenSettings = {
  secretOrKey?: string;
  secret?: string;
  issuer: string;
  expirationHours: string;
  algorithm: any;
};

@Injectable()
export class AppConfigService extends ConfigService {
  constructor() {
    super();
  }
  public isDevelopment(): boolean {
    return this.get('NODE_ENV') === 'development';
  }

  public getAppPort(): number {
    return parseInt(this.get('APP_PORT') as string);
  }

  public get getApiKey(): string {
    return this.get('API_KEY') as string;
  }

  public get isProduction(): boolean {
    return this.get('NODE_ENV') === 'production';
  }

  public isStaging(): boolean {
    return this.get('NODE_ENV') === 'staging';
  }

  public getLogLevel(): string {
    return this.get('LOG_LEVEL') as string;
  }

  public nodeEnv(): string {
    return this.get('NODE_ENV') as string;
  }

  public stagingQueuesFlag(): boolean {
    return this.get('STAGING_QUEUES_FLAG');
  }

  public isStagingAndQueueFlagIsSet(): boolean {
    return this.isStaging() && this.stagingQueuesFlag();
  }

  public get allowedUrls(): string[] {
    return this.get('CORS_ALLOWED_URLS').split(',');
  }

  public getRedisUrl(): string {
    return this.get('REDIS_URL') as string;
  }

  public get getCookieSecret(): string {
    return this.get('COOKIE_SECRET') as string;
  }

  public get getRollbarAccessToken(): string {
    return this.get('ROLLBAR_ACCESS_TOKEN') as string;
  }

  public get getIntercomKey(): string {
    return this.get('INTERCOM_KEY') as string;
  }

  public getResetPassportCallbackLink(): string {
    return this.get('RESET_PASSWORD_CALLBACK_URL') as string;
  }

  public getPhoneHashSecret(): string {
    return this.get<string>('PHONE_HASH_SECRET');
  }

  // public get rollbarConfig(): Rollbar.Configuration {
  //   return {
  //     addErrorContext: true,
  //     captureUncaught: false,
  //     captureUnhandledRejections: false,
  //     code_version: '0.1',
  //     enabled: true,
  //   };
  // }

  public getJwtSettings(): TokenSettings {
    return {
      secretOrKey: this.get('JWT_SECRET_KEY'),
      issuer: this.get('JWT_ISSUER') as string,
      expirationHours: this.get('JWT_TOKEN_TTL') as string,
      algorithm: this.get('JWT_ALGORITHM') as any,
    };
  }

  public getRefreshTokenSettings(): TokenSettings {
    return {
      secret: this.get('JWT_REFRESH_TOKEN_SECRET'),
      issuer: this.get('JWT_ISSUER') as string,
      expirationHours: this.get('JWT_REFRESH_TOKEN_TTL') as string,
      algorithm: this.get('JWT_ALGORITHM') as any,
    };
  }

  public getDatabaseConfig(): TypeOrmModuleOptions & {
    seeds: SeederConstructor[];
  } {
    return {
      host: this.get('POSTGRES_HOST'),
      port: this.get('POSTGRES_PORT'),
      url: this.get('DATABASE_URL'),
      entities: ['dist/**/*.entity.js'],
      migrations: [
        __dirname + '/../../../dist/**/database/migrations/*.{js,ts}',
      ],
      migrationsTableName: 'typeorm_migrations',
      seeds,
      database: this.get('POSTGRES_DB_NAME'),
      username: this.get('POSTGRES_USER'),
      password: this.get('POSTGRES_PASSWORD'),
      type: 'postgres',
      synchronize: false,
      logging: this.isDevelopment() ? ['error'] : ['error'],
    };
  }

  getRedisConfig() {
    return {
      host: process.env.REDIS_HOST || 'localhost',
      port: process.env.REDIS_PORT
        ? parseInt(process.env.REDIS_PORT, 10)
        : 6379,
      username: process.env.REDIS_USERNAME || undefined,
      password: process.env.REDIS_PASSWORD || undefined,
    };
  }
}
