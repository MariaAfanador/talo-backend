import { ConflictException, NotFoundException, UnauthorizedException } from '@nestjs/common';
export declare class UserNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class UserAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
export declare class UserBlockedException extends UnauthorizedException {
    constructor(message?: string);
}
export declare class UserDeletedException extends UnauthorizedException {
    constructor(message?: string);
}
