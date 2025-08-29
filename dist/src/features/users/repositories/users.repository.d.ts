import { Users } from '@/database/entities/users.entity';
import { QueryFiltersDto } from '@/shared/dtos/query-filters.dto';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import { DeepPartial, FindOneOptions, FindOptionsSelect, Repository } from 'typeorm';
export declare class UsersRepository {
    private repository;
    constructor(repository: Repository<Users>);
    find(paginationQueryDto: PaginationQueryDto): Promise<import("nestjs-typeorm-paginate").Pagination<Users, import("nestjs-typeorm-paginate").IPaginationMeta>>;
    getByCategories(paginationQueryDto: PaginationQueryDto, queryFiltersDto: QueryFiltersDto): Promise<import("nestjs-typeorm-paginate").Pagination<Users, import("nestjs-typeorm-paginate").IPaginationMeta>>;
    findOne(options: FindOneOptions<Users>): Promise<Users | null>;
    findById(id: string, select?: FindOptionsSelect<Users>): Promise<Users | null>;
    findByEmail(email: string, select?: FindOptionsSelect<Users>): Promise<Users | null>;
    create(entityLike: DeepPartial<Users>): Promise<Users>;
    update(id: string, user: Partial<Users>): Promise<import("typeorm").UpdateResult>;
    incrementTokenVersion(id: string): Promise<import("typeorm").UpdateResult>;
}
