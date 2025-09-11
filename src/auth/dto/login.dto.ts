import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'Email address',
    type: 'string',
    example: 'steve@my-domain.com',
  })
  email: string;

  @ApiProperty({
    description: 'User password',
    type: 'string',
    example: 'koI3-$ver7y#kaU',
  })
  password: string;

  userAgent?: string;

  ip?: string | string[];

  deviceId?: string;
}
