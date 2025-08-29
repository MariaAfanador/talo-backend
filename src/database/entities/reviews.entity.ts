import { Entities } from '@/shared/enums/entities.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { Users } from './users.entity';
import { Jobs } from './jobs.entity';

@Entity({ name: Entities.REVIEWS })
export class Reviews {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int' })
  rating: number;

  @Column({ type: 'text', nullable: true })
  comment?: string;

  @ManyToOne(() => Users, (users) => users.writtenReviews)
  @JoinColumn({ name: 'reviewer_id' })
  reviewer: Users;

  @ManyToOne(() => Users, (users) => users.receivedReviews)
  @JoinColumn({ name: 'reviewed_id' })
  reviewed: Users;

  @ManyToOne(() => Jobs, (jobs) => jobs.reviews)
  @JoinColumn({ name: 'jobs_id' })
  jobs: Jobs;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
