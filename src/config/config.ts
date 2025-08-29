import { ConfigModuleOptions } from '@nestjs/config';

export const CONFIG_MODULE: ConfigModuleOptions = {
  isGlobal: true,
  envFilePath: [
    '.env',
    '.env.development',
    '.env.qa',
    '.env.preproduction',
    '.env.production',
  ],
};
