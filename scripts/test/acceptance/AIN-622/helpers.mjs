// Shared helpers for the AIN-622 acceptance tests (integrity inventory + matrix).
//
// Contract pinned by these tests (Architect design, AIN-622 comment 13340):
//   node scripts/inventory-db-constraints.mjs \
//     --api-database-url <empty db url> --network-database-url <empty db url> \
//     [--api-migrations <dir>] [--network-migrations <dir>] --out <inventory.csv>
//   node scripts/inventory-db-constraints.mjs --check <integrity-matrix.csv> --inventory <inventory.csv> [--strict]
// Defaults: --api-migrations EnsuredAPI/src/db/migrations, --network-migrations EnsuredNetwork/backend/migrations.
//
// The disposable PostgreSQL server comes from AIN622_ADMIN_DATABASE_URL (a superuser URL on a throwaway
// server, never port 5432 of a shared machine). Tests that need it FAIL, not skip, when it is unset.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const here = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(here, '../../../..');
export const SCRIPT = path.join(ROOT, 'scripts/inventory-db-constraints.mjs');
export const FIXTURES = path.join(here, 'fixtures');

export const INVENTORY_HEADER =
  'database,table,kind,name,columns,definition,ref_table,ref_columns,created_by';

export const KIND = {
  foreign_key: /^(f|fk|foreign[ _-]?key)$/i,
  unique: /^(u|unique)$/i,
  unique_index: /^(unique[ _-]?index|ui)$/i,
  check: /^(c|check)$/i,
  primary_key: /^(p|pk|primary[ _-]?key)$/i,
  trigger: /^(t|trigger)$/i,
};

export function assertScriptExists(assert) {
  assert.ok(existsSync(SCRIPT), `AIN-622 AC1: ${path.relative(ROOT, SCRIPT)} does not exist yet`);
}

export function adminUrl(assert) {
  const url = process.env.AIN622_ADMIN_DATABASE_URL;
  assert.ok(
    url,
    'AIN622_ADMIN_DATABASE_URL must point at a disposable PostgreSQL 16 superuser URL',
  );
  const parsed = new URL(url);
  assert.ok(
    !['5432', ''].includes(parsed.port) || process.env.AIN622_ALLOW_PORT_5432 === '1',
    'refusing to use port 5432 (shared developer database); use a disposable server',
  );
  return url;
}

export function psql(url, sql) {
  const result = spawnSync('psql', ['-X', '-v', 'ON_ERROR_STOP=1', '-At', url], {
    input: sql,
    encoding: 'utf8',
  });
  if (result.status !== 0) throw new Error(`psql failed: ${result.stderr}`);
  return result.stdout.trim();
}

/** Creates a fresh, empty database and returns its URL. */
export function freshDatabase(admin, prefix) {
  const name = `${prefix}_${randomUUID().replace(/-/g, '').slice(0, 12)}`;
  psql(admin, `CREATE DATABASE "${name}";`);
  const url = new URL(admin);
  url.pathname = `/${name}`;
  return {
    name,
    url: url.toString(),
    drop: () => psql(admin, `DROP DATABASE IF EXISTS "${name}" WITH (FORCE);`),
  };
}

export function runScript(args, options = {}) {
  return spawnSync(process.execPath, [SCRIPT, ...args], {
    cwd: ROOT,
    encoding: 'utf8',
    timeout: 240000,
    ...options,
  });
}

/** Minimal RFC 4180 CSV parser (quoted fields, doubled quotes, embedded commas/newlines). */
export function parseCsv(text) {
  const rows = [];
  let row = [],
    field = '',
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else field += ch;
  }
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  const [header, ...body] = rows.filter((r) => !(r.length === 1 && r[0] === ''));
  return {
    header,
    records: body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? '']))),
  };
}

export function readCsv(file) {
  return parseCsv(readFileSync(file, 'utf8'));
}

/** Migration names may be recorded as .ts (createMigrator renames .js -> .ts); compare without extension. */
export function migrationBase(name) {
  return path.basename(String(name)).replace(/\.(ts|js|cjs|mjs|sql)$/, '');
}
