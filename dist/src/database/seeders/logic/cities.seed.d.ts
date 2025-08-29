import { DataSource } from 'typeorm';
import { Cities } from '@/database/entities/cities.entity';
import { States } from '@/database/entities/states.entity';
export declare const seedCities: (dataSource: DataSource, states: States[]) => Promise<Cities[]>;
