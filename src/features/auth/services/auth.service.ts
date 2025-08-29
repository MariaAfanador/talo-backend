import { Injectable } from '@nestjs/common';
import { JwtProvider } from '../providers/jwt-provider/jwt-provider';
import { IRequestUser } from '../interfaces/auth.interface';

@Injectable()
export class AuthService {
  constructor(private jwtProvider: JwtProvider) {}

  signIn(requestUser: IRequestUser) {
    const { id, tokenVersion, ...rest } = requestUser;
    const { accessToken, refreshToken } = this.jwtProvider.generateTokens(
      id,
      tokenVersion,
    );
    return {
      accessToken,
      refreshToken,
      ...rest,
    };
  }

  me({ id, ...rest }: IRequestUser) {
    return rest;
  }
}
