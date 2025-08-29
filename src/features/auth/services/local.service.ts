import { UsersRepository } from '@/features/users/repositories/users.repository';
import { validateUsersStatus } from '@/features/users/validators/users.validator';
import { SELECT_AUTH_USER } from '@/shared/constants/selects.constant';
import { IncorrectCredentialsException } from '../exceptions/auth.exception';
import { Injectable } from '@nestjs/common';
import { compare } from 'bcryptjs';

@Injectable()
export class LocalService {
  constructor(private usersRepository: UsersRepository) {}

  async validate(email: string, password: string) {
    const user = await this.usersRepository.findByEmail(email, {
      ...SELECT_AUTH_USER,
      password: true,
    });
    if (!user || !user.password || !(await compare(password, user.password))) {
      throw new IncorrectCredentialsException();
    }
    validateUsersStatus(user.status);
    delete user.password;
    return user;
  }
}
