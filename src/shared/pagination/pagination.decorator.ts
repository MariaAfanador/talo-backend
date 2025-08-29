import {
  applyDecorators,
  createParamDecorator,
  ExecutionContext,
} from '@nestjs/common';
import { PaginationQueryDto } from './pagination.dto';
import { ApiQuery } from '@nestjs/swagger';

export const PaginationQuery = createParamDecorator(
  (data: keyof PaginationQueryDto | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const pagination = request.query as PaginationQueryDto;
    return data ? pagination[data] : pagination;
  },
);

export const ApiPaginationQuery = () => {
  return applyDecorators(
    ApiQuery({
      name: 'pagination',
      type: PaginationQueryDto,
      description: 'Pagination options for the list',
    }),
  );
};
