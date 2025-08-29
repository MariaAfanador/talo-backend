import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Entities } from '@/shared/enums/entities.enum';
import { Jobs } from './jobs.entity';
import { Users } from './users.entity';

@Entity({ name: Entities.CATEGORIES })
export class Categories {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @ManyToMany(() => Users, (users) => users.categories)
  users: Users[];

  @ManyToMany(() => Jobs, (jobs) => jobs.categories)
  jobs: Jobs[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
