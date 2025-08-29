import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Environment } from '@/shared/enums/environment.enum';
import { IJwtPayload } from '../interfaces/auth.interface';
import { JwtService } from '../services/jwt.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    protected configService: ConfigService,
    private jwtService: JwtService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>(Environment.TOKEN_SECRET) ?? '',
    });
  }

  validate(jwtPayload: IJwtPayload) {
    return this.jwtService.validate(jwtPayload);
  }
}
