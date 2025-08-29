"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cities1752420032262 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
class Cities1752420032262 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.CITIES,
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
                    name: 'states_id',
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
                    columnNames: ['states_id'],
                    referencedTableName: entities_enum_1.Entities.STATES,
                    referencedColumnNames: ['id'],
                    onDelete: 'CASCADE',
                },
            ],
        }), true);
    }
    async down(queryRunner) {
        await queryRunner.dropTable(entities_enum_1.Entities.CITIES);
    }
}
exports.Cities1752420032262 = Cities1752420032262;
//# sourceMappingURL=1752420032262-cities.js.map