import { Injectable } from '@nestjs/common';
import { UsersRepository } from '@/features/users/repositories/users.repository';
import { validateUsersStatus } from '@/features/users/validators/users.validator';
import { SELECT_AUTH_USER } from '@/shared/constants/selects.constant';
import { TokenExpiredException } from '../exceptions/auth.exception';
import { UserNotFoundException } from '@/features/users/exceptions/users.exception';
import { IJwtPayload } from '../interfaces/auth.interface';
import { JwtProvider } from '../providers/jwt-provider/jwt-provider';

@Injectable()
export class JwtService {
  constructor(
    private usersRepository: UsersRepository,
    private jwtProvider: JwtProvider,
  ) {}

  async validate(jwtPayload: IJwtPayload) {
    const { id, tokenVersion } = jwtPayload;
    const user = await this.usersRepository.findById(id, SELECT_AUTH_USER);
    if (!user) throw new UserNotFoundException();
    validateUsersStatus(user.status);
    if (tokenVersion !== user.tokenVersion) throw new TokenExpiredException();
    return user;
  }

  async refreshToken(refreshToken: string) {
    const payload = this.jwtProvider.verifyRefreshToken(refreshToken);
    const user = await this.validate(payload);
    const tokens = this.jwtProvider.generateTokens(user.id, user.tokenVersion);
    return {
      ...tokens,
      email: user.email,
    };
  }
}
