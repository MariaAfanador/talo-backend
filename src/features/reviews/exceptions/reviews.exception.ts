import { ConflictException, NotFoundException } from '@nestjs/common';

export class ReviewNotFoundException extends NotFoundException {
  constructor(message = 'Reseña no encontrada') {
    super(message);
  }
}

export class ReviewAlreadyExistsException extends ConflictException {
  constructor(message = 'La reseña ya existe') {
    super(message);
  }
}
