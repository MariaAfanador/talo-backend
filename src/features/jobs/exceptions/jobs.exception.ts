import { ConflictException, NotFoundException } from '@nestjs/common';

export class JobNotFoundException extends NotFoundException {
  constructor(message = 'Trabajo no encontrado') {
    super(message);
  }
}

export class JobAlreadyExistsException extends ConflictException {
  constructor(message = 'El trabajo ya existe') {
    super(message);
  }
}
