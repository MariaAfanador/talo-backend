import { Cities } from '@/database/entities/cities.entity';
import { DeepPartial, FindOptionsOrder, FindOptionsSelect, Repository } from 'typeorm';
export declare class CitiesRepository {
    private repository;
    constructor(repository: Repository<Cities>);
    find(order?: FindOptionsOrder<Cities>): Promise<Cities[]>;
    findById(id: string, select?: FindOptionsSelect<Cities>): Promise<Cities | null>;
    findByName(name: string, select?: FindOptionsSelect<Cities>): Promise<Cities | null>;
    create(entityLike: DeepPartial<Cities>): Promise<Cities>;
    update(id: string, city: Partial<Cities>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
