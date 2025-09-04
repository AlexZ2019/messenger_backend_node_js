import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config'
import {TypeOrmModule} from "@nestjs/typeorm";
import {DatabaseModule} from "./database/database.module";
import {LoggerModule} from "nestjs-pino";
import {AppConfigService} from "./config/application/service/config.service";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    LoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: async (configService: AppConfigService) => ({
        pinoHttp: {
          level: configService.getLogLevel(),
          autoLogging: false,
        },
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
