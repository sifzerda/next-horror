import { spawnSync } from 'node:child_process';
import { validateTestDatabase } from '../lib/testDatabase.mjs';

const database = validateTestDatabase(process.env.E2E_DATABASE_URL);
const result = spawnSync(process.execPath, ['node_modules/prisma/build/index.js', 'db', 'push'], {
  stdio: 'inherit', env: { ...process.env, DATABASE_URL: database }
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
