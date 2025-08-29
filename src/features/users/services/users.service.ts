import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../dtos/request/create-user.dto';
import { UpdateUserDto } from '../dtos/request/update-user.dto';
import { UsersRepository } from '../repositories/users.repository';
import {
  UserAlreadyExistsException,
  UserNotFoundException,
} from '../exceptions/users.exception';
import { PaginationQueryDto } from '@/shared/pagination/pagination.dto';
import { QueryFiltersDto } from '@/shared/dtos/query-filters.dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  find(paginationQueryDto: PaginationQueryDto) {
    return this.usersRepository.find(paginationQueryDto);
  }

  getByCategories(
    paginationQueryDto: PaginationQueryDto,
    queryFiltersDto: QueryFiltersDto,
  ) {
    return this.usersRepository.getByCategories(
      paginationQueryDto,
      queryFiltersDto,
    );
  }

  async findById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) throw new UserNotFoundException();
    return user;
  }

  async create(createUserDto: CreateUserDto) {
    const { email } = createUserDto;
    const user = await this.usersRepository.findByEmail(email, { email: true });
    if (user) throw new UserAlreadyExistsException();
    return this.usersRepository.create(createUserDto);
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.usersRepository.findById(id, { id: true });
    if (!user) throw new UserNotFoundException();
    await this.usersRepository.update(id, updateUserDto);
  }
}
