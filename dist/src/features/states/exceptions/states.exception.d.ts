import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class StateNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class StateAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
