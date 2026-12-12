#!/usr/bin/env node
// AIN-622: re-runnable inventory of the integrity rules each database enforces today.
//
// Inventory mode (AC1): applies each service's migrations, one at a time, to an EMPTY disposable
// database and snapshots pg_constraint (foreign key, unique, check, primary key, exclusion),
// unique indexes that back no constraint, and non-internal triggers after every migration. Each
// row is attributed to the migration that created it; a rule that is dropped and recreated (or
// whose definition changes) is attributed to the latest migration that touched it.
//
//   node scripts/inventory-db-constraints.mjs \
//     --api-database-url <empty db url> --network-database-url <empty db url> \
//     [--api-migrations <dir>] [--network-migrations <dir>] --out <constraints-inventory.csv>
//
// Check mode (AC10): reports every inventory table or rule that no integrity-matrix row classifies.
// A table is classified when a matrix row has the same database and table; a rule is classified
// when a matrix row of the same database lists its name in enforcement_today.
//
//   node scripts/inventory-db-constraints.mjs --check <integrity-matrix.csv> --inventory <inventory.csv> [--strict]
//
// Never point the URLs at a shared database: the script runs every migration against them.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_API_MIGRATIONS = path.join(ROOT, 'EnsuredAPI/src/db/migrations');
const DEFAULT_NETWORK_MIGRATIONS = path.join(ROOT, 'EnsuredNetwork/backend/migrations');
const HEADER = [
  'database',
  'table',
  'kind',
  'name',
  'columns',
  'definition',
  'ref_table',
  'ref_columns',
  'created_by',
];
const KINDS = { f: 'foreign_key', u: 'unique', c: 'check', p: 'primary_key', x: 'exclusion' };

function usage(message) {
  console.error(`${message}\n
Inventory: node scripts/inventory-db-constraints.mjs --api-database-url <url> --network-database-url <url>
             [--api-migrations <dir>] [--network-migrations <dir>] --out <file.csv>
Check:     node scripts/inventory-db-constraints.mjs --check <integrity-matrix.csv> --inventory <inventory.csv> [--strict]`);
  process.exit(2);
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--strict') args.strict = true;
    else if (arg.startsWith('--')) {
      const value = argv[i + 1];
      if (value === undefined || value.startsWith('--')) usage(`Missing value for ${arg}`);
      args[arg.slice(2)] = value;
      i++;
    } else usage(`Unexpected argument ${arg}`);
  }
  return args;
}

// ---------------------------------------------------------------- CSV

function csvField(value) {
  const text = value == null ? '' : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(rows) {
  return `${[HEADER, ...rows.map((r) => HEADER.map((h) => r[h]))].map((r) => r.map(csvField).join(',')).join('\n')}\n`;
}

/** RFC 4180 parser: quoted fields, doubled quotes, embedded commas and newlines. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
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
  const [header = [], ...body] = rows.filter((r) => !(r.length === 1 && r[0] === ''));
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), (r[i] ?? '').trim()])));
}

// ---------------------------------------------------------------- PostgreSQL via psql

function psql(url, sql, extraArgs = []) {
  const result = spawnSync(
    'psql',
    ['-X', '-q', '-v', 'ON_ERROR_STOP=1', '-At', ...extraArgs, url],
    {
      input: sql,
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
    },
  );
  if (result.error) throw new Error(`psql could not start: ${result.error.message}`);
  if (result.status !== 0) throw new Error(`psql failed: ${result.stderr.trim()}`);
  return result.stdout;
}

const USER_SCHEMAS = `n.nspname NOT IN ('pg_catalog', 'information_schema') AND n.nspname NOT LIKE 'pg_toast%' AND n.nspname NOT LIKE 'pg_temp%'`;

const SNAPSHOT_SQL = `
SELECT coalesce(json_agg(x), '[]'::json) FROM (
  SELECT con.contype::text AS kind, n.nspname AS schema, c.relname AS tbl, con.oid::text AS oid, con.conname AS name,
         pg_get_constraintdef(con.oid) AS def,
         (SELECT string_agg(a.attname, ',' ORDER BY k.ord)
            FROM unnest(con.conkey) WITH ORDINALITY AS k(attnum, ord)
            JOIN pg_attribute a ON a.attrelid = con.conrelid AND a.attnum = k.attnum) AS cols,
         rn.nspname AS ref_schema, rc.relname AS ref_tbl,
         (SELECT string_agg(a.attname, ',' ORDER BY k.ord)
            FROM unnest(con.confkey) WITH ORDINALITY AS k(attnum, ord)
            JOIN pg_attribute a ON a.attrelid = con.confrelid AND a.attnum = k.attnum) AS ref_cols
    FROM pg_constraint con
    JOIN pg_class c ON c.oid = con.conrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
    LEFT JOIN pg_class rc ON rc.oid = con.confrelid
    LEFT JOIN pg_namespace rn ON rn.oid = rc.relnamespace
   WHERE con.contype IN ('f', 'u', 'c', 'p', 'x') AND ${USER_SCHEMAS}
  UNION ALL
  SELECT 'unique_index', n.nspname, t.relname, i.indexrelid::text, ic.relname,
         pg_get_indexdef(i.indexrelid),
         (SELECT string_agg(CASE WHEN k.attnum = 0 THEN pg_get_indexdef(i.indexrelid, k.ord::int, true)
                                 ELSE a.attname::text END, ',' ORDER BY k.ord)
            FROM unnest(i.indkey::int2[]) WITH ORDINALITY AS k(attnum, ord)
            LEFT JOIN pg_attribute a ON a.attrelid = i.indrelid AND a.attnum = k.attnum
           WHERE k.ord <= i.indnkeyatts),
         NULL, NULL, NULL
    FROM pg_index i
    JOIN pg_class ic ON ic.oid = i.indexrelid
    JOIN pg_class t ON t.oid = i.indrelid
    JOIN pg_namespace n ON n.oid = t.relnamespace
   WHERE i.indisunique AND ${USER_SCHEMAS}
     AND NOT EXISTS (SELECT 1 FROM pg_constraint con
                      WHERE con.conindid = i.indexrelid AND con.contype IN ('u', 'p', 'x'))
  UNION ALL
  SELECT 'trigger', n.nspname, c.relname, tg.oid::text, tg.tgname,
         pg_get_triggerdef(tg.oid),
         (SELECT string_agg(a.attname, ',' ORDER BY k.ord)
            FROM unnest(tg.tgattr::int2[]) WITH ORDINALITY AS k(attnum, ord)
            JOIN pg_attribute a ON a.attrelid = tg.tgrelid AND a.attnum = k.attnum),
         NULL, NULL, NULL
    FROM pg_trigger tg
    JOIN pg_class c ON c.oid = tg.tgrelid
    JOIN pg_namespace n ON n.oid = c.relnamespace
   WHERE NOT tg.tgisinternal AND ${USER_SCHEMAS}
) x;`;

const qualified = (schema, table) =>
  !table ? '' : schema && schema !== 'public' ? `${schema}.${table}` : table;

function snapshot(url) {
  return JSON.parse(psql(url, SNAPSHOT_SQL).trim() || '[]').map((r) => ({
    kind: KINDS[r.kind] ?? r.kind,
    table: qualified(r.schema, r.tbl),
    name: r.name,
    oid: r.oid,
    columns: r.cols ?? '',
    definition: r.def ?? '',
    ref_table: qualified(r.ref_schema, r.ref_tbl),
    ref_columns: r.ref_cols ?? '',
  }));
}

function assertEmpty(url, label) {
  const count = Number(
    psql(
      url,
      `SELECT count(*) FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace WHERE c.relkind IN ('r', 'p') AND ${USER_SCHEMAS};`,
    ).trim(),
  );
  if (count !== 0) {
    throw new Error(
      `${label} database is not empty (${count} tables). Point it at a fresh disposable database.`,
    );
  }
}

/** Tracks each rule across migrations; a new OID or a changed definition re-attributes it. */
function createTracker() {
  const known = new Map();
  return {
    record(rows, migrationName) {
      const seen = new Set();
      for (const row of rows) {
        const key = `${row.kind}|${row.table}|${row.name}`;
        seen.add(key);
        const previous = known.get(key);
        const changed =
          !previous || previous.oid !== row.oid || previous.definition !== row.definition;
        known.set(key, { ...row, created_by: changed ? migrationName : previous.created_by });
      }
      for (const key of [...known.keys()]) if (!seen.has(key)) known.delete(key);
    },
    rows: () => [...known.values()],
  };
}

// ---------------------------------------------------------------- marketplace (EnsuredAPI) migrations

function listApiMigrations(dir) {
  const files = readdirSync(dir).filter((f) => /\.(ts|js|cjs)$/.test(f) && !f.endsWith('.d.ts'));
  // createMigrator loads *.ts from source and *.js when compiled; never both.
  const ts = files.filter((f) => f.endsWith('.ts'));
  return (ts.length ? ts : files).sort();
}

/**
 * Builds the Umzug-style context the EnsuredAPI migrations expect. Uses the Sequelize QueryInterface
 * from the migrations' own package when it is installed; otherwise a raw-SQL-only context backed by
 * psql (enough for migrations that only call context.sequelize.query).
 */
async function apiContext(dir, url) {
  const appRequire = createRequire(path.join(dir, 'noop.js'));
  let Sequelize = null;
  try {
    ({ Sequelize } = appRequire('sequelize'));
  } catch {
    Sequelize = null;
  }
  if (Sequelize) {
    const sequelize = new Sequelize(url, { dialect: 'postgres', logging: false });
    await sequelize.authenticate();
    return {
      appRequire,
      context: sequelize.getQueryInterface(),
      close: () => sequelize.close(),
    };
  }
  const sequelize = {
    query: async (sql) => {
      psql(url, sql);
      return [[], undefined];
    },
  };
  const context = new Proxy(
    { sequelize },
    {
      get(target, prop) {
        if (prop in target || typeof prop === 'symbol' || prop === 'then') return target[prop];
        throw new Error(
          `Migration called queryInterface.${String(prop)}, which needs Sequelize. Install the migrations' package dependencies (e.g. npm --prefix EnsuredAPI ci).`,
        );
      },
    },
  );
  return { appRequire, context, close: async () => {} };
}

function registerTypeScript(appRequire, dir) {
  try {
    appRequire('ts-node').register({ transpileOnly: true, dir });
    return;
  } catch {
    /* fall through */
  }
  throw new Error(
    `TypeScript migrations in ${dir} need ts-node from their package (npm --prefix EnsuredAPI ci).`,
  );
}

async function inventoryApi(url, dir) {
  if (!existsSync(dir)) throw new Error(`API migrations not found at ${dir}`);
  assertEmpty(url, 'API');
  const files = listApiMigrations(dir);
  const tracker = createTracker();
  const { appRequire, context, close } = await apiContext(dir, url);
  try {
    if (files.some((f) => f.endsWith('.ts'))) registerTypeScript(appRequire, dir);
    for (const file of files) {
      const migrationPath = path.join(dir, file);
      // Same recorded name as EnsuredAPI's createMigrator (.js deployments keep the .ts name).
      const name = file.replace(/\.(js|cjs)$/, '.ts');
      const migration = appRequire(migrationPath);
      const up = migration.up ?? migration.default?.up;
      if (typeof up !== 'function') throw new Error(`${file} exports no up()`);
      try {
        await up({ name, path: migrationPath, context });
      } catch (error) {
        throw new Error(`migration ${file} failed: ${error.message}`, { cause: error });
      }
      tracker.record(snapshot(url), name);
    }
  } finally {
    await close();
  }
  return tracker.rows().map((r) => ({ ...r, database: 'marketplace' }));
}

// ---------------------------------------------------------------- network (EnsuredNetwork) SQL migrations

function inventoryNetwork(url, dir) {
  if (!existsSync(dir)) throw new Error(`Network migrations not found at ${dir}`);
  assertEmpty(url, 'Network');
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort();
  const tracker = createTracker();
  for (const file of files) {
    try {
      psql(url, readFileSync(path.join(dir, file), 'utf8'), ['--single-transaction']);
    } catch (error) {
      throw new Error(`migration ${file} failed: ${error.message}`, { cause: error });
    }
    tracker.record(snapshot(url), file);
  }
  return tracker.rows().map((r) => ({ ...r, database: 'network' }));
}

const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

async function runInventory(args) {
  for (const flag of ['api-database-url', 'network-database-url', 'out']) {
    if (!args[flag]) usage(`Missing --${flag}`);
  }
  const apiDir = path.resolve(args['api-migrations'] ?? DEFAULT_API_MIGRATIONS);
  const networkDir = path.resolve(args['network-migrations'] ?? DEFAULT_NETWORK_MIGRATIONS);
  const rows = [
    ...(await inventoryApi(args['api-database-url'], apiDir)),
    ...inventoryNetwork(args['network-database-url'], networkDir),
  ].sort(
    (a, b) =>
      compare(a.database, b.database) ||
      compare(a.table, b.table) ||
      compare(a.kind, b.kind) ||
      compare(a.name, b.name),
  );
  const out = path.resolve(args.out);
  mkdirSync(path.dirname(out), { recursive: true });
  writeFileSync(out, toCsv(rows));
  const count = (db) => rows.filter((r) => r.database === db).length;
  console.log(
    `Wrote ${rows.length} rules (marketplace ${count('marketplace')}, network ${count('network')}) to ${path.relative(process.cwd(), out) || out}`,
  );
}

// ---------------------------------------------------------------- check mode (AC10)

function runCheck(args) {
  if (!args.inventory) usage('Missing --inventory');
  const matrix = parseCsv(readFileSync(args.check, 'utf8'));
  const inventory = parseCsv(readFileSync(args.inventory, 'utf8'));
  const tables = new Set(matrix.map((r) => `${r.database}|${r.table}`));
  const names = new Set(
    matrix.flatMap((r) =>
      (r.enforcement_today ?? '')
        .split(/[\s;|,]+/)
        .filter(Boolean)
        .map((name) => `${r.database}|${name}`),
    ),
  );
  const lines = [];
  const reportedTables = new Set();
  for (const r of inventory) {
    const tableKey = `${r.database}|${r.table}`;
    if (!tables.has(tableKey) && !reportedTables.has(tableKey)) {
      reportedTables.add(tableKey);
      lines.push(`UNCLASSIFIED table ${r.database}.${r.table}`);
    }
    if (!names.has(`${r.database}|${r.name}`)) {
      lines.push(`UNCLASSIFIED ${r.kind} ${r.database}.${r.table}.${r.name}`);
    }
  }
  for (const line of lines) console.log(line);
  console.log(
    lines.length
      ? `${lines.length} unclassified item(s) in ${args.inventory}`
      : `All ${inventory.length} inventory rules are classified by ${args.check}`,
  );
  process.exitCode = lines.length && args.strict ? 1 : 0;
}

const args = parseArgs(process.argv.slice(2));
try {
  if (args.check) runCheck(args);
  else await runInventory(args);
} catch (error) {
  console.error(`inventory-db-constraints: ${error.message}`);
  process.exitCode = 1;
}
