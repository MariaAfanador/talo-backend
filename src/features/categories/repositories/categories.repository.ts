import { Categories } from '@/database/entities/categories.entity';
import { pagination } from '@/shared/pagination/pagination';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, FindOptionsSelect, Repository } from 'typeorm';

export class CategoriesRepository {
  constructor(
    @InjectRepository(Categories) private repository: Repository<Categories>,
  ) {}

  find(paginationQueryDto: PaginationQueryDto) {
    const queryBuilder = this.repository.createQueryBuilder();
    return pagination<Categories>(queryBuilder, {
      ...paginationQueryDto,
      searchableColumns: ['name'],
    });
  }

  findById(id: string, select?: FindOptionsSelect<Categories>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByName(name: string, select?: FindOptionsSelect<Categories>) {
    return this.repository.findOne({
      where: { name },
      select,
    });
  }

  create(entityLike: DeepPartial<Categories>) {
    const category = this.repository.create(entityLike);
    return this.repository.save(category);
  }

  update(id: string, category: Partial<Categories>) {
    return this.repository.update(id, category);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
