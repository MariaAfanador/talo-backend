import { ConflictException, NotFoundException } from '@nestjs/common';

export class CountryNotFoundException extends NotFoundException {
  constructor(message = 'País no encontrado') {
    super(message);
  }
}

export class CountryAlreadyExistsException extends ConflictException {
  constructor(message = 'El país ya existe') {
    super(message);
  }
}
