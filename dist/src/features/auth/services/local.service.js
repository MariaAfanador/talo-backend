"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalService = void 0;
const users_repository_1 = require("../../users/repositories/users.repository");
const users_validator_1 = require("../../users/validators/users.validator");
const selects_constant_1 = require("../../../shared/constants/selects.constant");
const auth_exception_1 = require("../exceptions/auth.exception");
const common_1 = require("@nestjs/common");
const bcryptjs_1 = require("bcryptjs");
let LocalService = class LocalService {
    usersRepository;
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    async validate(email, password) {
        const user = await this.usersRepository.findByEmail(email, {
            ...selects_constant_1.SELECT_AUTH_USER,
            password: true,
        });
        if (!user || !user.password || !(await (0, bcryptjs_1.compare)(password, user.password))) {
            throw new auth_exception_1.IncorrectCredentialsException();
        }
        (0, users_validator_1.validateUsersStatus)(user.status);
        delete user.password;
        return user;
    }
};
exports.LocalService = LocalService;
exports.LocalService = LocalService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository])
], LocalService);
//# sourceMappingURL=local.service.js.map