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
exports.GoogleService = void 0;
const common_1 = require("@nestjs/common");
const users_repository_1 = require("../../users/repositories/users.repository");
const users_service_1 = require("../../users/services/users.service");
const selects_constant_1 = require("../../../shared/constants/selects.constant");
const users_enum_1 = require("../../../shared/enums/users.enum");
const class_transformer_1 = require("class-transformer");
const create_user_dto_1 = require("../../users/dtos/request/create-user.dto");
const auth_exception_1 = require("../exceptions/auth.exception");
const users_validator_1 = require("../../users/validators/users.validator");
let GoogleService = class GoogleService {
    usersRepository;
    usersService;
    constructor(usersRepository, usersService) {
        this.usersRepository = usersRepository;
        this.usersService = usersService;
    }
    async validate(payload) {
        if (!payload.email) {
            throw new auth_exception_1.EmailNotFoundInSocialNetworkException();
        }
        const userFound = await this.usersRepository.findByEmail(payload.email, selects_constant_1.SELECT_AUTH_USER);
        if (userFound) {
            (0, users_validator_1.validateUsersStatus)(userFound.status);
            return userFound;
        }
        const createUserDto = (0, class_transformer_1.plainToInstance)(create_user_dto_1.CreateUserDto, {
            name: payload.given_name,
            lastName: payload.family_name,
            email: payload.email,
            image: payload.picture,
            signupSource: users_enum_1.SignupSource.GOOGLE,
        });
        return this.usersService.create(createUserDto);
    }
};
exports.GoogleService = GoogleService;
exports.GoogleService = GoogleService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository,
        users_service_1.UsersService])
], GoogleService);
//# sourceMappingURL=google.service.js.map