import { Jobs } from '@/database/entities/jobs.entity';
import { DeepPartial, FindOptionsOrder, FindOptionsSelect, Repository } from 'typeorm';
export declare class JobsRepository {
    private repository;
    constructor(repository: Repository<Jobs>);
    find(order?: FindOptionsOrder<Jobs>): Promise<Jobs[]>;
    findById(id: string, select?: FindOptionsSelect<Jobs>): Promise<Jobs | null>;
    findByTitle(title: string, select?: FindOptionsSelect<Jobs>): Promise<Jobs | null>;
    create(entityLike: DeepPartial<Jobs>): Promise<Jobs>;
    update(id: string, category: Partial<Jobs>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
