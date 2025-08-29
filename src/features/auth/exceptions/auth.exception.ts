import {
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

export class IncorrectCredentialsException extends UnauthorizedException {
  constructor(message = 'Credenciales incorrectas') {
    super(message);
  }
}

export class NoAuthException extends UnauthorizedException {
  constructor(message = 'NoAuth') {
    super(message);
  }
}

export class TokenGenerationException extends InternalServerErrorException {
  constructor(message = 'No se pudo generar el token') {
    super(message);
  }
}

export class TokenExpiredException extends UnauthorizedException {
  constructor(message = 'Token expirado') {
    super(message);
  }
}

export class TokenNotFoundException extends UnauthorizedException {
  constructor(message = 'Token no encontrado') {
    super(message);
  }
}

export class TokenNotProvidedException extends UnauthorizedException {
  constructor(message = 'Token no proporcionado') {
    super(message);
  }
}

export class TokenMalformedException extends UnauthorizedException {
  constructor(message = 'Token malformado') {
    super(message);
  }
}

export class IncorrectRefreshTokenException extends UnauthorizedException {
  constructor(
    message: string = 'Token de actualización incorrecto o expirado',
  ) {
    super(message);
  }
}

export class EmailNotFoundInSocialNetworkException extends NotFoundException {
  constructor(message = 'Correo no encontrado en esta red social') {
    super(message);
  }
}
