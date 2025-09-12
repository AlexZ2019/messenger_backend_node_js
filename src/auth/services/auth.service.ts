import {Injectable, UnauthorizedException} from '@nestjs/common';
import * as argon2 from 'argon2';
import {LoginDto} from "@/auth/dto/login.dto";
import {TokenService} from "@/auth/services/token.service";
import {UserService} from "@/user/user.service";
import {Tokens} from "@/auth/types/tokens";

@Injectable()
export class AuthService {
  constructor(
   private tokenService: TokenService,
   private userService: UserService,
  ) {
  }

  async validateUser(email: string, password: string) {
    const user = await this.userService.getUserByEmail(email);
    if (!user || !(await argon2.verify(user.passwordHash, password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const { passwordHash, ...result } = user;
    return result;
  }

  async login(body: LoginDto): Promise<Tokens> {
    const user = await this.validateUser(body.email, body.password);

    return this.tokenService.checkSessionCountAndSetTokens({
      ...user,
      userAgent: body.userAgent,
      deviceId: body.deviceId,
      ip: body.ip
    });
  }
}
