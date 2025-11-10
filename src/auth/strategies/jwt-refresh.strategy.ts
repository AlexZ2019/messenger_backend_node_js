import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { Request } from 'express';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => JwtRefreshStrategy.extractJwt(req),
      ]),
      secretOrKey: process.env.JWT_REFRESH_TOKEN_SECRET,
    });
  }

  private static extractJwt(req: Request): string | null {
    const isMobile = !!req.headers['x-device-id'];

    if (isMobile) {
      const authHeader = req.headers['authorization'];
      if (authHeader?.startsWith('Bearer ')) {
        return authHeader.split(' ')[1];
      }
      return null;
    }

    return req.cookies?.Refresh ?? null;
  }

  async validate(payload: any) {
    return { id: payload.sub, email: payload.email, jti: payload.jti };
  }
}
