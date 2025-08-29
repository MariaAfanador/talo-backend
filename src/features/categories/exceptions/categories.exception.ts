import { ConflictException, NotFoundException } from '@nestjs/common';

export class CategoryNotFoundException extends NotFoundException {
  constructor(message = 'Categoría no encontrada') {
    super(message);
  }
}

export class CategoryAlreadyExistsException extends ConflictException {
  constructor(message = 'La categoría ya existe') {
    super(message);
  }
}
