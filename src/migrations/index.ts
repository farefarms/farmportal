import * as migration_20261110_210833_initial from './20261110_210833_initial';
import * as migration_20261129_181009_cms_editable_content from './20261129_181009_cms_editable_content';

export const migrations = [
  {
    up: migration_20261110_210833_initial.up,
    down: migration_20261110_210833_initial.down,
    name: '20261110_210833_initial',
  },
  {
    up: migration_20261129_181009_cms_editable_content.up,
    down: migration_20261129_181009_cms_editable_content.down,
    name: '20261129_181009_cms_editable_content'
  },
];
