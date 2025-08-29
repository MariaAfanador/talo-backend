"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailNotFoundInSocialNetworkException = exports.IncorrectRefreshTokenException = exports.TokenMalformedException = exports.TokenNotProvidedException = exports.TokenNotFoundException = exports.TokenExpiredException = exports.TokenGenerationException = exports.NoAuthException = exports.IncorrectCredentialsException = void 0;
const common_1 = require("@nestjs/common");
class IncorrectCredentialsException extends common_1.UnauthorizedException {
    constructor(message = 'Credenciales incorrectas') {
        super(message);
    }
}
exports.IncorrectCredentialsException = IncorrectCredentialsException;
class NoAuthException extends common_1.UnauthorizedException {
    constructor(message = 'NoAuth') {
        super(message);
    }
}
exports.NoAuthException = NoAuthException;
class TokenGenerationException extends common_1.InternalServerErrorException {
    constructor(message = 'No se pudo generar el token') {
        super(message);
    }
}
exports.TokenGenerationException = TokenGenerationException;
class TokenExpiredException extends common_1.UnauthorizedException {
    constructor(message = 'Token expirado') {
        super(message);
    }
}
exports.TokenExpiredException = TokenExpiredException;
class TokenNotFoundException extends common_1.UnauthorizedException {
    constructor(message = 'Token no encontrado') {
        super(message);
    }
}
exports.TokenNotFoundException = TokenNotFoundException;
class TokenNotProvidedException extends common_1.UnauthorizedException {
    constructor(message = 'Token no proporcionado') {
        super(message);
    }
}
exports.TokenNotProvidedException = TokenNotProvidedException;
class TokenMalformedException extends common_1.UnauthorizedException {
    constructor(message = 'Token malformado') {
        super(message);
    }
}
exports.TokenMalformedException = TokenMalformedException;
class IncorrectRefreshTokenException extends common_1.UnauthorizedException {
    constructor(message = 'Token de actualización incorrecto o expirado') {
        super(message);
    }
}
exports.IncorrectRefreshTokenException = IncorrectRefreshTokenException;
class EmailNotFoundInSocialNetworkException extends common_1.NotFoundException {
    constructor(message = 'Correo no encontrado en esta red social') {
        super(message);
    }
}
exports.EmailNotFoundInSocialNetworkException = EmailNotFoundInSocialNetworkException;
//# sourceMappingURL=auth.exception.js.map