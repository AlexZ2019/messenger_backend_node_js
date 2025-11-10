import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { RefreshToken } from '@/auth/entities/refresh-token.entity';
import BaseEntity from '@/common/baseEntity';
import { Role } from '@/user/entities/role.entity';

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  email: string;

  @Column()
  firstname: string;

  @Column()
  lastname: string;

  @Column()
  passwordHash: string;

  @Column({ unique: true })
  phoneHash: string;

  @Column({ unique: true })
  nickname: string;

  @OneToMany(() => RefreshToken, (refreshToken) => refreshToken.user)
  refreshTokens: RefreshToken[];

  @ManyToOne(() => Role, (role) => role.users, { eager: true })
  @JoinColumn({ name: 'roleId' })
  role: Role;
}
