import {Injectable, UnauthorizedException} from "@nestjs/common";
import {JwtService} from "@nestjs/jwt";
import {InjectRepository} from "@nestjs/typeorm";
import {RefreshToken} from "@/auth/entities/refresh-token.entity";
import {Repository} from "typeorm";
import {v4 as uuidv4} from "uuid";
import {Response} from "express";
import * as argon2 from "argon2";
import {loginMessage} from "@/auth/models/login.model";
import {DateTime} from "luxon";

@Injectable()
export class TokenService {
  constructor(
    private jwtService: JwtService,
    @InjectRepository(RefreshToken) private readonly tokenRepository: Repository<RefreshToken>
  ) {
  }
  async generateTokens(user: any) {
    const payload = { sub: user.id, email: user.email };
    const jti = uuidv4();
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_ACCESS_TOKEN_SECRET,
      expiresIn: '15m',
    });

    const refreshToken = this.jwtService.sign({...payload, jti }, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  async renewTokens(user, res: Response): Promise<void> {
    const tokens = await this.generateTokens(user);
    if (!tokens) throw new UnauthorizedException();
    const hashRefreshToken = await argon2.hash(tokens.refreshToken);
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
        expiresAt: DateTime.now().plus({ days: 7 }).toJSDate(),
      })
      .orUpdate(
        ['token', 'expiresAt'],
        ['id']
      )
      .execute();

    res.cookie('Authentication', tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });
    res.cookie('Refresh', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
  }

  async refreshToken(refreshToken: string, res: Response): Promise<loginMessage> {
    const payload = this.jwtService.verify(refreshToken, {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET,
    });

    const user = { id: payload.sub, email: payload.email };

    const savedRefreshToken = await this.tokenRepository.findOneBy({ id: payload.jti });
    if (!savedRefreshToken) throw new UnauthorizedException();

    if (DateTime.now() > DateTime.fromJSDate(savedRefreshToken.expiresAt)) {
      await this.tokenRepository.delete({ id: savedRefreshToken.id });
      throw new UnauthorizedException();
    }

    const isTokenValid = await argon2.verify(savedRefreshToken.token, refreshToken);
    if (!isTokenValid) throw new UnauthorizedException();

    await this.tokenRepository
      .createQueryBuilder()
      .insert()
      .into(RefreshToken)
      .values({
        id: payload.jti,
        token: await argon2.hash(refreshToken),
        userId: user.id,
        expiresAt: DateTime.now().plus({ days: 7 }).toJSDate(),
      })
      .orUpdate(['token', 'expiresAt'], ['id'])
      .execute();

    await this.renewTokens(user, res);

    return { message: 'Access token refreshed' };
  }
}
