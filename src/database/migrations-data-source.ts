import * as dotenv from 'dotenv';
import * as path from 'path';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';
import { seeds } from './seeds';

dotenv.config({ path: path.resolve(__dirname + '../../../.env') });

export const dataSourceOptions: DataSourceOptions & SeederOptions = {
  type: 'postgres',  
  host: process.env.POSTGRES_HOST,
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB_NAME,
  url: process.env.MIGRATIONS_URL,
  entities: [__dirname + '/../**/entities/*.entity.{js,ts}'],
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  migrationsTableName: 'typeorm_migrations',
  seeds,
  synchronize: false,
};

const dataSource = new DataSource(dataSourceOptions);

export default dataSource;
