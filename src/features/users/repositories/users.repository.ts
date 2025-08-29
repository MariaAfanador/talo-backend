import { Users } from '@/database/entities/users.entity';
import { QueryFiltersDto } from '@/shared/dtos/query-filters.dto';
import { UsersStatus } from '@/shared/enums/users.enum';
import { pagination, paginationRaw } from '@/shared/pagination/pagination';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOneOptions,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class UsersRepository {
  constructor(@InjectRepository(Users) private repository: Repository<Users>) {}

  find(paginationQueryDto: PaginationQueryDto) {
    const queryBuilder = this.repository.createQueryBuilder('users');
    return pagination<Users>(queryBuilder, {
      ...paginationQueryDto,
      searchableColumns: ['name'],
    });
  }

  getByCategories(
    paginationQueryDto: PaginationQueryDto,
    queryFiltersDto: QueryFiltersDto,
  ) {
    const queryBuilder = this.repository
      .createQueryBuilder('users')
      .innerJoin('users.cities', 'cities')
      .innerJoin('users.categories', 'categories')
      .select([
        'users.id',
        'users.name',
        'users.lastName',
        'users.image',
        'users.profession',
        'cities.id',
        'cities.name',
        'categories.id',
        'categories.name',
      ])
      .andWhere('users.status = :status', { status: UsersStatus.ENABLED })
      .andWhere('users.isAdmin = :isAdmin', { isAdmin: false })
      .andWhere('users.profession IS NOT NULL');
    if (queryFiltersDto.cityId) {
      queryBuilder.andWhere('cities.id = :cityId', {
        cityId: queryFiltersDto.cityId,
      });
    }
    if (queryFiltersDto.categoryId) {
      queryBuilder.andWhere('categories.id = :categoryId', {
        categoryId: queryFiltersDto.categoryId,
      });
    }
    return pagination<Users>(queryBuilder, {
      ...paginationQueryDto,
      searchableColumns: ['users.profession'],
    });
  }

  findOne(options: FindOneOptions<Users>) {
    return this.repository.findOne(options);
  }

  findById(id: string, select?: FindOptionsSelect<Users>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByEmail(email: string, select?: FindOptionsSelect<Users>) {
    return this.repository.findOne({
      where: { email: email.toLowerCase().trim() },
      select,
    });
  }

  create(entityLike: DeepPartial<Users>) {
    const user = this.repository.create(entityLike);
    return this.repository.save(user);
  }

  update(id: string, user: Partial<Users>) {
    return this.repository.update(id, user);
  }

  incrementTokenVersion(id: string) {
    return this.repository.increment({ id }, 'tokenVersion', 1);
  }
}
