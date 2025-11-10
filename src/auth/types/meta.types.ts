export interface ClientMeta {
  userAgent: string;
  ip: string;
  deviceId?: string | null;
  clientType: 'web' | 'mobile';
}
