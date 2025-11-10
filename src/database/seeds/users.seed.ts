import { DataSource } from 'typeorm';
import * as argon2 from 'argon2';
import { User } from '@/user/entities/user.entity';
import { Seeder } from 'typeorm-extension';
import { Role } from '@/user/entities/role.entity';
import * as crypto from 'crypto';

function sha256(str: string): string {
  return crypto.createHash('sha256').update(str).digest('hex');
}

function addPepper(clientHash: string, pepper: string): string {
  return crypto.createHmac('sha256', pepper).update(clientHash).digest('hex');
}

export default class UserSeeder implements Seeder {
  async run(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);
    const roleRepository = dataSource.getRepository(Role);

    const adminRole = await roleRepository.findOne({
      where: { name: 'admin' },
    });
    const userRole = await roleRepository.findOne({ where: { name: 'user' } });
    const PEPPER = process.env.PHONE_HASH_SECRET || 'default_pepper';

    const usersData = [
      {
        email: 'admin@example.com',
        password: 'Admin123!',
        phone: '380501111111',
        firstname: 'Admin',
        lastname: 'User',
        nickname: 'admin_master',
        role: adminRole,
      },
      {
        email: 'test@example.com',
        password: 'Test123!',
        phone: '380931234567',
        firstname: 'Test',
        lastname: 'User',
        nickname: 'test_user',
        role: userRole,
      },
      {
        email: 'ashur@gmail.com',
        password: 'Test123!',
        phone: '380637134743',
        firstname: 'Ashur',
        lastname: '',
        nickname: 'Sinary',
        role: userRole,
      },
    ];

    const users = [];

    for (const u of usersData) {
      const clientHash = sha256(u.phone);
      const phoneHash = addPepper(clientHash, PEPPER);

      users.push({
        email: u.email,
        passwordHash: await argon2.hash(u.password),
        firstname: u.firstname,
        lastname: u.lastname,
        phoneHash,
        nickname: u.nickname,
        role: u.role,
      });
    }

    await userRepository.upsert(users, { conflictPaths: ['email'] });

    console.log('✅ Users seeded successfully');
  }
}
