import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('')
    .addApiKey({ type: 'apiKey', name: 'apiKey', in: 'header' }, 'ApiKeyAuth')
    .setDescription('Swagger documentation')
    .setVersion('0.1')
    // .addCookieAuth('')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
}
