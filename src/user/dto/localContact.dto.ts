import { ApiProperty } from '@nestjs/swagger';

export class LocalContactDto {
  @ApiProperty({
    description: 'Hash',
    type: 'string',
    example: '123456',
  })
  phoneHash: string;

  @ApiProperty({
    description: 'Local name',
    type: 'string',
    example: 'username',
  })
  localName: string;
}
