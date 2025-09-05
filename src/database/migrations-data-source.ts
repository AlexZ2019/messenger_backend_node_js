import * as dotenv from 'dotenv';
import * as path from 'path';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';
import { seeds } from './seeds';

dotenv.config({ path: path.resolve(__dirname + '../../../.env') });

export const dataSourceOptions: DataSourceOptions & SeederOptions = {
  url: process.env.MIGRATIONS_URL,
  entities: ['src/**/*entity.{js,ts}'],
  migrations: ['src/database/migrations/*.ts'],
  migrationsTableName: 'typeorm_migrations',
  seeds,
  type: 'postgres',
  synchronize: false,
  database: 'local',
};

const dataSource = new DataSource(dataSourceOptions);

export default dataSource;
