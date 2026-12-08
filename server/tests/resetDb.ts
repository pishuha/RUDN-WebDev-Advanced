import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from '../db/pool.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function resetDb(): Promise<void> {
  const schema = readFileSync(resolve(__dirname, '../db/schema.sql'), 'utf-8');
  const seed = readFileSync(resolve(__dirname, '../db/seed.sql'), 'utf-8');

  await pool.query(schema);
  await pool.query(seed);
}
