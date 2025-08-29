import { DataSource } from 'typeorm';
import { Countries } from '@/database/entities/countries.entity';
export declare const seedCountries: (dataSource: DataSource) => Promise<Countries[]>;
