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
    const [user1Id, user2Id] = [userA, userB].sort();

    let chat = await this.chatRepository.findOne({
      where: { user1Id, user2Id },
    });
    if (!chat) {
      chat = this.chatRepository.create({ user1Id, user2Id });
      await this.chatRepository.save(chat);
    }

    return chat;
  }
}
