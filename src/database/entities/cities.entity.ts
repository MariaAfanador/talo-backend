import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Entities } from '@/shared/enums/entities.enum';
import { States } from './states.entity';
import { Users } from './users.entity';
import { Jobs } from './jobs.entity';

@Entity({ name: Entities.CITIES })
export class Cities {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @ManyToOne(() => States, (states) => states.cities)
  @JoinColumn({ name: 'states_id' })
  states: States;

  @OneToMany(() => Users, (users) => users.cities)
  users: Users[];

  @OneToMany(() => Jobs, (jobs) => jobs.cities)
  jobs: Jobs[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
