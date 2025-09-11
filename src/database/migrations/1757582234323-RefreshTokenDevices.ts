import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class RefreshTokenDevices1757582234323 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
          "refresh_tokens",
          new TableColumn({
              name: "deviceId",
              type: "varchar",
              isNullable: true,
          })
        );

        await queryRunner.addColumn(
          "refresh_tokens",
          new TableColumn({
              name: "userAgent",
              type: "varchar",
              isNullable: true,
          })
        );

        await queryRunner.addColumn(
          "refresh_tokens",
          new TableColumn({
              name: "ip",
              type: "varchar",
              isNullable: true,
          })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn("refresh_tokens", "ip");
        await queryRunner.dropColumn("refresh_tokens", "userAgent");
        await queryRunner.dropColumn("refresh_tokens", "deviceId");
    }
}
