import { Environment } from '@/shared/enums/environment.enum';
import {
  IncorrectRefreshTokenException,
  TokenGenerationException,
} from '@/features/auth/exceptions/auth.exception';
import { IJwtPayload } from '@/features/auth/interfaces/auth.interface';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtProvider {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  generateTokens(id: string, tokenVersion: number) {
    try {
      const payload = { id, tokenVersion };
      const accessToken = this.jwtService.sign(payload);
      const refreshToken = this.jwtService.sign(payload, {
        secret: this.configService.get<string>(
          Environment.TOKEN_REFRESH_SECRET,
        ),
        expiresIn: this.configService.get<string>(
          Environment.TOKEN_REFRESH_SECRET_EXPIRATION_TIME,
        ),
      });
      return { accessToken, refreshToken };
    } catch (error) {
      console.error('Error generating tokens:', error);
      throw new TokenGenerationException();
    }
  }

  verifyRefreshToken(refreshToken: string): IJwtPayload {
    try {
      return this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>(
          Environment.TOKEN_REFRESH_SECRET,
        ),
      });
    } catch (error) {
      console.error('Error verifying refresh token:', error);
      throw new IncorrectRefreshTokenException();
    }
  }
}
