import {Body, Controller, Post, Req, Res, UnauthorizedException, UseGuards, UseInterceptors} from '@nestjs/common';
import {AuthService} from './auth.service';
import {Request, Response} from 'express';
import {ApiCookieAuth, ApiOperation, ApiResponse, ApiTags} from "@nestjs/swagger";
import {LoginDto} from "@/auth/dto/login.dto";
import {TokenService} from "@/auth/token.service";
import {SetCookiesInterceptor} from "@/auth/cookies.interceptor";
import {JwtAccessGuard} from "@/auth/guards/jwt-access.guard";
import {JwtRefreshGuard} from "@/auth/guards/jwt-refresh.guard";
import {RequestUser} from "@/user/decorators/request-user";
import {PasswordlessUser} from "@/user/types/passwordless-user.types";
import {JoiValidationPipe} from "@/common/pipes/joi-validation.pipe";
import {LoginSchema} from "@/auth/schema/login.schema";
import {RequestMeta} from "@/auth/decorators/request-meta.decorator";

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private tokenService: TokenService,
  ) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user and set access & refresh cookies' })
  @ApiResponse({ status: 200, description: 'Logged in successfully' })
  @UseInterceptors(SetCookiesInterceptor)
  async login(@Body(new JoiValidationPipe(LoginSchema)) body: LoginDto,
              @Req() req: Request,
              @RequestMeta() meta: { ip: string; userAgent: string },
  ): Promise<void> {
    const userAgent = req.headers['user-agent'];
    const ip = req.headers['x-forwarded-for'] || req.ip;
    (req as any).tokens = await this.authService.login({
      ...body,
      ...meta
    });
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token using refresh cookie' })
  @ApiCookieAuth('Refresh')
  @UseGuards(JwtRefreshGuard)
  @UseInterceptors(SetCookiesInterceptor)
  async refresh(@RequestUser() user: PasswordlessUser,
                @Req() req: Request,
                @RequestMeta() meta: { ip: string; userAgent: string },
  ): Promise<void> {
    (req as any).tokens = await this.tokenService.setTokens({
      ...user,
      ...meta
    });
  }

  @Post('logout')
  @ApiOperation({ summary: 'Logout user and clear cookies' })
  @ApiCookieAuth('Authentication')
  @UseGuards(JwtAccessGuard)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<void> {
    const refreshToken = req.cookies?.Refresh;

    if (refreshToken) {
      try {
        await this.tokenService.removeToken(refreshToken);
      } catch {
        throw new UnauthorizedException();
      }
    }

    res.clearCookie('Authentication');
    res.clearCookie('Refresh');
  }

}
