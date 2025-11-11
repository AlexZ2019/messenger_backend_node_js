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

@WebSocketGateway({
  cors: { origin: '*' },
  path: '/chat',
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(ChatGateway.name);

  async handleConnection(client: Socket) {
    this.logger.log(`🟢 Client connected: ${client.id}`);
    client.emit('connection', { status: 'connected', clientId: client.id });
  }

  async handleDisconnect(client: Socket) {
    this.logger.log(`🔴 Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinChat')
  async joinChat(
    @MessageBody() data: { chatId: string },
    @ConnectedSocket() client: Socket,
  ) {
    if (!data.chatId) return { status: 'error', message: 'No chatId' };
    await client.join(data.chatId);
    this.logger.log(`Client ${client.id} joined chat ${data.chatId}`);
    return { status: 'success', chatId: data.chatId };
  }

  @SubscribeMessage('sendMessage')
  async sendMessage(@MessageBody() data: any) {
    if (!data.chatId) return { status: 'error', message: 'No chatId' };
    this.logger.log(`Sending message to chat ${data.chatId}`, {
      from: data.senderId,
      text: data.text,
    });
    this.server.to(data.chatId).emit('message', data);
    return { status: 'delivered', chatId: data.chatId };
  }
}
