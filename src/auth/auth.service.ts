import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(email: string, password: string) {
    // У реальному проєкті робимо пошук у базі
    const user = {
      id: 1,
      email: 'test',
      passwordHash: await argon2.hash('password'),
    };

    const isValid = await argon2.verify(user.passwordHash, password);
    if (!isValid) return null;

    const { passwordHash, ...result } = user;
    return result;
  }

  async generateTokens(user: any) {
    const payload = { sub: user.id, email: user.email };

    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_TOKEN_SECRET,
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_TOKEN_SECRET,
      });
      const user = { id: payload.sub, username: payload.username };
      return this.generateTokens(user);
    } catch (err) {
      return null;
    }
  }
}
