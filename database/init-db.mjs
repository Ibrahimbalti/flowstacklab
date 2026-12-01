import fs from 'node:fs';
import path from 'node:path';
import { Pool } from 'pg';

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

const rawUrl = process.env.DATABASE_URL;
if (!rawUrl) {
  console.error('Missing DATABASE_URL in environment or .env.local');
  process.exit(1);
}

const parsed = new URL(rawUrl);
parsed.searchParams.delete('schema');

const pool = new Pool({ connectionString: parsed.toString() });

async function main() {
  const schemaPath = path.join(process.cwd(), 'database', 'schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');
  await pool.query(sql);

  const { rows } = await pool.query(
    'SELECT slug, name, category, is_active FROM tools ORDER BY slug ASC'
  );
  console.log(`Schema applied successfully. Seeded ${rows.length} tools in flowstacklab:`);
  for (const row of rows) {
    console.log(`  - ${row.slug} (${row.name}) [${row.category}]`);
  }
}

main()
  .catch((err) => {
    console.error('Database initialization failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
