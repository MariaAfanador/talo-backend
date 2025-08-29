import { Environment } from '@/shared/enums/environment.enum';
import { ConfigService } from '@nestjs/config';
import { JwtModuleAsyncOptions } from '@nestjs/jwt';

export const JWT_MODULE: JwtModuleAsyncOptions = {
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    secret: config.get<string>(Environment.TOKEN_SECRET),
    signOptions: {
      expiresIn: config.get<string>(Environment.TOKEN_SECRET_EXPIRATION_TIME),
    },
  }),
};
