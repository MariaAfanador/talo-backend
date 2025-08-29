import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Entities } from '@/shared/enums/entities.enum';
import { Users } from './users.entity';

@Entity({ name: Entities.MESSAGES })
export class Messages {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ name: 'is_read', type: 'boolean', default: false })
  isRead: boolean;

  @ManyToOne(() => Users, (users) => users.sentMessages)
  @JoinColumn({ name: 'sender_id' })
  sender: Users;

  @ManyToOne(() => Users, (users) => users.receivedMessages)
  @JoinColumn({ name: 'receiver_id' })
  receiver: Users;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
