import { Pool } from 'pg';

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
};

function getConnectionString(): string | undefined {
  const raw = process.env.DATABASE_URL;
  if (!raw) return undefined;

  try {
    const parsed = new URL(raw);
    // Strip Prisma-specific ?schema= param so node-postgres parses cleanly
    parsed.searchParams.delete('schema');
    return parsed.toString();
  } catch {
    return raw;
  }
}

export const db =
  globalForPg.pgPool ??
  new Pool({
    connectionString: getConnectionString(),
    max: 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPg.pgPool = db;
}
