import { Controller, Post, Body, Req } from '@nestjs/common';
import { ChatService } from './chat.service';
import { Request } from 'express';
import { RequestUser } from '@/user/decorators/request.user';
import { PasswordlessUser } from '@/user/types/passwordless-user.types';

@Controller('chat')
export class ChatController {
  constructor(private chatService: ChatService) {}

  @Post()
  async getOrCreateChat(
    @RequestUser() user: PasswordlessUser,
    @Body() body: { contactId: string },
  ) {
    const userId = user.id;
    const chat = await this.chatService.getOrCreateChat(userId, body.contactId);
    return { chatId: chat.id };
  }
}
