import chalk from 'chalk';
import yargsFactory = require('yargs/yargs');
import { hideBin } from 'yargs/helpers';
import { execSync } from 'child_process';

const usage =
  '\nTis but a wrapper around the ABSURD typeorm-cli need to have full paths in migration scripts';

const argv = yargsFactory(hideBin(process.argv))
  .usage(usage)
  .option('n', {
    alias: 'name',
    describe: 'Set migration name in the script-specified directory.',
    type: 'string',
    demandOption: true,
  })
  .help(false)
  .parseSync();

if (argv['n'] || argv['name']) {
  let fileName = argv['n'] as string | undefined;
  fileName ||= (argv['name'] as string | undefined);
  //eslint-disable-next-line
  console.log(
    chalk.blueBright(`Creating a migration with name: ${fileName}`),
  );
  try {
    process.stdout.write(
      execSync(
        `yarn typeorm migration:generate ./src/database/migrations/${fileName}`,
      ),
    );
    process.stdout.write(
      `\n${chalk.bgBlackBright(
        'Remember to delete the line_model_settings ALTER COLUMN query, as it will yield a syntax error.\n For more information, check the line-model-settings-entity.',
      )}`,
    );
  } catch (err) {
    //eslint-disable-next-line
    console.log(
      chalk.bgYellow(
        `\n${err.stderr.toString()}\nThere might have been no changes to entities.\nPlease check, if you have saved your changes & whether the entities path regex in the dataSource settings is correct\nTo create an empty migration, simply run "yarn migration:create"`,
      ),
    );
  }
}
