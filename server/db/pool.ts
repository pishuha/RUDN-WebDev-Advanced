import { Pool } from 'pg';

console.log('Connecting to DB:', process.env.DATABASE_URL);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
