"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersCategories1752438837472 = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
class UsersCategories1752438837472 {
    async up(queryRunner) {
        await queryRunner.createTable(new typeorm_1.Table({
            name: entities_enum_1.Entities.USERS_CATEGORIES,
            columns: [
                {
                    name: 'users_id',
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
                    columnNames: ['users_id'],
                    referencedColumnNames: ['id'],
                    referencedTableName: entities_enum_1.Entities.USERS,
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
        await queryRunner.dropTable(entities_enum_1.Entities.USERS_CATEGORIES);
    }
}
exports.UsersCategories1752438837472 = UsersCategories1752438837472;
//# sourceMappingURL=1752438837472-users-categories.js.map