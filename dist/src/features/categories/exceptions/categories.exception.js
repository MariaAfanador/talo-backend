"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryAlreadyExistsException = exports.CategoryNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class CategoryNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Categoría no encontrada') {
        super(message);
    }
}
exports.CategoryNotFoundException = CategoryNotFoundException;
class CategoryAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'La categoría ya existe') {
        super(message);
    }
}
exports.CategoryAlreadyExistsException = CategoryAlreadyExistsException;
//# sourceMappingURL=categories.exception.js.map