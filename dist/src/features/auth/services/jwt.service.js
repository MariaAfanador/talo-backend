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
exports.JwtService = void 0;
const common_1 = require("@nestjs/common");
const users_repository_1 = require("../../users/repositories/users.repository");
const users_validator_1 = require("../../users/validators/users.validator");
const selects_constant_1 = require("../../../shared/constants/selects.constant");
const auth_exception_1 = require("../exceptions/auth.exception");
const users_exception_1 = require("../../users/exceptions/users.exception");
const jwt_provider_1 = require("../providers/jwt-provider/jwt-provider");
let JwtService = class JwtService {
    usersRepository;
    jwtProvider;
    constructor(usersRepository, jwtProvider) {
        this.usersRepository = usersRepository;
        this.jwtProvider = jwtProvider;
    }
    async validate(jwtPayload) {
        const { id, tokenVersion } = jwtPayload;
        const user = await this.usersRepository.findById(id, selects_constant_1.SELECT_AUTH_USER);
        if (!user)
            throw new users_exception_1.UserNotFoundException();
        (0, users_validator_1.validateUsersStatus)(user.status);
        if (tokenVersion !== user.tokenVersion)
            throw new auth_exception_1.TokenExpiredException();
        return user;
    }
    async refreshToken(refreshToken) {
        const payload = this.jwtProvider.verifyRefreshToken(refreshToken);
        const user = await this.validate(payload);
        const tokens = this.jwtProvider.generateTokens(user.id, user.tokenVersion);
        return {
            ...tokens,
            email: user.email,
        };
    }
};
exports.JwtService = JwtService;
exports.JwtService = JwtService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository,
        jwt_provider_1.JwtProvider])
], JwtService);
//# sourceMappingURL=jwt.service.js.map