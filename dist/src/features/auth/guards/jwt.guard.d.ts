import { IJwtPayload } from '../interfaces/auth.interface';
declare const JwtGuard_base: import("@nestjs/passport").Type<import("@nestjs/passport").IAuthGuard>;
export declare class JwtGuard extends JwtGuard_base {
    handleRequest<T = IJwtPayload>(error: Error | null, payload: T | null): NonNullable<T>;
}
export {};
