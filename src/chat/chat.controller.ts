import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { RequestUser } from '@/user/decorators/request.user';
import { PasswordlessUser } from '@/user/types/passwordless-user.types';
import { JwtAccessGuard } from '@/auth/guards/jwt-access.guard';
import { ApiOperation } from '@nestjs/swagger';

@Controller('chat')
@UseGuards(JwtAccessGuard)
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Get chat id' })
  async getOrCreateChat(
    @RequestUser() user: PasswordlessUser,
    @Body() body: { contactId: string },
  ) {
    const userId = user.id;
    const chat = await this.chatService.getOrCreateChat(userId, body.contactId);
    return { chatId: chat.id };
  }
}
