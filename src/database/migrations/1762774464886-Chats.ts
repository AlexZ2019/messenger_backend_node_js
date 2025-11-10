import { MigrationInterface, QueryRunner, Table, TableUnique } from 'typeorm';

export class Chats1762774464886 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'chats',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'uuid',
          },
          {
            name: 'user1_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'user2_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamptz',
            default: 'now()',
          },
        ],
      }),
    );

    await queryRunner.createUniqueConstraint(
      'chats',
      new TableUnique({
        name: 'UQ_chats_user1_user2',
        columnNames: ['user1_id', 'user2_id'],
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropUniqueConstraint('chats', 'UQ_chats_user1_user2');
    await queryRunner.dropTable('chats');
  }
}
