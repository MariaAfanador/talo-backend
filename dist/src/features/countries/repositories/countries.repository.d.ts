import { Countries } from '@/database/entities/countries.entity';
import { DeepPartial, FindOptionsOrder, FindOptionsSelect, Repository } from 'typeorm';
export declare class CountriesRepository {
    private repository;
    constructor(repository: Repository<Countries>);
    find(order?: FindOptionsOrder<Countries>): Promise<Countries[]>;
    findById(id: string, select?: FindOptionsSelect<Countries>): Promise<Countries | null>;
    findByName(name: string, select?: FindOptionsSelect<Countries>): Promise<Countries | null>;
    create(entityLike: DeepPartial<Countries>): Promise<Countries>;
    update(id: string, country: Partial<Countries>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
