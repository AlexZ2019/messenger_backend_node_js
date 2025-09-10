import {Module} from '@nestjs/common';
import {AppController} from './app.controller';
import {AppService} from './app.service';
import {DatabaseModule} from "./database/database.module";
import {LoggerModule} from "nestjs-pino";
import {AppConfigService} from "./config/application/service/config.service";
import {AppConfigModule} from "./config/config.module";
import {AuthModule} from "./auth/auth.module";
import {UserModule} from "@/user/user.module";

@Module({
  imports: [
    AppConfigModule.forRoot(),
    DatabaseModule.forRoot(),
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
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
