export interface ICacheService {
  set(key: string, value: any, ttlSeconds?: number): Promise<void>;
  get<T = any>(key: string): Promise<T | null>;
  del(key: string): Promise<void>;
  acquireLock(key: string, ttlSeconds: number): Promise<boolean>;
  releaseLock(key: string): Promise<void>;
  publish(channel: string, message: string): Promise<void>;
  subscribe(channel: string, callback: (msg: string) => void): Promise<void>;
}
