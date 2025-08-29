import {
  createParamDecorator,
  ExecutionContext,
  applyDecorators,
} from '@nestjs/common';
import { ApiQuery } from '@nestjs/swagger';
import { QueryFiltersDto } from '../dtos/query-filters.dto';

export const QueryFilters = createParamDecorator(
  (data: keyof QueryFiltersDto | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const pagination = request.query as QueryFiltersDto;
    return data ? pagination[data] : pagination;
  },
);

export const ApiQueryFilters = () => {
  return applyDecorators(
    ApiQuery({
      name: 'queryFilters',
      type: QueryFiltersDto,
      description: 'Query filters for the list',
    }),
  );
};
