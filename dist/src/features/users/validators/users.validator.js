"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUsersStatus = void 0;
const users_enum_1 = require("../../../shared/enums/users.enum");
const users_exception_1 = require("../exceptions/users.exception");
const validateUsersStatus = (status) => {
    if (status === users_enum_1.UsersStatus.BLOCKED) {
        throw new users_exception_1.UserBlockedException();
    }
    if (status === users_enum_1.UsersStatus.DELETED) {
        throw new users_exception_1.UserDeletedException();
    }
};
exports.validateUsersStatus = validateUsersStatus;
//# sourceMappingURL=users.validator.js.map