import { DataSource } from 'typeorm';
import { Users } from '@/database/entities/users.entity';
import { Cities } from '@/database/entities/cities.entity';
import { Categories } from '@/database/entities/categories.entity';
export declare const seedUsers: (dataSource: DataSource, cities: Cities[], categories: Categories[]) => Promise<Users[]>;
