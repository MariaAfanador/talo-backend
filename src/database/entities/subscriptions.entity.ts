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
import { Plans } from './plans.entity';
@Entity({ name: Entities.SUBSCRIPTIONS })
export class Subscriptions {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Users, (users) => users.subscriptions)
  @JoinColumn({ name: 'users_id' })
  users: Users;

  @ManyToOne(() => Plans, (plans) => plans.subscriptions)
  @JoinColumn({ name: 'plans_id' })
  plans: Plans;

  @Column({ name: 'start_date', type: 'timestamp' })
  startDate: Date;

  @Column({ name: 'end_date', type: 'timestamp' })
  endDate: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
