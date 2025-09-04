// import { INestApplication } from "@nestjs/common";
// import {AppConfigService} from "../config/application/service/config.service";
// import {Logger} from "nestjs-pino";
//
//
// export function applyGlobalFilters(
//   app: INestApplication,
//   configService: AppConfigService,
// ): void {
//   const logger = new Logger('EXCEPTION_FILTER');
//
//   app.useGlobalFilters(
//     new MainExceptionFilter(logger, configService),
//     new DomainExceptionsFilter(configService),
//   );
// }
