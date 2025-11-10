import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './services/auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from '@/auth/strategies/jwt-access.strategy';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RefreshToken } from '@/auth/entities/refresh-token.entity';
import { TokenService } from '@/auth/services/token.service';
import { UserRepository } from '@/user/user.repository';
import { UserService } from '@/user/services/user.service';
import { CookiesService } from '@/auth/services/cookies.service';
import { Role } from '@/user/entities/role.entity';
import { HashService } from '@/hashing/hash.service';

@Module({
  imports: [
    PassportModule,
    JwtModule,
    TypeOrmModule.forFeature([RefreshToken, Role]),
  ],
  providers: [
    AuthService,
    JwtStrategy,
    TokenService,
    UserRepository,
    UserService,
    CookiesService,
    HashService,
  ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
