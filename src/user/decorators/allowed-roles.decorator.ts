import { CustomDecorator, SetMetadata } from '@nestjs/common';
import { PossibleRoles } from '@/user/entities/role.entity';

export const ROLES_KEY = 'allowedRoles';

export const AllowedRoles = (roles: PossibleRoles[]): CustomDecorator<string> =>
  SetMetadata(ROLES_KEY, roles);
