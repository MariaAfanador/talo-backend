import { Entities } from '@/shared/enums/entities.enum';
import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class JobsCategories1752438864268 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: Entities.JOBS_CATEGORIES,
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
            referencedTableName: Entities.JOBS,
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
    await queryRunner.dropTable(Entities.JOBS_CATEGORIES);
  }
}
