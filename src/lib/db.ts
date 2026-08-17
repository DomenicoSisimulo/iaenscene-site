import { Pool } from 'pg';

const pool = new Pool({
  host: 'db.coxmzgotdoofgqebqrpf.supabase.co',
  port: 5432,
  database: 'postgres',
  user: 'postgres',
  password: process.env.SUPABASE_DB_PASSWORD ?? 'Valletluc1&!',
  ssl: { rejectUnauthorized: false },
  max: 5,
  connectionTimeoutMillis: 4000,
  idleTimeoutMillis: 10000,
});

export async function query<T = Record<string, unknown>>(
  sql: string,
  params?: unknown[]
): Promise<T[]> {
  const client = await pool.connect();
  try {
    const result = await client.query(sql, params);
    return result.rows as T[];
  } finally {
    client.release();
  }
}
