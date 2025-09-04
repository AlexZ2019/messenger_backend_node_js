import { AppConfigService } from '../config/application/service/config.service';
import { INestApplication } from '@nestjs/common';

export function setCors(
  app: INestApplication,
  configService: AppConfigService,
): void {
  const allowedUrls = configService.allowedUrls;

  app.enableCors({
    allowedHeaders: ['origin', 'content-type', 'accept'],
    origin: allowedUrls,
    credentials: true,
    methods: ['GET', 'PUT', 'POST', 'PATCH', 'DELETE'],
  });
}
