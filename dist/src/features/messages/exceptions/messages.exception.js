"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageAlreadyExistsException = exports.MessageNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class MessageNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Mensaje no encontrado') {
        super(message);
    }
}
exports.MessageNotFoundException = MessageNotFoundException;
class MessageAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'El mensaje ya existe') {
        super(message);
    }
}
exports.MessageAlreadyExistsException = MessageAlreadyExistsException;
//# sourceMappingURL=messages.exception.js.map