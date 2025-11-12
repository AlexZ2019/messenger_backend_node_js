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

interface Message {
  chatId: string;
  senderId: string;
  text: string;
  createdAt: string;
}

@WebSocketGateway({
  cors: { origin: '*' },
  path: '/chat',
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(ChatGateway.name);

  // Зберігаємо повідомлення (для продакшена краще база)
  private chatsMessages = new Map<string, Message[]>(); // chatId => messages
  private userSockets = new Map<string, Socket>();      // userId => socket

  async handleConnection(client: Socket) {
    this.logger.log(`🟢 Client connected: ${client.id}`);
    client.emit('connection', { status: 'connected', clientId: client.id });
  }

  async handleDisconnect(client: Socket) {
    this.logger.log(`🔴 Client disconnected: ${client.id}`);
    // видаляємо користувача з map
    for (const [userId, socket] of this.userSockets.entries()) {
      if (socket.id === client.id) {
        this.userSockets.delete(userId);
        break;
      }
    }
  }

  // Реєструємо користувача на сервері
  @SubscribeMessage('register')
  registerUser(
    @MessageBody() data: { userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    if (!data.userId) return;
    this.userSockets.set(data.userId, client);

    // Надсилаємо останні повідомлення з усіх чатів цього користувача
    for (const [chatId, messages] of this.chatsMessages.entries()) {
      const messagesForUser = messages.filter(msg => msg.senderId !== data.userId);
      if (messagesForUser.length) {
        client.emit('messageHistory', { chatId, messages: messagesForUser });
      }
    }
  }

  @SubscribeMessage('joinChat')
  joinChat(
    @MessageBody() data: { chatId: string },
    @ConnectedSocket() client: Socket,
  ) {
    if (!data.chatId) return { status: 'error', message: 'No chatId' };
    client.join(data.chatId);

    const messages = this.chatsMessages.get(data.chatId) || [];
    client.emit('messageHistory', { chatId: data.chatId, messages });

    this.logger.log(`Client ${client.id} joined chat ${data.chatId}`);
    return { status: 'success', chatId: data.chatId };
  }

  @SubscribeMessage('sendMessage')
  sendMessage(@MessageBody() data: Message) {
    if (!data.chatId) return { status: 'error', message: 'No chatId' };

    const messages = this.chatsMessages.get(data.chatId) || [];
    messages.push(data);
    this.chatsMessages.set(data.chatId, messages);

    this.logger.log(`Message to chat ${data.chatId}`, {
      from: data.senderId,
      text: data.text,
    });

    for (const socket of this.userSockets.values()) {
      socket.emit('message', data);
    }

    return { status: 'delivered', chatId: data.chatId };
  }
}
