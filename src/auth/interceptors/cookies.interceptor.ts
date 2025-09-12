import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import {CookiesService} from "@/auth/services/cookies.service";

@Injectable()
export class SetCookiesInterceptor implements NestInterceptor {
  constructor(private readonly cookiesService: CookiesService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest();
    const res = ctx.getResponse();

    return next.handle().pipe({
      finalize: () => {
        if (req.tokens) {
          this.cookiesService.setAuthCookies(res, req.tokens);
        }
      },
    } as any);
  }
}
