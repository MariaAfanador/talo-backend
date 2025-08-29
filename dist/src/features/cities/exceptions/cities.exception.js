"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CityAlreadyExistsException = exports.CityNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class CityNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Ciudad no encontrada') {
        super(message);
    }
}
exports.CityNotFoundException = CityNotFoundException;
class CityAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'La ciudad ya existe') {
        super(message);
    }
}
exports.CityAlreadyExistsException = CityAlreadyExistsException;
//# sourceMappingURL=cities.exception.js.map