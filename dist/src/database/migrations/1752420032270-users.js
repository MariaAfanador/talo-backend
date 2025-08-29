"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Users1752420032270 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const users_enum_1 = require("../../shared/enums/users.enum");
const typeorm_1 = require("typeorm");
class Users1752420032270 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.USERS,
            columns: [
                {
                    name: 'id',
                    type: 'uuid',
                    isPrimary: true,
                    generationStrategy: 'uuid',
                    default: 'uuid_generate_v4()',
                },
                {
                    name: 'name',
                    type: 'varchar',
                    length: '200',
                    isNullable: true,
                },
                {
                    name: 'last_name',
                    type: 'varchar',
                    length: '200',
                    isNullable: true,
                },
                {
                    name: 'email',
                    type: 'varchar',
                    length: '320',
                    isUnique: true,
                },
                {
                    name: 'signup_source',
                    type: 'varchar',
                    length: '50',
                },
                {
                    name: 'token_version',
                    type: 'int',
                    default: 0,
                },
                {
                    name: 'phone',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'birth_date',
                    type: 'date',
                    isNullable: true,
                },
                {
                    name: 'gender',
                    type: 'varchar',
                    length: '10',
                    isNullable: true,
                },
                {
                    name: 'bio',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'profession',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'cities_id',
                    type: 'uuid',
                    isNullable: true,
                },
                {
                    name: 'neighborhood',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'municipality',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'password',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'intentions',
                    type: 'text',
                    isArray: true,
                    isNullable: true,
                },
                {
                    name: 'image',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'identity_document',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'status',
                    type: 'varchar',
                    length: '200',
                    default: `'${users_enum_1.UsersStatus.ENABLED}'`,
                },
                {
                    name: 'is_admin',
                    type: 'boolean',
                    default: false,
                },
                {
                    name: 'created_at',
                    type: 'timestamp',
                    default: 'CURRENT_TIMESTAMP',
                },
                {
                    name: 'updated_at',
                    type: 'timestamp',
                    default: 'CURRENT_TIMESTAMP',
                },
            ],
            foreignKeys: [
                {
                    columnNames: ['cities_id'],
                    referencedTableName: entities_enum_1.Entities.CITIES,
                    referencedColumnNames: ['id'],
                    onDelete: 'CASCADE',
                },
            ],
        }), true);
    }
    async down(queryRunner) {
        await queryRunner.dropTable(entities_enum_1.Entities.USERS);
    }
}
exports.Users1752420032270 = Users1752420032270;
//# sourceMappingURL=1752420032270-users.js.map