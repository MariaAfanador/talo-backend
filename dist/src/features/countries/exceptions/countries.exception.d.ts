import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class CountryNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class CountryAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
