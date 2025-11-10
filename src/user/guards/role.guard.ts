import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PossibleRoles } from '@/user/entities/role.entity';
import { ROLES_KEY } from '@/user/decorators/allowed-roles.decorator';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const allowedRoles = this.reflector.get<PossibleRoles[]>(
      ROLES_KEY,
      context.getHandler(),
    );

    if (!allowedRoles || allowedRoles.length === 0) return true;

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.role) return false;

    const userRole: PossibleRoles = user.role.name as PossibleRoles;

    return allowedRoles.includes(userRole);
  }
}
