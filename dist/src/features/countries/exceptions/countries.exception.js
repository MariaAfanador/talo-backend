"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountryAlreadyExistsException = exports.CountryNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class CountryNotFoundException extends common_1.NotFoundException {
    constructor(message = 'País no encontrado') {
        super(message);
    }
}
exports.CountryNotFoundException = CountryNotFoundException;
class CountryAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'El país ya existe') {
        super(message);
    }
}
exports.CountryAlreadyExistsException = CountryAlreadyExistsException;
//# sourceMappingURL=countries.exception.js.map