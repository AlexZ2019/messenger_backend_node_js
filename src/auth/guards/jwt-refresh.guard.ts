import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { DateTime } from 'luxon';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from '@/auth/entities/refresh-token.entity';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { UserRepository } from '@/user/user.repository';
import { Request } from 'express';
import { HashService } from '@/hashing/hash.service';
import { AppConfigService } from '@/config/application/service/config.service';

@Injectable()
export class JwtRefreshGuard implements CanActivate {
  constructor(
    @InjectRepository(RefreshToken)
    private readonly tokenRepository: Repository<RefreshToken>,
    private jwtService: JwtService,
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
    private readonly configService: AppConfigService,
  ) {}

  private extractToken(req: Request): string | null {
    const isMobile = !!req.headers['x-device-id'];

    if (isMobile) {
      return req.body.refreshToken;
    }

    return req.cookies?.Refresh ?? null;
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request>();
    const refreshToken = this.extractToken(req);

    if (!refreshToken) throw new UnauthorizedException('Missing token');
    const payload = this.jwtService.verify(refreshToken, {
      secret: this.configService.getRefreshTokenSettings().secret,
    });

    const storedRefreshToken = await this.tokenRepository.findOneBy({
      id: payload.jti,
    });
    if (!storedRefreshToken) throw new UnauthorizedException('Invalid token');
    const isTokenValid = await this.hashService.verify(
      refreshToken,
      storedRefreshToken.token,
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

    const account = await this.userRepository.getUserById(payload.sub);
    if (!account) throw new UnauthorizedException('Invalid token');

    req.user = account;
    return true;
  }
}
