import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Entities } from '@/shared/enums/entities.enum';
import { Subscriptions } from './subscriptions.entity';
@Entity({ name: Entities.Plans })
export class Plans {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'text', nullable: true })
  image?: string;

  @Column({ name: 'duration_days', type: 'int', default: 30 })
  durationDays: number;

  @OneToMany(() => Subscriptions, (subscriptions) => subscriptions.plans)
  subscriptions: Subscriptions[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
