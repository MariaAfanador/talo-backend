import { Categories } from '@/database/entities/categories.entity';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import { DeepPartial, FindOptionsSelect, Repository } from 'typeorm';
export declare class CategoriesRepository {
    private repository;
    constructor(repository: Repository<Categories>);
    find(paginationQueryDto: PaginationQueryDto): Promise<import("nestjs-typeorm-paginate").Pagination<Categories, import("nestjs-typeorm-paginate").IPaginationMeta>>;
    findById(id: string, select?: FindOptionsSelect<Categories>): Promise<Categories | null>;
    findByName(name: string, select?: FindOptionsSelect<Categories>): Promise<Categories | null>;
    create(entityLike: DeepPartial<Categories>): Promise<Categories>;
    update(id: string, category: Partial<Categories>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
