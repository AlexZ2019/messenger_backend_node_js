import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { User } from '@/user/entities/user.entity';

@Injectable()
export class UserRepository extends Repository<User> {
  constructor(private readonly dataSource: DataSource) {
    super(User, dataSource.createEntityManager());
  }

  async getUserById(id: string): Promise<User> {
    return await this.findOne({
      where: { id },
      select: {
        id: true,
        email: true,
        firstname: true,
        lastname: true,
        role: true,
      },
    });
  }

  async getUserByEmail(email: string): Promise<User> {
    return await this.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        firstname: true,
        lastname: true,
        passwordHash: true,
        role: true,
      },
    });
  }
}
