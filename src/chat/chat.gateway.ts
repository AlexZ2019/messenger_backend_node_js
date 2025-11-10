import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway()
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('joinChat')
  joinChat(@MessageBody() data: { chatId: string }) {
    this.server.in(data.chatId).socketsJoin(data.chatId);
  }

  @SubscribeMessage('sendMessage')
  sendMessage(
    @MessageBody() data: { chatId: string; senderId: string; text: string },
  ) {
    this.server.to(data.chatId).emit('message', data);
  }
}
