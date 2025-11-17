import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { CacheService } from '@/cache/cache.service';

interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  receiverId: string;
  createdAt: string;
}

@WebSocketGateway({ cors: { origin: '*' }, path: '/chat' })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(ChatGateway.name);
  private userSockets = new Map<string, Socket>();

  constructor(private readonly cacheService: CacheService) {}

  async handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    client.emit('connection', { status: 'connected', clientId: client.id });
  }

  async handleDisconnect(client: Socket) {
    for (const [userId, socket] of this.userSockets.entries()) {
      if (socket.id === client.id) {
        this.userSockets.delete(userId);
        break;
      }
    }
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('register')
  async registerUser(
    @MessageBody() data: { userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    if (!data.userId) return;
    this.userSockets.set(data.userId, client);

    const undelivered: Message[] =
      (await this.cacheService.get(`undelivered:${data.userId}`)) || [];
    console.log('undelivered', undelivered);
    for (const msg of undelivered) {
      client.emit('message', msg);
    }
    if (undelivered.length) {
      await this.cacheService.del(`undelivered:${data.userId}`);
    }
  }

  @SubscribeMessage('sendMessage')
  async sendMessage(@MessageBody() data: Message) {
    const receiverSocket = this.userSockets.get(data.receiverId);

    if (receiverSocket) {
      receiverSocket.emit('message', data);
    } else {
      const key = `undelivered:${data.receiverId}`;
      const prev: Message[] = (await this.cacheService.get(key)) || [];
      prev.push(data);
      await this.cacheService.set(key, prev);
    }
    return { status: 'delivered', chatId: data.chatId };
  }
}
