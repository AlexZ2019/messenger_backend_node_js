import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ContactsService } from '@/user/services/contact.service';
import { RequestUser } from '@/user/decorators/request.user';
import { PasswordlessUser } from '@/user/types/passwordless-user.types';
import { JwtAccessGuard } from '@/auth/guards/jwt-access.guard';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { LocalContactDto } from '@/user/dto/localContact.dto';
import { JoiValidationPipe } from '@/common/pipes/joi-validation.pipe';
import { UploadContactsSchema } from '@/user/schema/contact.schema';

@Controller('contacts')
export class ContactsController {
  constructor(private contactsService: ContactsService) {}

  @Post()
  @UseGuards(JwtAccessGuard)
  @ApiOperation({ summary: 'Sync user contacts' })
  @ApiOkResponse()
  async uploadContacts(
    @Body(new JoiValidationPipe(UploadContactsSchema))
    localContacts: LocalContactDto[],
    @RequestUser() user: PasswordlessUser,
  ): Promise<Contact[]> {
    return this.contactsService.findExistingContacts(user.id, localContacts);
  }
}
