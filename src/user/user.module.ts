import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@/user/entities/user.entity';
import { Role } from '@/user/entities/role.entity';
import { UserService } from '@/user/services/user.service';
import { UserController } from '@/user/controllers/user.controller';
import { UserRepository } from '@/user/user.repository';
import { HashService } from '@/hashing/hash.service';
import { ContactsService } from '@/user/services/contact.service';
import { ContactsController } from '@/user/controllers/contact.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role])],
  providers: [UserService, UserRepository, HashService, ContactsService],
  controllers: [UserController, ContactsController],
  exports: [UserService],
})
export class UserModule {}
