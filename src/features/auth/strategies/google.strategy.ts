import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
import { ConfigService } from '@nestjs/config';
import { Environment } from '@/shared/enums/environment.enum';
import { OAuth2Client } from 'google-auth-library';
import { GoogleService } from '../services/google.service';
import { Request } from 'express';
import {
  TokenMalformedException,
  TokenNotFoundException,
  TokenNotProvidedException,
} from '../exceptions/auth.exception';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  private readonly client: OAuth2Client;

  constructor(
    protected configService: ConfigService,
    private googleService: GoogleService,
  ) {
    super();
    this.client = new OAuth2Client(
      configService.get<string>(Environment.GOOGLE_CLIENT_ID),
      configService.get<string>(Environment.GOOGLE_CLIENT_SECRET),
    );
  }

  async verifyIdToken(idToken: string) {
    try {
      const ticket = await this.client.verifyIdToken({
        idToken,
        audience: this.client._clientId,
      });
      return ticket.getPayload();
    } catch (error) {
      console.error('Error verifying ID token:', error);
      throw new TokenNotFoundException();
    }
  }

  async validate(request: Request) {
    const authorization = request.headers['authorization'];
    if (!authorization) throw new TokenNotProvidedException();
    const [bearer, idToken] = authorization.split(' ');
    if (bearer !== 'Bearer' || !idToken) throw new TokenMalformedException();
    const payload = await this.verifyIdToken(idToken);
    if (!payload) throw new TokenNotFoundException();
    return this.googleService.validate(payload);
  }
}
