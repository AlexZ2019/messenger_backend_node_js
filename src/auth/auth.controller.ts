import {Body, Controller, Post, Req, Res, UnauthorizedException, UseInterceptors} from '@nestjs/common';
import {AuthService} from './auth.service';
import {Request, Response} from 'express';
import {ApiCookieAuth, ApiOperation, ApiResponse, ApiTags} from "@nestjs/swagger";
import {LoginDto} from "@/auth/dto/login.dto";
import {loginMessage} from "@/auth/models/login.model";
import {TokenService} from "@/auth/token.service";
import {SetCookiesInterceptor} from "@/auth/cookies.interceptor";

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
  async login(@Body() body: LoginDto): Promise<loginMessage> {
    return this.authService.login(body)
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token using refresh cookie' })
  @ApiCookieAuth('Refresh')
  @UseInterceptors(SetCookiesInterceptor)
  async refresh(@Req() req: Request): Promise<loginMessage> {
    const refreshToken = req.cookies?.Refresh;
    return this.tokenService.refreshToken(refreshToken);
  }

  @Post('logout')
  @ApiOperation({ summary: 'Logout user and clear cookies' })
  @ApiCookieAuth('Authentication')
  logout(@Res({ passthrough: true }) res: Response): loginMessage {
    res.clearCookie('Authentication');
    res.clearCookie('Refresh');
    return { message: 'Logged out' };
  }
}
