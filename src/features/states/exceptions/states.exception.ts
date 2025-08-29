import { ConflictException, NotFoundException } from '@nestjs/common';

export class StateNotFoundException extends NotFoundException {
  constructor(message = 'Estado no encontrado') {
    super(message);
  }
}

export class StateAlreadyExistsException extends ConflictException {
  constructor(message = 'El estado ya existe') {
    super(message);
  }
}
