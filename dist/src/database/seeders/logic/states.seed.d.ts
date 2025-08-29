import { DataSource } from 'typeorm';
import { States } from '@/database/entities/states.entity';
import { Countries } from '@/database/entities/countries.entity';
export declare const seedStates: (dataSource: DataSource, countries: Countries[]) => Promise<States[]>;
