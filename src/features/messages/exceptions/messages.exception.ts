import { ConflictException, NotFoundException } from '@nestjs/common';

export class MessageNotFoundException extends NotFoundException {
  constructor(message = 'Mensaje no encontrado') {
    super(message);
  }
}

export class MessageAlreadyExistsException extends ConflictException {
  constructor(message = 'El mensaje ya existe') {
    super(message);
  }
}
