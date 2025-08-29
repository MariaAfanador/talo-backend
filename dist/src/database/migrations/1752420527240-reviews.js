"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Reviews1752420527240 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
class Reviews1752420527240 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.REVIEWS,
            columns: [
                {
                    name: 'id',
                    type: 'uuid',
                    isPrimary: true,
                    generationStrategy: 'uuid',
                    default: 'uuid_generate_v4()',
                },
                {
                    name: 'rating',
                    type: 'int',
                },
                {
                    name: 'comment',
                    type: 'text',
                    isNullable: true,
                },
                {
                    name: 'reviewer_id',
                    type: 'uuid',
                },
                {
                    name: 'reviewed_id',
                    type: 'uuid',
                },
                {
                    name: 'jobs_id',
                    type: 'uuid',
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
                    columnNames: ['reviewer_id'],
                    referencedTableName: entities_enum_1.Entities.USERS,
                    referencedColumnNames: ['id'],
                    onDelete: 'CASCADE',
                },
                {
                    columnNames: ['reviewed_id'],
                    referencedTableName: entities_enum_1.Entities.USERS,
                    referencedColumnNames: ['id'],
                    onDelete: 'CASCADE',
                },
                {
                    columnNames: ['jobs_id'],
                    referencedTableName: entities_enum_1.Entities.JOBS,
                    referencedColumnNames: ['id'],
                    onDelete: 'CASCADE',
                },
            ],
        }), true);
    }
    async down(queryRunner) {
        await queryRunner.dropTable(entities_enum_1.Entities.REVIEWS);
    }
}
exports.Reviews1752420527240 = Reviews1752420527240;
//# sourceMappingURL=1752420527240-reviews.js.map