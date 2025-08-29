import {
  ConflictException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

export class UserNotFoundException extends NotFoundException {
  constructor(message = 'Usuario no encontrado') {
    super(message);
  }
}

export class UserAlreadyExistsException extends ConflictException {
  constructor(message = 'El correo electrónico ya está en uso') {
    super(message);
  }
}

export class UserBlockedException extends UnauthorizedException {
  constructor(message = 'Usuario bloqueado') {
    super(message);
  }
}

export class UserDeletedException extends UnauthorizedException {
  constructor(message = 'Usuario eliminado') {
    super(message);
  }
}
