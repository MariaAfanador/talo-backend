import { Entities } from '@/shared/enums/entities.enum';
import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class UsersCategories1752438837472 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: Entities.USERS_CATEGORIES,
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
            referencedTableName: Entities.USERS,
            onDelete: 'CASCADE',
          },
          {
            columnNames: ['categories_id'],
            referencedColumnNames: ['id'],
            referencedTableName: Entities.CATEGORIES,
            onDelete: 'CASCADE',
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(Entities.USERS_CATEGORIES);
  }
}
