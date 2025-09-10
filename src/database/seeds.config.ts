import { DataSource } from 'typeorm';
import { dataSourceOptions } from './migrations-data-source';
import { runSeeders } from 'typeorm-extension';

(async (): Promise<void> => {
  const dataSource = new DataSource(dataSourceOptions);
  await dataSource.initialize();
  await runSeeders(dataSource);
})();
