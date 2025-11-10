import { AllowedRoles } from './allowed-roles.decorator';
import { UseGuards, applyDecorators } from '@nestjs/common';
import { JwtAccessGuard } from '@/auth/guards/jwt-access.guard';
import { RoleGuard } from '@/user/guards/role.guard';

export function AdminOnly() {
  return applyDecorators(
    AllowedRoles(['admin']),
    UseGuards(JwtAccessGuard, RoleGuard),
  );
}
