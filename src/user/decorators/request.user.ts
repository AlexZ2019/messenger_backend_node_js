import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { JwtAccessGuard } from '@/auth/guards/jwt-access.guard';

export const RequestUser = createParamDecorator((_, ctx: ExecutionContext) => {
  const user = ctx.switchToHttp().getRequest()?.user;

  if (!user) {
    throw new TypeError(
      `User is missing. Did you add the ${JwtAccessGuard.name} decorator to the function?`,
    );
  }

  return user;
});
