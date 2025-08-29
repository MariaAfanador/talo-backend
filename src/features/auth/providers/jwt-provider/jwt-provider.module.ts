import { Module } from '@nestjs/common';
import { JwtProvider } from './jwt-provider';
import { JwtModule } from '@nestjs/jwt';
import { JWT_MODULE } from '@/config/jwt';

@Module({
  imports: [JwtModule.registerAsync(JWT_MODULE)],
  providers: [JwtProvider],
  exports: [JwtProvider],
})
export class JwtProviderModule {}
