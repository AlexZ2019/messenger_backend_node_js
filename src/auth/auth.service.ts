import {Injectable, UnauthorizedException} from '@nestjs/common';
import {JwtService} from '@nestjs/jwt';
import * as argon2 from 'argon2';
import {InjectRepository} from "@nestjs/typeorm";
import {RefreshToken} from "@/auth/entities/refresh-token.entity";
import {Repository} from "typeorm";
import { DateTime } from 'luxon';
import {Response} from "express";
import {LoginDto} from "@/auth/dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(RefreshToken) private readonly tokenRepository: Repository<RefreshToken>
  ) {
  }

  async validateUser(email: string, password: string) {
    // TODO: add getting a user from the db
    const user = {
      id: "1",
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

  async login(body: LoginDto, res: Response) {
    const user = await this.validateUser(body.email, body.password);
    if (!user) throw new UnauthorizedException();

    const { accessToken, refreshToken } = await this.generateTokens(user);
    const hashRefreshToken = await argon2.hash(refreshToken);
    await this.tokenRepository.save({
      token: hashRefreshToken,
      userId: user.id,
      expiresAt: DateTime.now().plus({ day: 7 }).toISO()
    })
    res.cookie('Authentication', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('Refresh', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return { message: 'Logged in' };
  }
}
