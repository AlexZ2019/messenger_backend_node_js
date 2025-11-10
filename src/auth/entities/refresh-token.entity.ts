import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { User } from '@/user/entities/user.entity';
import BaseEntity from '@/common/baseEntity';

@Entity('refresh_tokens')
export class RefreshToken extends BaseEntity {
  @Column()
  token: string;

  @Column({ type: 'timestamp' })
  expiresAt: Date;

  @Column()
  userId: string;

  @Column()
  userAgent: string;

  @Column()
  ip: string;

  @Column()
  deviceId: string;

  @ManyToOne(() => User, (user) => user.refreshTokens, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;
}
