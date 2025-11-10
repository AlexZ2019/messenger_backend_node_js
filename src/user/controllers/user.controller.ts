import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAccessGuard } from '@/auth/guards/jwt-access.guard';
import { UserService } from '@/user/services/user.service';
import { PasswordlessUser } from '@/user/types/passwordless-user.types';
import { RequestUser } from '@/user/decorators/request.user';
import { CreateUserSchema } from '@/user/schema/create-user.schema';
import { JoiValidationPipe } from '@/common/pipes/joi-validation.pipe';
import { CreateUser } from '@/user/types/create-user.types';
import { UserSchema } from '@/user/schema/user.schema';

@ApiTags('user')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOperation({ summary: 'Get a user' })
  @ApiCookieAuth('Authentication')
  @ApiUnauthorizedResponse({
    description:
      'Unathorized - Will occurr, when a user is not logged in. I.e., valid cookies are missing',
  })
  @UseGuards(JwtAccessGuard)
  async getUser(
    @RequestUser() user: PasswordlessUser,
  ): Promise<PasswordlessUser> {
    return this.userService.getUserById(user.id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiOkResponse()
  async createUser(
    @Body(new JoiValidationPipe(CreateUserSchema)) body: CreateUser,
  ): Promise<void> {
    await this.userService.createUser(body);
  }

  @Patch()
  @ApiOperation({ summary: 'Update a user' })
  @ApiOkResponse()
  @ApiCookieAuth('Authentication')
  @UseGuards(JwtAccessGuard)
  async updateUser(
    @Body(new JoiValidationPipe(UserSchema)) body: PasswordlessUser,
  ): Promise<void> {
    await this.userService.updateUser(body);
  }

  @Delete()
  @ApiOperation({ summary: 'Delete a user' })
  @ApiOkResponse()
  @ApiCookieAuth('Authentication')
  @UseGuards(JwtAccessGuard)
  async deleteUser(@RequestUser() user: PasswordlessUser): Promise<void> {
    await this.userService.deleteUser(user.id);
  }
}
