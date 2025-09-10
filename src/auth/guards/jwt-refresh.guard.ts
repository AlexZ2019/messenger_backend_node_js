import {CanActivate, ExecutionContext, Injectable, UnauthorizedException,} from '@nestjs/common';
import {DateTime} from 'luxon';
import * as argon2 from 'argon2';
import {InjectRepository} from "@nestjs/typeorm";
import {RefreshToken} from "@/auth/entities/refresh-token.entity";
import {Repository} from "typeorm";
import {JwtService} from "@nestjs/jwt";
import {UserRepository} from "@/user/user.repository";

@Injectable()
export class JwtRefreshGuard implements CanActivate {
  constructor(
    @InjectRepository(RefreshToken) private readonly tokenRepository: Repository<RefreshToken>,
    private jwtService: JwtService,
    private readonly userRepository: UserRepository,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const refreshToken = req?.cookies?.Refresh;

    if (!refreshToken) throw new UnauthorizedException('Missing token');

    const payload = this.jwtService.verify(refreshToken, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
    });

    const user = { id: payload.sub, email: payload.email };

    const storedRefreshToken =
      await this.tokenRepository.findOneBy({ id: payload.jti });

    if (!storedRefreshToken) throw new UnauthorizedException('Invalid token');

    const isTokenValid = await argon2.verify(
      storedRefreshToken.token,
      refreshToken,
    );

    if (!isTokenValid) {
      await this.tokenRepository.delete({ id: storedRefreshToken.id });
      throw new UnauthorizedException('Invalid token');
    }

    const isExpired =
      DateTime.now() > DateTime.fromJSDate(storedRefreshToken.expiresAt);

    if (isExpired) {
      await this.tokenRepository.delete({ id: storedRefreshToken.id });
      throw new UnauthorizedException('Expired token');
    }

    const account = await this.userRepository.getUserById(
      refreshToken.sub,
    );

    if (!account) throw new UnauthorizedException('Invalid token');

    req.user = account;

    return true;
  }
}