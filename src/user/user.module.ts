import {Module} from "@nestjs/common";
import {TypeOrmModule} from "@nestjs/typeorm";
import {User} from "@/user/entities/user.entity";
import {UserService} from "@/user/user.service";
import {UserController} from "@/user/user.controller";
import {UserRepository} from "@/user/user.repository";

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
  ],
  providers: [UserService, UserRepository],
  controllers: [UserController],
  exports: [UserService]
})
export class UserModule {}