import { CategoriesRepository } from '../repositories/categories.repository';
import { CreateCategoryDto } from '../dtos/request/create-category.dto';
import { UpdateCategoryDto } from '../dtos/request/update-category.dto';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
export declare class CategoriesService {
    private readonly categoriesRepository;
    constructor(categoriesRepository: CategoriesRepository);
    find(paginationQueryDto: PaginationQueryDto): Promise<import("nestjs-typeorm-paginate").Pagination<import("../../../database/entities/categories.entity").Categories, import("nestjs-typeorm-paginate").IPaginationMeta>>;
    findById(id: string): Promise<import("../../../database/entities/categories.entity").Categories>;
    create(createCategoryDto: CreateCategoryDto): Promise<import("../../../database/entities/categories.entity").Categories>;
    update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<void>;
    delete(id: string): Promise<void>;
}
