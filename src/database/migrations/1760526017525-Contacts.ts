import { MigrationInterface, QueryRunner, Table, TableUnique, TableForeignKey } from "typeorm";

export class Contacts1760526017525 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
          new Table({
              name: "user_contacts",
              columns: [
                  {
                      name: "id",
                      type: "uuid",
                      isPrimary: true,
                      isGenerated: true,
                      generationStrategy: "uuid",
                  },
                  {
                      name: "userId",
                      type: "uuid",
                      isNullable: false,
                  },
                  {
                      name: "contactUserId",
                      type: "uuid",
                      isNullable: false,
                  },
                  {
                      name: "createdAt",
                      type: "timestamp",
                      default: "now()",
                  },
              ],
          }),
          true
        );

        await queryRunner.createUniqueConstraint(
          "user_contacts",
          new TableUnique({
              columnNames: ["userId", "contactUserId"],
          })
        );

        await queryRunner.createForeignKey(
          "user_contacts",
          new TableForeignKey({
              columnNames: ["userId"],
              referencedTableName: "users",
              referencedColumnNames: ["id"],
              onDelete: "CASCADE",
          })
        );

        await queryRunner.createForeignKey(
          "user_contacts",
          new TableForeignKey({
              columnNames: ["contactUserId"],
              referencedTableName: "users",
              referencedColumnNames: ["id"],
              onDelete: "CASCADE",
          })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const table = await queryRunner.getTable("user_contacts");
        const foreignKeys = table!.foreignKeys.filter(
          fk => fk.columnNames.indexOf("userId") !== -1 || fk.columnNames.indexOf("contactUserId") !== -1
        );
        await queryRunner.dropForeignKeys("user_contacts", foreignKeys);

        const unique = table!.uniques.find(uq => uq.columnNames.includes("userId") && uq.columnNames.includes("contactUserId"));
        if (unique) await queryRunner.dropUniqueConstraint("user_contacts", unique);

        await queryRunner.dropTable("user_contacts");
    }
}
