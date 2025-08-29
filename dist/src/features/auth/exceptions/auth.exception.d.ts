import { InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
export declare class IncorrectCredentialsException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class NoAuthException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class TokenGenerationException extends InternalServerErrorException {
    constructor(message?: string);
}
export declare class TokenExpiredException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class TokenNotFoundException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class TokenNotProvidedException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class TokenMalformedException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class IncorrectRefreshTokenException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class EmailNotFoundInSocialNetworkException extends NotFoundException {
    constructor(message?: string);
}
