import { Controller, Post, Body, Res, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Response, Request } from 'express';
import { AuthGuard } from '@nestjs/passport';
import {ApiCookieAuth, ApiOperation, ApiResponse, ApiTags} from "@nestjs/swagger";
import {LoginDto} from "@/auth/dto/login.dto";
import {loginMessage} from "@/auth/models/login.model";

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user and set access & refresh cookies' })
  @ApiResponse({ status: 200, description: 'Logged in successfully' })
  async login(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response): Promise<loginMessage> {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) return { message: 'Invalid credentials' };

    const tokens = await this.authService.generateTokens(user);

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

    return { message: 'Logged in' };
  }

  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token using refresh cookie' })
  @ApiCookieAuth('Refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<loginMessage> {
    const refreshToken = req.cookies?.Refresh;
    const tokens = await this.authService.refreshToken(refreshToken);
    if (!tokens) return { message: 'Invalid refresh token' };

    res.cookie('Authentication', tokens.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000,
    });

    return { message: 'Access token refreshed' };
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
