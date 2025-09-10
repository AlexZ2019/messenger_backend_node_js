import {Module} from '@nestjs/common';
import {JwtModule} from '@nestjs/jwt';
import {AuthService} from './auth.service';
import {AuthController} from './auth.controller';
import {PassportModule} from '@nestjs/passport';
import {JwtStrategy} from "@/auth/strategies/jwt-access.strategy";
import {TypeOrmModule} from "@nestjs/typeorm";
import {RefreshToken} from "@/auth/entities/refresh-token.entity";
import {TokenService} from "@/auth/token.service";

@Module({
  imports: [
    PassportModule,
    JwtModule,
    TypeOrmModule.forFeature([RefreshToken]),
  ],
  providers: [AuthService, JwtStrategy, TokenService],
  controllers: [AuthController],
  exports: [AuthService]
})
export class AuthModule {}
