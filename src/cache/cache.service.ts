import { Inject, Injectable } from '@nestjs/common';
import { Redis } from 'ioredis';
import { ICacheService } from '@/cache/types/cache.interfaces';

@Injectable()
export class CacheService implements ICacheService {
  constructor(
    @Inject('CACHE_CLIENT') private readonly redis: Redis,
    @Inject('CACHE_PUBSUB_CLIENT') private readonly redisPubSub: Redis,
  ) {}

  async set(key: string, value: any, ttlSeconds?: number) {
    const val = typeof value === 'string' ? value : JSON.stringify(value);
    if (ttlSeconds) await this.redis.set(key, val, 'EX', ttlSeconds);
    else await this.redis.set(key, val);
  }

  async get<T = any>(key: string): Promise<T | null> {
    const data = await this.redis.get(key);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return data as any;
    }
  }

  async del(key: string) {
    await this.redis.del(key);
  }

  async acquireLock(key: string, ttlSeconds: number): Promise<boolean> {
    const result = await this.redis.call(
      'SET',
      key,
      'locked',
      'NX',
      'EX',
      ttlSeconds,
    );
    return result === 'OK';
  }

  async releaseLock(key: string) {
    await this.redis.del(key);
  }

  async publish(channel: string, message: string) {
    await this.redisPubSub.publish(channel, message);
  }

  async subscribe(channel: string, callback: (msg: string) => void) {
    const subscriber = this.redisPubSub.duplicate();
    await subscriber.subscribe(channel);
    subscriber.on('message', (chan, message) => {
      if (chan === channel) callback(message);
    });
  }
}
