import { CreateUserDto } from '../dtos/request/create-user.dto';
import { UpdateUserDto } from '../dtos/request/update-user.dto';
import { UsersRepository } from '../repositories/users.repository';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import { QueryFiltersDto } from '@/shared/dtos/query-filters.dto';
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    find(paginationQueryDto: PaginationQueryDto): Promise<import("nestjs-typeorm-paginate").Pagination<import("../../../database/entities/users.entity").Users, import("nestjs-typeorm-paginate").IPaginationMeta>>;
    getByCategories(paginationQueryDto: PaginationQueryDto, queryFiltersDto: QueryFiltersDto): Promise<import("nestjs-typeorm-paginate").Pagination<import("../../../database/entities/users.entity").Users, import("nestjs-typeorm-paginate").IPaginationMeta>>;
    findById(id: string): Promise<import("../../../database/entities/users.entity").Users>;
    create(createUserDto: CreateUserDto): Promise<import("../../../database/entities/users.entity").Users>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<void>;
}
