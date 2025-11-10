import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '@/user/entities/user.entity';

export const PossibleRolesEnum = {
  user: 'user',
  admin: 'admin',
} as const;

export type PossibleRoles = keyof typeof PossibleRolesEnum;

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: PossibleRoles;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
}
