import { DataSource } from 'typeorm';
import * as argon2 from 'argon2';
import { User } from '@/user/entities/user.entity';
import {Seeder} from "typeorm-extension";

export default class UserSeeder implements Seeder {
  async run(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);
    const users = [
      {
        email: 'admin@example.com',
        passwordHash: await argon2.hash('Admin123!'),
        firstname: 'Admin',
        lastname: 'User',
      },
      {
        email: 'test@example.com',
        passwordHash: await argon2.hash('Test123!'),
        firstname: 'Test',
        lastname: 'User',
      },
    ];

    await userRepository.upsert(users, {
      conflictPaths: ['email'],
    });

    console.log('✅ Users seeded successfully');
  }
}
