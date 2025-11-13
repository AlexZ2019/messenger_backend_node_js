import { Injectable } from '@nestjs/common';
import { Response } from 'express';
import { TokensTypes } from '@/auth/types/tokens.types';

@Injectable()
export class CookiesService {
  setAuthCookies(res: Response, tokens: TokensTypes) {
    res.cookie('Authentication', tokens.accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/',
      maxAge: 1000 * 60 * 15,
    });

    res.cookie('Refresh', tokens.refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      path: '/',
      maxAge: 1000 * 60 * 60 * 24 * 7,
    });
  }

  clearAuthCookies(res: Response) {
    res.clearCookie('Authentication', { path: '/' });
    res.clearCookie('Refresh', { path: '/' });
  }
}
