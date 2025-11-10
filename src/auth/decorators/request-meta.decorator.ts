import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ClientMeta } from '@/auth/types/meta.types';

export const RequestMeta = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): ClientMeta => {
    const req = ctx.switchToHttp().getRequest();

    const userAgent = req.headers['user-agent'] || 'unknown';
    const ip =
      (req.headers['x-forwarded-for'] as string) ||
      req.ip ||
      req.connection?.remoteAddress ||
      'unknown';

    const deviceId = (req.headers['x-device-id'] as string) || null;

    const clientType = deviceId ? 'mobile' : 'web';

    return {
      userAgent,
      ip,
      deviceId,
      clientType,
    };
  },
);
