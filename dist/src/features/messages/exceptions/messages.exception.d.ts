import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class MessageNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class MessageAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
