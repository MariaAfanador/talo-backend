import { ConflictException, NotFoundException } from '@nestjs/common';
export declare class CityNotFoundException extends NotFoundException {
    constructor(message?: string);
}
export declare class CityAlreadyExistsException extends ConflictException {
    constructor(message?: string);
}
