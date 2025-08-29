import { Injectable } from '@nestjs/common';
import { UsersRepository } from '@/features/users/repositories/users.repository';
import { UsersService } from '@/features/users/services/users.service';
import { SELECT_AUTH_USER } from '@/shared/constants/selects.constant';
import { SignupSource } from '@/shared/enums/users.enum';
import { plainToInstance } from 'class-transformer';
import { CreateUserDto } from '@/features/users/dtos/request/create-user.dto';
import { TokenPayload } from 'google-auth-library';
import { EmailNotFoundInSocialNetworkException } from '../exceptions/auth.exception';
import { validateUsersStatus } from '@/features/users/validators/users.validator';

@Injectable()
export class GoogleService {
  constructor(
    private usersRepository: UsersRepository,
    private usersService: UsersService,
  ) {}

  async validate(payload: TokenPayload) {
    if (!payload.email) {
      throw new EmailNotFoundInSocialNetworkException();
    }
    const userFound = await this.usersRepository.findByEmail(
      payload.email,
      SELECT_AUTH_USER,
    );
    if (userFound) {
      validateUsersStatus(userFound.status);
      return userFound;
    }
    const createUserDto = plainToInstance(CreateUserDto, {
      name: payload.given_name,
      lastName: payload.family_name,
      email: payload.email,
      image: payload.picture,
      signupSource: SignupSource.GOOGLE,
    });
    return this.usersService.create(createUserDto);
  }
}
