import { States } from '@/database/entities/states.entity';
import { DeepPartial, FindOptionsOrder, FindOptionsSelect, Repository } from 'typeorm';
export declare class StatesRepository {
    private repository;
    constructor(repository: Repository<States>);
    find(order?: FindOptionsOrder<States>): Promise<States[]>;
    findById(id: string, select?: FindOptionsSelect<States>): Promise<States | null>;
    findByName(name: string, select?: FindOptionsSelect<States>): Promise<States | null>;
    create(entityLike: DeepPartial<States>): Promise<States>;
    update(id: string, category: Partial<States>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
