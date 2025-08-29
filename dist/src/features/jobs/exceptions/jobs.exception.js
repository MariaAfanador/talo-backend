"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobAlreadyExistsException = exports.JobNotFoundException = void 0;
const common_1 = require("@nestjs/common");
class JobNotFoundException extends common_1.NotFoundException {
    constructor(message = 'Trabajo no encontrado') {
        super(message);
    }
}
exports.JobNotFoundException = JobNotFoundException;
class JobAlreadyExistsException extends common_1.ConflictException {
    constructor(message = 'El trabajo ya existe') {
        super(message);
    }
}
exports.JobAlreadyExistsException = JobAlreadyExistsException;
//# sourceMappingURL=jobs.exception.js.map