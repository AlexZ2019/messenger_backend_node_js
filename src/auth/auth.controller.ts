import {
  Body,
  Controller,
  Post,
  Req,
  Res,
  UnauthorizedException,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { Request, Response } from 'express';
import {
  ApiCookieAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { LoginDto } from '@/auth/dto/login.dto';
import { TokenService } from '@/auth/services/token.service';
import { JwtAccessGuard } from '@/auth/guards/jwt-access.guard';
import { JwtRefreshGuard } from '@/auth/guards/jwt-refresh.guard';
import { RequestUser } from '@/user/decorators/request.user';
import { PasswordlessUser } from '@/user/types/passwordless-user.types';
import { JoiValidationPipe } from '@/common/pipes/joi-validation.pipe';
import { LoginSchema } from '@/auth/schema/login.schema';
import { RequestMeta } from '@/auth/decorators/request-meta.decorator';
import { CustomRequest } from '@/auth/types/request.types';
import { CookiesService } from '@/auth/services/cookies.service';
import { ClientMeta } from '@/auth/types/meta.types';
import { TokensResponseInterceptor } from '@/auth/interceptors/tokens-response.interceptor';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly tokenService: TokenService,
    private readonly cookiesService: CookiesService,
  ) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user and set access & refresh cookies' })
  @ApiResponse({ status: 200, description: 'Logged in successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  @UseInterceptors(TokensResponseInterceptor)
  async login(
    @Body(new JoiValidationPipe(LoginSchema)) body: LoginDto,
    @Req() req: CustomRequest,
    @RequestMeta() meta: ClientMeta,
  ): Promise<void> {
    req.meta = meta;
    req.tokens = await this.authService.login({
      ...body,
      ...meta,
    });
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token using refresh cookie' })
  @ApiCookieAuth('Refresh')
  @UseGuards(JwtRefreshGuard)
  @UseInterceptors(TokensResponseInterceptor)
  async refresh(
    @RequestUser() user: PasswordlessUser,
    @Req() req: CustomRequest,
    @RequestMeta() meta: ClientMeta,
  ): Promise<void> {
    req.meta = meta;
    req.tokens = await this.tokenService.checkSessionCountAndSetTokens({
      ...user,
      ...meta,
    });
  }

  @Post('logout')
  @ApiOperation({ summary: 'Logout user and clear cookies' })
  @ApiCookieAuth('Authentication')
  @UseGuards(JwtAccessGuard)
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<void> {
    const refreshToken = req.cookies?.Refresh;

    if (refreshToken) {
      await this.tokenService.removeToken(refreshToken);
    }

    this.cookiesService.clearAuthCookies(res);
  }
}
