import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Entities } from '@/shared/enums/entities.enum';
import { Categories } from './categories.entity';
import { Users } from './users.entity';
import { JobsStatus } from '@/shared/enums/jobs.enum';
import { Reviews } from './reviews.entity';
import { Cities } from './cities.entity';

@Entity({ name: Entities.JOBS })
export class Jobs {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 200, unique: true })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'varchar', length: 200, default: JobsStatus.ENABLED })
  status: JobsStatus;

  @Column({ type: 'varchar', length: 200 })
  location: string;

  @Column({ name: 'is_remote', type: 'boolean', default: false })
  isRemote: boolean;

  @ManyToOne(() => Users, (users) => users.jobs)
  @JoinColumn({ name: 'users_id' })
  users: Users;

  @ManyToOne(() => Cities, (cities) => cities.jobs)
  @JoinColumn({ name: 'cities_id' })
  cities?: Cities;

  @ManyToMany(() => Categories, (categories) => categories.jobs)
  @JoinTable({
    name: Entities.JOBS_CATEGORIES,
    joinColumn: { name: 'jobs_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'categories_id', referencedColumnName: 'id' },
  })
  categories: Categories[];

  @OneToMany(() => Reviews, (reviews) => reviews.jobs)
  reviews: Reviews[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
