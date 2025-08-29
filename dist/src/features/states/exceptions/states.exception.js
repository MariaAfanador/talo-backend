"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateAlreadyExistsException = exports.StateNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class StateNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Estado no encontrado') {
        super(message);
    }
}
exports.StateNotFoundException = StateNotFoundException;
class StateAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'El estado ya existe') {
        super(message);
    }
}
exports.StateAlreadyExistsException = StateAlreadyExistsException;
//# sourceMappingURL=states.exception.js.map