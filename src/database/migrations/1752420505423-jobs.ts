import { Entities } from '@/shared/enums/entities.enum';
import { JobsStatus } from '@/shared/enums/jobs.enum';
import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class Jobs1752420505423 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: Entities.JOBS,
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
            default: `'${JobsStatus.ENABLED}'`,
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
            referencedTableName: Entities.USERS,
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE',
          },
          {
            columnNames: ['cities_id'],
            referencedTableName: Entities.CITIES,
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE',
          },
        ],
      }),
      true,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable(Entities.JOBS);
  }
}
