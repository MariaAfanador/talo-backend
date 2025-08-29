import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { ApiBody } from '@nestjs/swagger';
import { SignInDto } from '../dtos/response/sign-in.dto';
import { LocalGuard } from '@/features/auth/guards/local.guard';
import { Auth, RequestUser } from '@/features/auth/decorators/auth.decorator';
import { GoogleGuard } from '@/features/auth/guards/google.guard';
import { IRequestUser } from '../interfaces/auth.interface';
import { JwtService } from '../services/jwt.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private jwtService: JwtService,
  ) {}

  @UseGuards(LocalGuard)
  @ApiBody({ type: SignInDto })
  @Post('local')
  local(@RequestUser() requestUser: IRequestUser) {
    return this.authService.signIn(requestUser);
  }

  @UseGuards(GoogleGuard)
  @Post('google')
  google(@RequestUser() requestUser: IRequestUser) {
    return this.authService.signIn(requestUser);
  }

  @Auth()
  @Get('me')
  me(@RequestUser() requestUser: IRequestUser) {
    return this.authService.me(requestUser);
  }

  @Post('refreshToken')
  refreshToken(@Body('refreshToken') refreshToken: string) {
    return this.jwtService.refreshToken(refreshToken);
  }
}
