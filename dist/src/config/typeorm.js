"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TYPEORM_MODULE = void 0;
const environment_enum_1 = require("../shared/enums/environment.enum");
const config_1 = require("@nestjs/config");
const path = require("path");
exports.TYPEORM_MODULE = {
    imports: [config_1.ConfigModule],
    inject: [config_1.ConfigService],
    useFactory: (configService) => ({
        type: 'postgres',
        host: configService.get(environment_enum_1.Environment.DB_HOST),
        port: configService.get(environment_enum_1.Environment.DB_PORT),
        username: configService.get(environment_enum_1.Environment.DB_USER),
        password: configService.get(environment_enum_1.Environment.DB_PASSWORD),
        database: configService.get(environment_enum_1.Environment.DB_NAME),
        entities: [path.join(__dirname, '/../**/**.entity{.ts,.js}')],
        synchronize: false,
    }),
};
//# sourceMappingURL=typeorm.js.map