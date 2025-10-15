import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {User} from "@/user/entities/user.entity";
import {Role} from "@/user/entities/role.entity";
import {UserService} from "@/user/user.service";
import {UserController} from "@/user/user.controller";
import {UserRepository} from "@/user/user.repository";
import {HashService} from "@/hashing/hash.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role]),
  ],
  providers: [UserService, UserRepository, HashService],
  controllers: [UserController],
  exports: [UserService]
})
export class UserModule {}