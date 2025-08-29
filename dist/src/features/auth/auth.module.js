"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const passport_1 = require("../../config/passport");
const users_module_1 = require("../users/users.module");
const common_1 = require("@nestjs/common");
const passport_2 = require("@nestjs/passport");
const auth_controller_1 = require("./controllers/auth.controller");
const auth_service_1 = require("./services/auth.service");
const google_strategy_1 = require("./strategies/google.strategy");
const jwt_strategy_1 = require("./strategies/jwt.strategy");
const local_strategy_1 = require("./strategies/local.strategy");
const google_service_1 = require("./services/google.service");
const jwt_service_1 = require("./services/jwt.service");
const local_service_1 = require("./services/local.service");
const jwt_provider_module_1 = require("./providers/jwt-provider/jwt-provider.module");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            passport_2.PassportModule.register(passport_1.PASSPORT_MODULE),
            jwt_provider_module_1.JwtProviderModule,
            users_module_1.UsersModule,
        ],
        controllers: [auth_controller_1.AuthController],
        providers: [
            auth_service_1.AuthService,
            local_strategy_1.LocalStrategy,
            jwt_strategy_1.JwtStrategy,
            google_strategy_1.GoogleStrategy,
            local_service_1.LocalService,
            jwt_service_1.JwtService,
            google_service_1.GoogleService,
        ],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map