"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Subscriptions1753543114150 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
class Subscriptions1753543114150 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.SUBSCRIPTIONS,
            columns: [
                {
                    name: 'id',
                    type: 'uuid',
                    isPrimary: true,
                    generationStrategy: 'uuid',
                    default: 'uuid_generate_v4()',
                },
                {
                    name: 'users_id',
                    type: 'uuid',
                },
                {
                    name: 'plans_id',
                    type: 'uuid',
                },
                {
                    name: 'start_date',
                    type: 'timestamp',
                },
                {
                    name: 'end_date',
                    type: 'timestamp',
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
        await queryRunner.dropTable(entities_enum_1.Entities.SUBSCRIPTIONS);
    }
}
exports.Subscriptions1753543114150 = Subscriptions1753543114150;
//# sourceMappingURL=1753543114150-subscriptions.js.map