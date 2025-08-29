"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewAlreadyExistsException = exports.ReviewNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class ReviewNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Reseña no encontrada') {
        super(message);
    }
}
exports.ReviewNotFoundException = ReviewNotFoundException;
class ReviewAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'La reseña ya existe') {
        super(message);
    }
}
exports.ReviewAlreadyExistsException = ReviewAlreadyExistsException;
//# sourceMappingURL=reviews.exception.js.map