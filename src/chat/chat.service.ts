import { Injectable } from '@nestjs/common';
import { Chat } from './entities/chat.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ChatService {
  constructor(
    @InjectRepository(Chat) private readonly chatRepository: Repository<Chat>,
  ) {}

  async getOrCreateChat(userA: string, userB: string): Promise<Chat> {
    const [user1_id, user2_id] = [userA, userB].sort();

    let chat = await this.chatRepository.findOne({
      where: { user1_id, user2_id },
    });
    if (!chat) {
      chat = this.chatRepository.create({ user1_id, user2_id });
      await this.chatRepository.save(chat);
    }
    console.log('chat', chat);
    return chat;
  }
}
