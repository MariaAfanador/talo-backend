"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jobs1752420505423 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const jobs_enum_1 = require("../../shared/enums/jobs.enum");
const typeorm_1 = require("typeorm");
class Jobs1752420505423 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.JOBS,
            columns: [
                {
                    name: 'id',
                    type: 'uuid',
                    isPrimary: true,
                    generationStrategy: 'uuid',
                    default: 'uuid_generate_v4()',
                },
                {
                    name: 'title',
                    type: 'varchar',
                    length: '200',
                    isUnique: true,
                },
                {
                    name: 'description',
                    type: 'text',
                },
                {
                    name: 'price',
                    type: 'int',
                },
                {
                    name: 'status',
                    type: 'varchar',
                    length: '200',
                    default: `'${jobs_enum_1.JobsStatus.ENABLED}'`,
                },
                {
                    name: 'location',
                    type: 'varchar',
                    length: '200',
                },
                {
                    name: 'is_remote',
                    type: 'boolean',
                    default: false,
                },
                {
                    name: 'users_id',
                    type: 'uuid',
                },
                {
                    name: 'cities_id',
                    type: 'uuid',
                    isNullable: true,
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
                    columnNames: ['users_id'],
                    referencedTableName: entities_enum_1.Entities.USERS,
                    referencedColumnNames: ['id'],
                    onDelete: 'CASCADE',
                },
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
        await queryRunner.dropTable(entities_enum_1.Entities.JOBS);
    }
}
exports.Jobs1752420505423 = Jobs1752420505423;
//# sourceMappingURL=1752420505423-jobs.js.map