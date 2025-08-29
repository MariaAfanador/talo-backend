import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { IJwtPayload } from '../interfaces/auth.interface';
import { NoAuthException } from '../exceptions/auth.exception';

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
  handleRequest<T = IJwtPayload>(error: Error | null, payload: T | null) {
    if (error || !payload) {
      const message = error ? error.message : 'No payload';
      console.error(
        `You are not authorized to view this resource - reason: ${message}`,
      );
      throw new NoAuthException();
    }
    return payload;
  }
}
