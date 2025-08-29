"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Categories1752420032269 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
class Categories1752420032269 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.CATEGORIES,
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
                    length: '100',
                    isUnique: true,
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
        }), true);
    }
    async down(queryRunner) {
        await queryRunner.dropTable(entities_enum_1.Entities.CATEGORIES);
    }
}
exports.Categories1752420032269 = Categories1752420032269;
//# sourceMappingURL=1752420032269-categories.js.map