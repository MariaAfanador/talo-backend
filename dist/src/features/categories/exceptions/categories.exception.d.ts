import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class CategoryNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class CategoryAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
