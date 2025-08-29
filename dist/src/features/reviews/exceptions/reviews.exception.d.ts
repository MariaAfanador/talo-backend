import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class ReviewNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class ReviewAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
