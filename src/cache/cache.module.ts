import { Global, Module } from '@nestjs/common';
import { CacheService } from './cache.service';
import { AppConfigService } from '../config/application/service/config.service';
import Redis from 'ioredis';

@Global()
@Module({
  providers: [
    CacheService,
    {
      provide: 'CACHE_CLIENT',
      useFactory: (config: AppConfigService) => {
        const redisConfig = config.getRedisConfig();
        return new Redis({
          host: redisConfig.host,
          port: redisConfig.port,
          username: redisConfig.username,
          password: redisConfig.password,
        });
      },
      inject: [AppConfigService],
    },
    {
      provide: 'CACHE_PUBSUB_CLIENT',
      useFactory: (config: AppConfigService) => {
        const redisConfig = config.getRedisConfig();
        return new Redis({
          host: redisConfig.host,
          port: redisConfig.port,
          username: redisConfig.username,
          password: redisConfig.password,
        });
      },
      inject: [AppConfigService],
    },
  ],
  exports: [CacheService],
})
export class CacheModule {}
