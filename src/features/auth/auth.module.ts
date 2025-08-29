import { PASSPORT_MODULE } from '@/config/passport';
import { UsersModule } from '@/features/users/users.module';
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { GoogleStrategy } from './strategies/google.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { GoogleService } from './services/google.service';
import { JwtService } from './services/jwt.service';
import { LocalService } from './services/local.service';
import { JwtProviderModule } from './providers/jwt-provider/jwt-provider.module';

@Module({
  imports: [
    PassportModule.register(PASSPORT_MODULE),
    JwtProviderModule,
    UsersModule,
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalStrategy,
    JwtStrategy,
    GoogleStrategy,
    LocalService,
    JwtService,
    GoogleService,
  ],
})
export class AuthModule {}
