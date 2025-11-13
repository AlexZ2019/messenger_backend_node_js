import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from '@/auth/dto/login.dto';
import { TokenService } from '@/auth/services/token.service';
import { UserService } from '@/user/services/user.service';
import { TokensTypes } from '@/auth/types/tokens.types';
import { HashService } from '@/hashing/hash.service';

@Injectable()
export class AuthService {
  constructor(
    private tokenService: TokenService,
    private userService: UserService,
    private hashService: HashService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.userService.getUserByEmail(email);
    const isPasswordVerified = await this.hashService.verify(
      password,
      user.passwordHash,
    );
    if (!user || !isPasswordVerified) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { passwordHash, ...result } = user;
    return result;
  }

  async login(body: LoginDto): Promise<TokensTypes> {
    const user = await this.validateUser(body.email, body.password);

    return this.tokenService.checkSessionCountAndSetTokens({
      ...user,
      userAgent: body.userAgent,
      deviceId: body.deviceId,
      ip: body.ip,
    });
  }
}
