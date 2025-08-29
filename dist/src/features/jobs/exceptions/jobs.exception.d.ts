import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class JobNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class JobAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
