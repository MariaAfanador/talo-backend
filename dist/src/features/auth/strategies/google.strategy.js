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
exports.GoogleStrategy = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const passport_custom_1 = require("passport-custom");
const config_1 = require("@nestjs/config");
const environment_enum_1 = require("../../../shared/enums/environment.enum");
const google_auth_library_1 = require("google-auth-library");
const google_service_1 = require("../services/google.service");
const auth_exception_1 = require("../exceptions/auth.exception");
let GoogleStrategy = class GoogleStrategy extends (0, passport_1.PassportStrategy)(passport_custom_1.Strategy, 'google') {
    configService;
    googleService;
    client;
    constructor(configService, googleService) {
        super();
        this.configService = configService;
        this.googleService = googleService;
        this.client = new google_auth_library_1.OAuth2Client(configService.get(environment_enum_1.Environment.GOOGLE_CLIENT_ID), configService.get(environment_enum_1.Environment.GOOGLE_CLIENT_SECRET));
    }
    async verifyIdToken(idToken) {
        try {
            const ticket = await this.client.verifyIdToken({
                idToken,
                audience: this.client._clientId,
            });
            return ticket.getPayload();
        }
        catch (error) {
            console.error('Error verifying ID token:', error);
            throw new auth_exception_1.TokenNotFoundException();
        }
    }
    async validate(request) {
        const authorization = request.headers['authorization'];
        if (!authorization)
            throw new auth_exception_1.TokenNotProvidedException();
        const [bearer, idToken] = authorization.split(' ');
        if (bearer !== 'Bearer' || !idToken)
            throw new auth_exception_1.TokenMalformedException();
        const payload = await this.verifyIdToken(idToken);
        if (!payload)
            throw new auth_exception_1.TokenNotFoundException();
        return this.googleService.validate(payload);
    }
};
exports.GoogleStrategy = GoogleStrategy;
exports.GoogleStrategy = GoogleStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        google_service_1.GoogleService])
], GoogleStrategy);
//# sourceMappingURL=google.strategy.js.map