import { JwtGuard } from '../guards/jwt.guard';
import { IJwtPayload } from '../interfaces/auth.interface';
import {
  applyDecorators,
  createParamDecorator,
  ExecutionContext,
  UseGuards,
} from '@nestjs/common';

export const Auth = () => {
  return applyDecorators(UseGuards(JwtGuard));
};

export const RequestUser = createParamDecorator(
  (
    data: keyof IJwtPayload | undefined,
    ctx: ExecutionContext,
  ): IJwtPayload | IJwtPayload[keyof IJwtPayload] => {
    const request = ctx
      .switchToHttp()
      .getRequest<Request & { user: IJwtPayload }>();
    const user = request.user;
    if (data) return user?.[data];
    return user;
  },
);
