import { DataSource } from 'typeorm';
import { PossibleRolesEnum, Role } from '@/user/entities/role.entity';

export default class RoleSeeder {
  public async run(dataSource: DataSource): Promise<void> {
    const roleRepository = dataSource.getRepository(Role);

    const roles = [
      { name: PossibleRolesEnum['user'] },
      { name: PossibleRolesEnum['admin'] },
    ];

    for (const role of roles) {
      const exists = await roleRepository.findOne({
        where: { name: role.name },
      });
      if (!exists) {
        await roleRepository.save(role);
      }
    }

    console.log('✅ Roles seeded successfully');
  }
}
