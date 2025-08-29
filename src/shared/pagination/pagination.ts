import { paginate, paginateRaw } from 'nestjs-typeorm-paginate';
import { Brackets, ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { PaginationQueryDto } from './pagination.dto';

export interface SearchPaginationOptions<T> extends PaginationQueryDto {
  //   searchableColumns?: (keyof T & string)[];
  searchableColumns?: string[];
  search?: string;
}

function applySearch<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  options: SearchPaginationOptions<T>,
) {
  const searchableColumns = options.searchableColumns || [];
  if (!options?.search?.length || !searchableColumns?.length) return;
  qb.andWhere(
    new Brackets((qbWhere) => {
      for (const field of searchableColumns) {
        qbWhere.orWhere(`${field} ILIKE :search`, {
          search: `%${options.search}%`,
        });
      }
    }),
  );
}

export function pagination<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  options: SearchPaginationOptions<T>,
) {
  applySearch<T>(qb, options);
  return paginate<T>(qb, options);
}

export function paginationRaw<T extends ObjectLiteral>(
  qb: SelectQueryBuilder<T>,
  options: SearchPaginationOptions<T>,
) {
  applySearch<T>(qb, options);
  return paginateRaw<T>(qb, options);
}
