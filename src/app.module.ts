import {Module} from '@nestjs/common';
import {DatabaseModule} from "./database/database.module";
import {LoggerModule} from "nestjs-pino";
import {AppConfigService} from "./config/application/service/config.service";
import {AppConfigModule} from "./config/config.module";
import {AuthModule} from "./auth/auth.module";
import {UserModule} from "@/user/user.module";
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    AppConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule.forRoot(),
    ScheduleModule.forRoot(),
    AuthModule,
    LoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: async (configService: AppConfigService) => ({
        pinoHttp: {
          level: configService.getLogLevel(),
          autoLogging: false,
        },
      }),
    }),
    UserModule
  ],
})
export class AppModule {}
