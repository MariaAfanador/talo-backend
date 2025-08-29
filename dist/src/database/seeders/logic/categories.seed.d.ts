import { DataSource } from 'typeorm';
import { Categories } from '@/database/entities/categories.entity';
export declare const seedCategories: (dataSource: DataSource) => Promise<Categories[]>;
