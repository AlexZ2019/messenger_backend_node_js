import { MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class Initial1757313483364 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

        await queryRunner.createTable(
          new Table({
              name: "users",
              columns: [
                  {
                      name: "id",
                      type: "uuid",
                      isPrimary: true,
                      generationStrategy: "uuid",
                      default: "uuid_generate_v4()",
                  },
                  {
                      name: "email",
                      type: "varchar",
                      isUnique: true,
                      isNullable: false,
                  },
                  {
                      name: "firstname",
                      type: "varchar",
                      isNullable: false,
                  },
                  {
                      name: "lastname",
                      type: "varchar",
                      isNullable: false,
                  },
                  {
                      name: "passwordHash",
                      type: "varchar",
                      isNullable: false,
                  },
                  {
                      name: "createdAt",
                      type: "timestamp",
                      default: "CURRENT_TIMESTAMP",
                  },
                  {
                      name: "updatedAt",
                      type: "timestamp",
                      default: "CURRENT_TIMESTAMP",
                      onUpdate: "CURRENT_TIMESTAMP",
                  },
              ],
          }),
          true
        );

        await queryRunner.createTable(
          new Table({
              name: "refresh_tokens",
              columns: [
                  {
                      name: "id",
                      type: "uuid",
                      isPrimary: true,
                      generationStrategy: "uuid",
                      default: "uuid_generate_v4()",
                  },
                  {
                      name: "userId",
                      type: "uuid",
                      isNullable: false,
                  },
                  {
                      name: "deviceId",
                      type: "varchar",
                      isNullable: true,
                  },
                  {
                      name: "userAgent",
                      type: "varchar",
                      isNullable: true,
                  },
                  {
                      name: "ip",
                      type: "varchar",
                      isNullable: true,
                  },
                  {
                      name: "token",
                      type: "varchar",
                      isUnique: true,
                  },
                  {
                      name: "expiresAt",
                      type: "timestamp",
                      isNullable: false,
                  },
                  {
                      name: "createdAt",
                      type: "timestamp",
                      default: "now()",
                  },
                  {
                      name: "updatedAt",
                      type: "timestamp",
                      default: "now()",
                      onUpdate: "CURRENT_TIMESTAMP",
                  },
              ],
              uniques: [
                  {
                      name: "UQ_refresh_tokens_user_device",
                      columnNames: ["userId", "deviceId"],
                  },
              ],
          }),
          true
        );

        await queryRunner.createForeignKey(
          "refresh_tokens",
          new TableForeignKey({
              columnNames: ["userId"],
              referencedColumnNames: ["id"],
              referencedTableName: "users",
              onDelete: "CASCADE",
          })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("refresh_tokens");
        const foreignKey = table!.foreignKeys.find(
          fk => fk.columnNames.indexOf("userId") !== -1
        );
        if (foreignKey) {
            await queryRunner.dropForeignKey("refresh_tokens", foreignKey);
        }

        await queryRunner.dropTable("refresh_tokens");
        await queryRunner.dropTable("users");
        await queryRunner.query(`DROP EXTENSION IF EXISTS "uuid-ossp"`);
    }
}
