// AIN-622 AC1: a re-runnable script inventories every FK, unique, check and trigger constraint
// per database (marketplace = EnsuredAPI migrations, network = EnsuredNetwork SQL migrations),
// with database, table, columns and the migration that created it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  FIXTURES,
  INVENTORY_HEADER,
  KIND,
  ROOT,
  adminUrl,
  assertScriptExists,
  freshDatabase,
  migrationBase,
  readCsv,
  runScript,
} from './helpers.mjs';

const API_FIXTURE = path.join(FIXTURES, 'api-migrations');
const NETWORK_FIXTURE = path.join(FIXTURES, 'network-migrations');
const M1 = '20990101000000-create-orgs-and-deals';
const M2 = '20990102000000-deal-unique-and-check';
const M3 = '20990103000000-deal-trigger-and-state-change';
const NET = '001_fixture_network';

function inventoryOnce(admin, outDir, label) {
  const api = freshDatabase(admin, 'ain622_api');
  const network = freshDatabase(admin, 'ain622_net');
  const out = path.join(outDir, `${label}.csv`);
  try {
    const result = runScript([
      '--api-database-url',
      api.url,
      '--network-database-url',
      network.url,
      '--api-migrations',
      API_FIXTURE,
      '--network-migrations',
      NETWORK_FIXTURE,
      '--out',
      out,
    ]);
    assert.equal(
      result.status,
      0,
      `inventory script failed (${result.status}):\n${result.stdout}\n${result.stderr}`,
    );
    assert.ok(existsSync(out), 'inventory CSV was written');
    return { out, text: readFileSync(out, 'utf8') };
  } finally {
    api.drop();
    network.drop();
  }
}

function find(records, predicate, message) {
  const hits = records.filter(predicate);
  assert.equal(
    hits.length,
    1,
    `${message}: expected exactly one row, got ${hits.length}\n${JSON.stringify(hits, null, 1)}`,
  );
  return hits[0];
}

test('AC1: script exists at scripts/inventory-db-constraints.mjs', () => {
  assertScriptExists(assert);
});

test(
  'AC1: fixture inventory lists every FK, unique, check and trigger with database, table, columns and creating migration',
  { timeout: 300000 },
  () => {
    assertScriptExists(assert);
    const admin = adminUrl(assert);
    const dir = mkdtempSync(path.join(tmpdir(), 'ain622-'));
    try {
      const { out, text } = inventoryOnce(admin, dir, 'first');
      assert.equal(
        text.split(/\r?\n/)[0],
        INVENTORY_HEADER,
        'inventory header is the agreed column contract',
      );
      const { records } = readCsv(out);
      const api = records.filter((r) => r.database === 'marketplace');
      const net = records.filter((r) => r.database === 'network');
      assert.ok(
        records.every((r) => ['marketplace', 'network'].includes(r.database)),
        'database column is marketplace or network',
      );

      // (a) foreign key, created by M1, with referenced table and columns.
      const fk = find(api, (r) => r.name === 'fixture_deals_org_fk', 'FK fixture_deals_org_fk');
      assert.match(fk.kind, KIND.foreign_key);
      assert.equal(fk.table, 'fixture_deals');
      assert.match(fk.columns, /organizationId/);
      assert.equal(fk.ref_table, 'fixture_orgs');
      assert.match(fk.ref_columns, /\bid\b/);
      assert.equal(migrationBase(fk.created_by), M1);
      assert.match(fk.definition, /FOREIGN KEY/i, 'definition comes from pg_get_constraintdef');

      // (b) unique and checks, created by M2.
      const uq = find(
        api,
        (r) => r.name === 'fixture_deals_org_external_unique',
        'unique constraint',
      );
      assert.match(uq.kind, KIND.unique);
      assert.match(uq.columns, /organizationId/);
      assert.match(uq.columns, /externalId/);
      assert.equal(migrationBase(uq.created_by), M2);
      const amount = find(api, (r) => r.name === 'fixture_deals_amount_check', 'amount check');
      assert.match(amount.kind, KIND.check);
      assert.match(amount.definition, /amount\s*>=\s*/i);
      assert.equal(migrationBase(amount.created_by), M2);

      // A partial unique index is a uniqueness rule too (AC1 "every ... unique"); pg_constraint alone misses it.
      const partial = find(
        api,
        (r) => r.name === 'fixture_deals_one_open_per_org',
        'partial unique index',
      );
      assert.match(partial.kind, KIND.unique_index);
      assert.match(partial.definition, /UNIQUE INDEX/i);
      assert.match(partial.definition, /WHERE/i);
      assert.equal(migrationBase(partial.created_by), M2);

      // (c) trigger, and a check dropped and recreated -> attributed to the latest migration.
      const trg = find(api, (r) => r.name === 'fixture_deals_amount_immutable', 'trigger');
      assert.match(trg.kind, KIND.trigger);
      assert.equal(trg.table, 'fixture_deals');
      assert.match(trg.definition, /BEFORE UPDATE/i);
      assert.equal(migrationBase(trg.created_by), M3);
      const state = find(
        api,
        (r) => r.name === 'fixture_deals_state_check',
        'recreated state check',
      );
      assert.match(
        state.definition,
        /closed/,
        'the recreated definition is reported, not the dropped one',
      );
      assert.equal(
        migrationBase(state.created_by),
        M3,
        'a dropped-and-recreated constraint takes the latest migration',
      );

      // Network database is inventoried separately and attributed to its SQL file.
      assert.ok(
        !api.some((r) => r.table.startsWith('fixture_network_')),
        'network tables never appear under marketplace',
      );
      assert.ok(
        !net.some((r) => r.table.startsWith('fixture_deals') || r.table === 'fixture_orgs'),
        'marketplace tables never appear under network',
      );
      const netFks = net.filter(
        (r) => r.table === 'fixture_network_intros' && KIND.foreign_key.test(r.kind),
      );
      assert.equal(netFks.length, 2, 'both Network FKs (sender, recipient) listed');
      assert.ok(netFks.every((r) => r.ref_table === 'fixture_network_profiles'));
      assert.ok(
        net.some(
          (r) =>
            r.table === 'fixture_network_profiles' &&
            KIND.unique.test(r.kind) &&
            /kind/.test(r.columns) &&
            /external_id/.test(r.columns),
        ),
        'Network unique (kind, external_id) listed',
      );
      assert.ok(
        net.some(
          (r) =>
            r.table === 'fixture_network_intros' &&
            KIND.check.test(r.kind) &&
            /<>/.test(r.definition),
        ),
        'Network CHECK (sender <> recipient) listed',
      );
      find(net, (r) => r.name === 'fixture_network_pending_pair', 'Network partial unique index');
      assert.ok(
        net.every((r) => migrationBase(r.created_by) === NET),
        'every Network row is attributed to its SQL file',
      );
      assert.ok(
        records.every((r) => r.created_by !== ''),
        'no row lacks a creating migration',
      );
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);

test(
  'AC1: re-running on the same migrations gives a byte-identical CSV (deterministic order, no hand edit)',
  { timeout: 300000 },
  () => {
    assertScriptExists(assert);
    const admin = adminUrl(assert);
    const dir = mkdtempSync(path.join(tmpdir(), 'ain622-'));
    try {
      const first = inventoryOnce(admin, dir, 'first');
      const second = inventoryOnce(admin, dir, 'second');
      assert.ok(first.text.length > INVENTORY_HEADER.length, 'inventory is not empty');
      assert.equal(second.text, first.text, 'second run is byte-identical');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);

test(
  'AC1: the real EnsuredNetwork migration (001_network.sql) is inventoried with its FKs, uniques, checks and unique indexes',
  { timeout: 300000 },
  () => {
    assertScriptExists(assert);
    const admin = adminUrl(assert);
    const networkDir =
      process.env.AIN622_NETWORK_MIGRATIONS ?? path.join(ROOT, 'EnsuredNetwork/backend/migrations');
    assert.ok(
      existsSync(path.join(networkDir, '001_network.sql')),
      `EnsuredNetwork migrations not found at ${networkDir} (check out the submodule or set AIN622_NETWORK_MIGRATIONS)`,
    );
    const api = freshDatabase(admin, 'ain622_api');
    const network = freshDatabase(admin, 'ain622_net');
    const dir = mkdtempSync(path.join(tmpdir(), 'ain622-'));
    const out = path.join(dir, 'real-network.csv');
    try {
      const result = runScript([
        '--api-database-url',
        api.url,
        '--network-database-url',
        network.url,
        '--api-migrations',
        API_FIXTURE,
        '--network-migrations',
        networkDir,
        '--out',
        out,
      ]);
      assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
      const net = readCsv(out).records.filter((r) => r.database === 'network');
      const fkTargets = net
        .filter((r) => KIND.foreign_key.test(r.kind))
        .map((r) => `${r.table}->${r.ref_table}`)
        .sort();
      for (const expected of [
        'network_introductions->network_profiles',
        'network_posts->network_posts',
        'network_posts->network_profiles',
        'network_reports->network_posts',
      ]) {
        assert.ok(
          fkTargets.includes(expected),
          `FK ${expected} listed (got ${fkTargets.join(', ')})`,
        );
      }
      assert.ok(
        net.some((r) => r.table === 'network_profiles' && KIND.unique.test(r.kind)),
        'network_profiles UNIQUE(kind,external_id)',
      );
      assert.ok(
        net.some(
          (r) =>
            r.table === 'network_introductions' &&
            KIND.check.test(r.kind) &&
            /state/.test(r.definition),
        ),
        'network_introductions state CHECK listed',
      );
      assert.ok(
        net.some((r) => r.name === 'network_pending_pair'),
        'partial unique index network_pending_pair listed',
      );
      assert.ok(
        net.some((r) => r.name === 'network_posts_publication'),
        'unique index network_posts_publication listed',
      );
      assert.ok(
        net.every((r) => migrationBase(r.created_by) === '001_network'),
        'attributed to 001_network.sql',
      );
    } finally {
      api.drop();
      network.drop();
      rmSync(dir, { recursive: true, force: true });
    }
  },
);
