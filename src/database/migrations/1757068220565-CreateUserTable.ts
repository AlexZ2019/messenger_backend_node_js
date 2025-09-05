import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateUserTable1757068220565 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: "users",
              columns: [
                  {
                      name: "id",
                      type: "int",
                      isPrimary: true,
                      isGenerated: true,
                      generationStrategy: "increment",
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
          true,
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("users");
    }

}

