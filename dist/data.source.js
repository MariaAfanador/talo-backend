"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const typeorm_1 = require("typeorm");
const dotenv = require("dotenv");
dotenv.config();
const env = process.env;
const dataSourceOptions = {
    type: 'postgres',
    host: env.DB_HOST,
    port: Number(env.DB_PORT),
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_DB,
    synchronize: false,
    entities: [env.TYPEORM_ENTITIES || ''],
    migrations: [env.TYPEORM_MIGRATIONS || ''],
    seeds: [env.TYPEORM_SEEDERS || ''],
};
exports.default = new typeorm_1.DataSource(dataSourceOptions);
//# sourceMappingURL=data.source.js.map