import { NestFactory } from '@nestjs/core';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';
import { AppConfigService } from './config/application/service/config.service';
import { setCors } from './setup/cors';
import helmet from 'helmet';
import { setupSwagger } from './setup/swagger';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  const logger = app.get(Logger);
  app.useLogger(logger);
  const configService = app.get(AppConfigService);
  app.use(cookieParser(configService.getCookieSecret));

  app.setGlobalPrefix('api/');
  // applyGlobalFilters(app, configService);

  setCors(app, configService);
  app.use(helmet({}));
  if (!configService.isProduction) {
    setupSwagger(app);
  }

  const env = configService.nodeEnv();

  const port = configService.getAppPort();
  await app.listen(port);
}
bootstrap();
