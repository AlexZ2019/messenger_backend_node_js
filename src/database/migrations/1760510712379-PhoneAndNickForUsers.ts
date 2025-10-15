import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddPhoneAndNicknameColumns1760510564106 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumns("users", [
            new TableColumn({
                name: "phoneHash",
                type: "varchar",
                length: "255",
                isNullable: true,
                isUnique: true,
            }),
            new TableColumn({
                name: "nickname",
                type: "varchar",
                length: "20",
                isNullable: true,
                isUnique: true,
            }),
        ]);

        // дозволяємо firstname і lastname бути NULL
        await queryRunner.changeColumn(
          "users",
          "firstname",
          new TableColumn({
              name: "firstname",
              type: "varchar",
              length: "255",
              isNullable: true,
          })
        );

        await queryRunner.changeColumn(
          "users",
          "lastname",
          new TableColumn({
              name: "lastname",
              type: "varchar",
              length: "255",
              isNullable: true,
          })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.changeColumn(
          "users",
          "firstname",
          new TableColumn({
              name: "firstname",
              type: "varchar",
              length: "255",
              isNullable: false,
          })
        );

        await queryRunner.changeColumn(
          "users",
          "lastname",
          new TableColumn({
              name: "lastname",
              type: "varchar",
              length: "255",
              isNullable: false,
          })
        );

        await queryRunner.dropColumns("users", ["phoneHash", "nickname"]);
    }
}
