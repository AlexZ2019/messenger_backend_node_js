import {Injectable, UnauthorizedException} from '@nestjs/common';
import * as argon2 from 'argon2';
import {Response} from "express";
import {LoginDto} from "@/auth/dto/login.dto";
import {TokenService} from "@/auth/token.service";

@Injectable()
export class AuthService {
  constructor(
   private tokenService: TokenService,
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

  async login(body: LoginDto) {
    const user = await this.validateUser(body.email, body.password);
    if (!user) throw new UnauthorizedException();

    const tokens = await this.tokenService.renewTokens(user);
    return { message: 'Logged in', tokens };
  }
}
