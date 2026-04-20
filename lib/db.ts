import { Pool } from "pg";

let pool: Pool | null = null;

function initPool() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }
  pool = new Pool({ connectionString });
  return pool;
}

export function getPool() {
  if (!pool) return initPool();
  return pool;
}

export async function query<T extends Record<string, unknown>>(
  text: string,
  params: unknown[] = []
) {
  const p = getPool();
  return p.query<T>(text, params);
}
