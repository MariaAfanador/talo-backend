import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from '../repositories/categories.repository';
import {
  CategoryAlreadyExistsException,
  CategoryNotFoundException,
} from '../exceptions/categories.exception';
import { CreateCategoryDto } from '../dtos/request/create-category.dto';
import { UpdateCategoryDto } from '../dtos/request/update-category.dto';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly categoriesRepository: CategoriesRepository) {}

  find(paginationQueryDto: PaginationQueryDto) {
    return this.categoriesRepository.find(paginationQueryDto);
  }

  async findById(id: string) {
    const category = await this.categoriesRepository.findById(id);
    if (!category) throw new CategoryNotFoundException();
    return category;
  }

  async create(createCategoryDto: CreateCategoryDto) {
    const { name } = createCategoryDto;
    const category = await this.categoriesRepository.findByName(name, {
      name: true,
    });
    if (category) throw new CategoryAlreadyExistsException();
    return this.categoriesRepository.create(createCategoryDto);
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.categoriesRepository.findById(id, { id: true });
    if (!category) throw new CategoryNotFoundException();
    await this.categoriesRepository.update(id, updateCategoryDto);
  }

  async delete(id: string) {
    const category = await this.categoriesRepository.findById(id, { id: true });
    if (!category) throw new CategoryNotFoundException();
    await this.categoriesRepository.delete(id);
  }
}
