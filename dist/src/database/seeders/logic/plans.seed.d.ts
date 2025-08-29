import { DataSource } from 'typeorm';
import { Plans } from '@/database/entities/plans.entity';
export declare const seedPlans: (dataSource: DataSource) => Promise<Plans[]>;
