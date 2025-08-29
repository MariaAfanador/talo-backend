"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobsCategories1752438864268 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
class JobsCategories1752438864268 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.JOBS_CATEGORIES,
            columns: [
                {
                    name: 'jobs_id',
                    type: 'uuid',
                    isPrimary: true,
                },
                {
                    name: 'categories_id',
                    type: 'uuid',
                    isPrimary: true,
                },
            ],
            foreignKeys: [
                {
                    columnNames: ['jobs_id'],
                    referencedColumnNames: ['id'],
                    referencedTableName: entities_enum_1.Entities.JOBS,
                    onDelete: 'CASCADE',
                },
                {
                    columnNames: ['categories_id'],
                    referencedColumnNames: ['id'],
                    referencedTableName: entities_enum_1.Entities.CATEGORIES,
                    onDelete: 'CASCADE',
                },
            ],
        }), true);
    }
    async down(queryRunner) {
        await queryRunner.dropTable(entities_enum_1.Entities.JOBS_CATEGORIES);
    }
}
exports.JobsCategories1752438864268 = JobsCategories1752438864268;
//# sourceMappingURL=1752438864268-jobs-categories.js.map