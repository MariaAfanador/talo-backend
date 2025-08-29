import { ConflictException, NotFoundException } from '@nestjs/common';

export class CityNotFoundException extends NotFoundException {
  constructor(message = 'Ciudad no encontrada') {
    super(message);
  }
}

export class CityAlreadyExistsException extends ConflictException {
  constructor(message = 'La ciudad ya existe') {
    super(message);
  }
}
