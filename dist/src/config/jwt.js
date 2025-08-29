"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_MODULE = void 0;
const environment_enum_1 = require("../shared/enums/environment.enum");
const config_1 = require("@nestjs/config");
exports.JWT_MODULE = {
    inject: [config_1.ConfigService],
    useFactory: (config) => ({
        secret: config.get(environment_enum_1.Environment.TOKEN_SECRET),
        signOptions: {
            expiresIn: config.get(environment_enum_1.Environment.TOKEN_SECRET_EXPIRATION_TIME),
        },
    }),
};
//# sourceMappingURL=jwt.js.map