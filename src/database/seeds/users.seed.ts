import { DataSource } from 'typeorm';
import * as argon2 from 'argon2';
import { User } from '@/user/entities/user.entity';
import {Seeder} from "typeorm-extension";
import {Role} from "@/user/entities/role.entity";

export default class UserSeeder implements Seeder {
  async run(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);
    const roleRepository = dataSource.getRepository(Role);

    const adminRole = await roleRepository.findOne({ where: { name: 'admin' } });
    const userRole = await roleRepository.findOne({ where: { name: 'user' } });

    const users = [
      {
        email: 'admin@example.com',
        passwordHash: await argon2.hash('Admin123!'),
        firstname: 'Admin',
        lastname: 'User',
        role: adminRole,
      },
      {
        email: 'test@example.com',
        passwordHash: await argon2.hash('Test123!'),
        firstname: 'Test',
        lastname: 'User',
        role: userRole,
      },
    ];

    await userRepository.upsert(users, {
      conflictPaths: ['email'],
    });

    console.log('✅ Users seeded successfully');
  }
}
