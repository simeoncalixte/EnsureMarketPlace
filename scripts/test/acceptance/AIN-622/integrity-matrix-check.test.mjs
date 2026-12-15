// AIN-622 AC10: `--check <matrix>` reports every inventory table or constraint that no matrix row
// classifies as "UNCLASSIFIED", and exits 1 with --strict. Pure file inputs: no database needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { INVENTORY_HEADER, assertScriptExists, runScript } from './helpers.mjs';

const INVENTORY = [
  INVENTORY_HEADER,
  'marketplace,fixture_deals,foreign_key,fixture_deals_org_fk,organizationId,"FOREIGN KEY (""organizationId"") REFERENCES fixture_orgs(id)",fixture_orgs,id,20990101000000-create-orgs-and-deals.ts',
  'marketplace,fixture_deals,unique,fixture_deals_org_external_unique,"organizationId,externalId","UNIQUE (""organizationId"", ""externalId"")",,,20990102000000-deal-unique-and-check.ts',
  "marketplace,fixture_deals,check,fixture_deals_state_check,state,\"CHECK ((state = ANY (ARRAY['draft'::text, 'open'::text])))\",,,20990103000000-deal-trigger-and-state-change.ts",
  'marketplace,fixture_orgs,primary_key,fixture_orgs_pkey,id,PRIMARY KEY (id),,,20990101000000-create-orgs-and-deals.ts',
  'network,fixture_network_intros,foreign_key,fixture_network_intros_sender_fkey,sender,FOREIGN KEY (sender) REFERENCES fixture_network_profiles(actor),fixture_network_profiles,actor,001_fixture_network.sql',
  '',
].join('\n');

const MATRIX_HEADER =
  'database,row_group,table,rule_kind,columns,tenant_column,same_tenant_required,cross_db,cross_db_guarantee,polymorphic,replacement_guarantee,allowed_states,allowed_transitions,enforcement,enforcement_today,service_check_reason,money_ref,gap_rank,ticket,write_paths';
const row = (database, table, kind, enforcementToday) =>
  `${database},other,${table},${kind},x,organizationId,yes,no,n/a,no,,,,DB constraint,${enforcementToday},,,,,`;
const FULL = [
  MATRIX_HEADER,
  row('marketplace', 'fixture_deals', 'reference', 'fixture_deals_org_fk'),
  row('marketplace', 'fixture_deals', 'uniqueness', 'fixture_deals_org_external_unique'),
  row('marketplace', 'fixture_deals', 'state', 'fixture_deals_state_check'),
  row('marketplace', 'fixture_orgs', 'uniqueness', 'fixture_orgs_pkey'),
  row('network', 'fixture_network_intros', 'reference', 'fixture_network_intros_sender_fkey'),
];

function withFiles(matrixLines, fn) {
  const dir = mkdtempSync(path.join(tmpdir(), 'ain622-check-'));
  try {
    const inventory = path.join(dir, 'constraints-inventory.csv');
    const matrix = path.join(dir, 'integrity-matrix.csv');
    writeFileSync(inventory, INVENTORY);
    writeFileSync(matrix, `${matrixLines.join('\n')}\n`);
    return fn({ inventory, matrix });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const unclassified = (stdout) =>
  stdout.split(/\r?\n/).filter((line) => line.startsWith('UNCLASSIFIED'));

test('AC10: a matrix that omits one constraint reports exactly that constraint as UNCLASSIFIED; --strict exits 1', () => {
  assertScriptExists(assert);
  const missing = FULL.filter((line) => !line.includes('fixture_deals_state_check'));
  withFiles(missing, ({ inventory, matrix }) => {
    const strict = runScript(['--check', matrix, '--inventory', inventory, '--strict']);
    assert.equal(
      strict.status,
      1,
      `--strict exits 1 when anything is unclassified\n${strict.stdout}\n${strict.stderr}`,
    );
    const lines = unclassified(strict.stdout);
    assert.equal(lines.length, 1, `exactly one UNCLASSIFIED line, got:\n${strict.stdout}`);
    assert.match(lines[0], /fixture_deals_state_check/);
    assert.match(lines[0], /marketplace/);

    const lenient = runScript(['--check', matrix, '--inventory', inventory]);
    assert.equal(lenient.status, 0, 'without --strict the check only reports');
    assert.equal(unclassified(lenient.stdout).length, 1);
  });
});

test('AC10: a table with no matrix row at all is reported as UNCLASSIFIED', () => {
  assertScriptExists(assert);
  const missing = FULL.filter((line) => !line.includes('fixture_network_intros'));
  withFiles(missing, ({ inventory, matrix }) => {
    const result = runScript(['--check', matrix, '--inventory', inventory, '--strict']);
    assert.equal(result.status, 1);
    const lines = unclassified(result.stdout);
    assert.ok(
      lines.length >= 1 && lines.every((l) => /fixture_network_intros/.test(l)),
      `only the unclassified Network table/constraint is reported:\n${result.stdout}`,
    );
  });
});

test('AC10: same constraint name in the other database does not classify it (database-scoped match)', () => {
  assertScriptExists(assert);
  const wrongDb = FULL.map((line) =>
    line.replace(
      'network,other,fixture_network_intros',
      'marketplace,other,fixture_network_intros',
    ),
  );
  withFiles(wrongDb, ({ inventory, matrix }) => {
    const result = runScript(['--check', matrix, '--inventory', inventory, '--strict']);
    assert.equal(result.status, 1, `${result.stdout}`);
    assert.ok(
      unclassified(result.stdout).some((l) =>
        /fixture_network_intros_sender_fkey|fixture_network_intros/.test(l),
      ),
    );
  });
});

test('AC10: a complete matrix reports nothing and --strict exits 0', () => {
  assertScriptExists(assert);
  withFiles(FULL, ({ inventory, matrix }) => {
    const result = runScript(['--check', matrix, '--inventory', inventory, '--strict']);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
    assert.equal(unclassified(result.stdout).length, 0);
  });
});
