import {ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import {UserRepository} from "@/user/user.repository";
import {User} from "@/user/entities/user.entity";
import {CreateUser} from "@/user/types/create-user.types";
import * as argon2 from 'argon2';
import {PasswordlessUser} from "@/user/types/passwordless-user.types";
import {Repository} from "typeorm";
import {Role} from "@/user/entities/role.entity";
import {InjectRepository} from "@nestjs/typeorm";
import * as crypto from 'crypto';
import {AppConfigService} from "@/config/application/service/config.service";

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    @InjectRepository(Role) private readonly roleRepository: Repository<Role>,
    private readonly configService: AppConfigService,
  ) {}

  async getUserById(id: string): Promise<User> {
    return this.userRepository.getUserById(id)
  }

  async getUserByEmail(email: string): Promise<User> {
    return this.userRepository.getUserByEmail(email)
  }

  async createUser(user: CreateUser): Promise<void> {
    const existedUser = await this.userRepository.getUserByEmail(user.email);
    if (existedUser) throw new ConflictException("User already exists");
    const passwordHash = await argon2.hash(user.password);
    const userRole = await this.roleRepository.findOneBy({ name: "user" });

    //TODO: create hash service
    const PEPPER = this.configService.getPhoneHashSecret()
    const normalized = user.phone.replace(/\D/g, '');
    const hashUserPhone = crypto
      .createHmac('sha256', PEPPER)
      .update(normalized)
      .digest('hex')

    await this.userRepository.save({
      email: user.email,
      passwordHash,
      role: userRole,
      phoneHash: hashUserPhone
    })
  }

  async updateUser(user: PasswordlessUser): Promise<void> {
    const existedUser = await this.userRepository.getUserById(user.id);
    if (!existedUser) throw new NotFoundException("User does not exists");
    await this.userRepository.update({ id: existedUser.id }, user);
  }

  async deleteUser(id: string): Promise<void> {
    const existedUser = await this.userRepository.getUserById(id);
    if (!existedUser) throw new NotFoundException("User does not exists");
    await this.userRepository.delete({ id: existedUser.id });
  }
}
