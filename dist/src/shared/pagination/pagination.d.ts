import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { PaginationQueryDto } from './pagination.dto';
export interface SearchPaginationOptions<T> extends PaginationQueryDto {
    searchableColumns?: string[];
    search?: string;
}
export declare function pagination<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, options: SearchPaginationOptions<T>): Promise<import("nestjs-typeorm-paginate").Pagination<T, import("nestjs-typeorm-paginate").IPaginationMeta>>;
export declare function paginationRaw<T extends ObjectLiteral>(qb: SelectQueryBuilder<T>, options: SearchPaginationOptions<T>): Promise<import("nestjs-typeorm-paginate").Pagination<T, import("nestjs-typeorm-paginate").IPaginationMeta>>;
