import {Injectable, NotFoundException} from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { User } from '@/user/entities/user.entity';
import { HashService } from '@/hashing/hash.service';

@Injectable()
export class ContactsService {
  constructor(
    private dataSource: DataSource,
    private hashService: HashService,
  ) {}

  async findExistingContacts(userId: string, localContacts: LocalContact[]): Promise<Contact[]> {
    const userRepository = this.dataSource.getRepository(User);

    const hashedContacts = localContacts.map(lc => this.hashService.addPaperForHash(lc.phoneHash));

    const existingUsers = await userRepository.find({
      where: { phoneHash: In(hashedContacts) },
    });
    if (!existingUsers.length) throw NotFoundException;
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      for (const contact of existingUsers) {
        if (contact.id === userId) continue;

        await queryRunner.manager
          .createQueryBuilder()
          .insert()
          .into('user_contacts')
          .values({ userId, contactUserId: contact.id })
          .orIgnore()
          .execute();
      }

      await queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }

    return localContacts.map(c => {
      const foundUser = existingUsers.find(u => u.phoneHash === c.phoneHash)
      return {
        id: foundUser.id,
        firstname: foundUser.firstname,
        lastname: foundUser.lastname,
        nickname: foundUser.nickname,
        localName: c.localName,
      }
    })
  }
}
