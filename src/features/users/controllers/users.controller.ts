import {
  Controller,
  ParseUUIDPipe,
  Param,
  Body,
  Get,
  Post,
  Patch,
} from '@nestjs/common';
import { UsersService } from '../services/users.service';
import { CreateUserDto } from '../dtos/request/create-user.dto';
import { UpdateUserDto } from '../dtos/request/update-user.dto';
import { ApiTags } from '@nestjs/swagger';
import {
  ApiPaginationQuery,
  PaginationQuery,
} from '@/shared/pagination/pagination.decorator';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import {
  ApiQueryFilters,
  QueryFilters,
} from '@/shared/decorators/query-filters.decorator';
import { Q } from '@faker-js/faker/dist/airline-CHFQMWko';
import { QueryFiltersDto } from '@/shared/dtos/query-filters.dto';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @ApiPaginationQuery()
  @Get()
  find(@PaginationQuery() paginationQueryDto: PaginationQueryDto) {
    return this.usersService.find(paginationQueryDto);
  }

  @ApiQueryFilters()
  @ApiPaginationQuery()
  @Get('get-by-categories')
  getByCategories(
    @PaginationQuery() paginationQueryDto: PaginationQueryDto,
    @QueryFilters() queryFiltersDto: QueryFiltersDto,
  ) {
    return this.usersService.getByCategories(paginationQueryDto, queryFiltersDto);
  }

  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findById(id);
  }

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.usersService.update(id, updateUserDto);
  }
}
