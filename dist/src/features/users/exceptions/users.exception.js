"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserDeletedException = exports.UserBlockedException = exports.UserAlreadyExistsException = exports.UserNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class UserNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Usuario no encontrado') {
        super(message);
    }
}
exports.UserNotFoundException = UserNotFoundException;
class UserAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'El correo electrónico ya está en uso') {
        super(message);
    }
}
exports.UserAlreadyExistsException = UserAlreadyExistsException;
class UserBlockedException extends common_1.UnauthorizedException {
    constructor(message = 'Usuario bloqueado') {
        super(message);
    }
}
exports.UserBlockedException = UserBlockedException;
class UserDeletedException extends common_1.UnauthorizedException {
    constructor(message = 'Usuario eliminado') {
        super(message);
    }
}
exports.UserDeletedException = UserDeletedException;
//# sourceMappingURL=users.exception.js.map