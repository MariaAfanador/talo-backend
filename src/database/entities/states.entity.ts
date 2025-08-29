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
import { Countries } from './countries.entity';
import { Cities } from './cities.entity';

@Entity({ name: Entities.STATES })
export class States {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @ManyToOne(() => Countries, (countries) => countries.states)
  @JoinColumn({ name: 'countries_id' })
  countries: Countries;

  @OneToMany(() => Cities, (cities) => cities.states)
  cities: Cities[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
