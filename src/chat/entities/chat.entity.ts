import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Unique,
} from 'typeorm';

@Entity('chats')
@Unique(['user1_id', 'user2_id'])
export class Chat {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  user1_id: string;

  @Column()
  user2_id: string;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;
}
