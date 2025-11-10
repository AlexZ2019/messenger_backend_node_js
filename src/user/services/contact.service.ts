import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { User } from '@/user/entities/user.entity';
import { HashService } from '@/hashing/hash.service';

@Injectable()
export class ContactsService {
  constructor(
    private dataSource: DataSource,
    private hashService: HashService,
  ) {}

  async findExistingContacts(
    userId: string,
    localContacts: LocalContact[],
  ): Promise<Contact[]> {
    const userRepository = this.dataSource.getRepository(User);
    const hashedContacts = localContacts.map((lc) =>
      this.hashService.addPaperForHash(lc.phoneHash),
    );
    const existingUsers = await userRepository.find({
      where: { phoneHash: In(hashedContacts) },
    });

    if (!existingUsers.length) throw new NotFoundException('No contacts found');

    const valuesToInsert = existingUsers.reduce((acc, u) => {
      if (u.id !== userId) {
        acc.push({ userId, contactUserId: u.id });
      }
      return acc;
    }, [] as { userId: string; contactUserId: string }[]);

    if (valuesToInsert.length) {
      await this.dataSource
        .createQueryBuilder()
        .insert()
        .into('user_contacts')
        .values(valuesToInsert)
        .orIgnore()
        .execute();
    }

    const phoneHashToUser = new Map(existingUsers.map((u) => [u.phoneHash, u]));

    return localContacts.reduce<Contact[]>((acc, c) => {
      const foundUser = phoneHashToUser.get(
        this.hashService.addPaperForHash(c.phoneHash),
      );
      if (foundUser) {
        acc.push({
          id: foundUser.id,
          firstname: foundUser.firstname,
          lastname: foundUser.lastname,
          nickname: foundUser.nickname,
          localName: c.localName,
          phoneHash: c.phoneHash,
        });
      }
      return acc;
    }, []);
  }
}
