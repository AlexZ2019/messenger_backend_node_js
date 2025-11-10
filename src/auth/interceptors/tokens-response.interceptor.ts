import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CookiesService } from '@/auth/services/cookies.service';

@Injectable()
export class TokensResponseInterceptor implements NestInterceptor {
  constructor(private readonly cookiesService: CookiesService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest();
    const res = ctx.getResponse();

    return next.handle().pipe(
      map((data) => {
        const tokens = data?.tokens || req.tokens;
        const meta = data?.meta || req.meta || {};
        if (meta.clientType === 'web') {
          this.cookiesService.setAuthCookies(res, tokens);
        }

        if (meta.clientType === 'mobile') {
          return tokens;
        }
      }),
    );
  }
}
