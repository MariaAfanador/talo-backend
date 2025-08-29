import { Entities } from '@/shared/enums/entities.enum';
import { UsersStatus } from '@/shared/enums/users.enum';
import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class Users1752420032270 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: Entities.USERS,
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
            length: '200',
            isNullable: true,
          },
          {
            name: 'last_name',
            type: 'varchar',
            length: '200',
            isNullable: true,
          },
          {
            name: 'email',
            type: 'varchar',
            length: '320',
            isUnique: true,
          },
          {
            name: 'signup_source',
            type: 'varchar',
            length: '50',
          },
          {
            name: 'token_version',
            type: 'int',
            default: 0,
          },
          {
            name: 'phone',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'birth_date',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'gender',
            type: 'varchar',
            length: '10',
            isNullable: true,
          },
          {
            name: 'bio',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'profession',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'cities_id',
            type: 'uuid',
            isNullable: true,
          },
          {
            name: 'neighborhood',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'municipality',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'password',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'intentions',
            type: 'text',
            isArray: true,
            isNullable: true,
          },
          {
            name: 'image',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'identity_document',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'status',
            type: 'varchar',
            length: '200',
            default: `'${UsersStatus.ENABLED}'`,
          },
          {
            name: 'is_admin',
            type: 'boolean',
            default: false,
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
    await queryRunner.dropTable(Entities.USERS);
  }
}
