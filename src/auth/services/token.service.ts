import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from '@/auth/entities/refresh-token.entity';
import { LessThan, Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { DateTime } from 'luxon';
import { TokensTypes } from '@/auth/types/tokens.types';
import {
  PasswordlessUser,
  PasswordlessUserWithDevice,
} from '@/user/types/passwordless-user.types';
import { Cron } from '@nestjs/schedule';
import { HashService } from '@/hashing/hash.service';

@Injectable()
export class TokenService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(RefreshToken)
    private readonly tokenRepository: Repository<RefreshToken>,
    private readonly hashService: HashService,
  ) {}
  async generateTokens(user: PasswordlessUser) {
    const payload = { sub: user.id, email: user.email };
    const jti = uuidv4();
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_TOKEN_SECRET,
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign(
      { ...payload, jti },
      {
        secret: process.env.JWT_REFRESH_TOKEN_SECRET,
        expiresIn: '7d',
      },
    );

    return { accessToken, refreshToken };
  }

  async checkSessionCount(userId: string) {
    const maxSessions = 5;
    const activeTokens = await this.tokenRepository.find({
      where: { userId },
      order: { createdAt: 'ASC' },
    });

    if (activeTokens.length >= maxSessions) {
      const tokensToRemove = activeTokens.slice(
        0,
        activeTokens.length - (maxSessions - 1),
      );
      await this.tokenRepository.remove(tokensToRemove);
    }
  }

  async checkSessionCountAndSetTokens(
    user: PasswordlessUserWithDevice,
  ): Promise<TokensTypes> {
    await this.checkSessionCount(user.id);
    const tokens = await this.generateTokens(user);
    const hashRefreshToken = await this.hashService.hash(tokens.refreshToken);
    const payload = this.jwtService.verify(tokens.refreshToken, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
    });
    await this.tokenRepository
      .createQueryBuilder()
      .insert()
      .into(RefreshToken)
      .values({
        id: payload.jti,
        token: hashRefreshToken,
        userId: user.id,
        deviceId: user.deviceId || uuidv4(),
        userAgent: user.userAgent,
        ip: Array.isArray(user.ip) ? user.ip.join(', ') : user.ip,
        expiresAt: DateTime.now().plus({ days: 7 }).toJSDate(),
      })
      .orUpdate(
        ['id', 'token', 'expiresAt', 'updatedAt'],
        ['userId', 'deviceId'],
      )
      .execute();

    return { ...tokens, jti: payload.jti };
  }

  async removeToken(refreshToken: string): Promise<void> {
    const payload = this.jwtService.verify(refreshToken, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
    });
    await this.tokenRepository.delete({ id: payload.jti });
  }

  @Cron('0 0 1 * * 1') // Every Monday at 1 AM
  async clearExpiredTokens() {
    const now = new Date();

    await this.tokenRepository.delete({
      expiresAt: LessThan(now),
    });
  }
}
