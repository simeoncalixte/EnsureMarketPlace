// AIN-622 AC2–AC9, AC11: validates the REAL committed matrix in EnsureMarketPlace-docs
// (data-models/integrity/integrity-matrix.csv + constraints-inventory.csv + README.md).
// Location: AIN622_INTEGRITY_DIR, default <workspace>/../EnsureMarketPlace-docs/data-models/integrity.
// (Architect 13340: the docs repo has data-models/ at its root; there is no docs/data-models/.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  INVENTORY_HEADER,
  ROOT,
  adminUrl,
  assertScriptExists,
  freshDatabase,
  readCsv,
  runScript,
  FIXTURES,
} from './helpers.mjs';

const DIR =
  process.env.AIN622_INTEGRITY_DIR ??
  path.resolve(ROOT, '..', 'EnsureMarketPlace-docs', 'data-models', 'integrity');
const MATRIX = path.join(DIR, 'integrity-matrix.csv');
const INVENTORY = path.join(DIR, 'constraints-inventory.csv');
const README = path.join(DIR, 'README.md');

const COLUMNS = [
  'database',
  'row_group',
  'table',
  'rule_kind',
  'columns',
  'tenant_column',
  'same_tenant_required',
  'cross_db',
  'cross_db_guarantee',
  'polymorphic',
  'replacement_guarantee',
  'allowed_states',
  'allowed_transitions',
  'enforcement',
  'enforcement_today',
  'service_check_reason',
  'money_ref',
  'gap_rank',
  'ticket',
  'write_paths',
];
const ENUMS = {
  database: ['marketplace', 'network'],
  row_group: [
    'identity',
    'investor_eligibility',
    'investment_ownership',
    'financial_contribution_commitment',
    'financial_contribution_funded',
    'risk_assumption',
    'capacity_allocation',
    'submissions',
    'pricing',
    'contracts',
    'ledger',
    'other',
  ],
  rule_kind: ['tenant', 'reference', 'uniqueness', 'idempotency', 'state', 'money'],
  same_tenant_required: ['yes', 'no', 'n/a'],
  cross_db: ['yes', 'no'],
  cross_db_guarantee: ['verified_id_at_write', 'outbox_reconciliation', 'gap', 'n/a'],
  polymorphic: ['yes', 'no'],
  enforcement: ['DB constraint', 'DB trigger', 'service check', 'gap'],
};
const GAP_RANKS = ['financial', 'tenant-leak', 'data-quality'];
const TICKET = /^(AIN-\d+|later-slice)$/;
const UNVERIFIED_MONEY = /^unverified [–-] pending AIN-446$/;
const RELATIONSHIP_GROUPS = [
  'identity',
  'investor_eligibility',
  'investment_ownership',
  'financial_contribution_commitment',
  'financial_contribution_funded',
  'risk_assumption',
  'capacity_allocation',
];
const FINANCIAL_GROUPS = [
  'investment_ownership',
  'financial_contribution_commitment',
  'financial_contribution_funded',
  'risk_assumption',
  'capacity_allocation',
  'ledger',
  'contracts',
  'pricing',
];

function matrix() {
  assert.ok(
    existsSync(MATRIX),
    `AC8: ${MATRIX} is not committed yet (set AIN622_INTEGRITY_DIR to the checked-out docs folder)`,
  );
  const parsed = readCsv(MATRIX);
  assert.ok(parsed.records.length > 0, 'matrix has rows');
  return parsed;
}
const where = (r, i) =>
  `matrix row ${i + 2} (${r.database}.${r.table} ${r.rule_kind} ${r.columns})`;

test('AC8: matrix CSV, inventory CSV and README are committed together in data-models/integrity/', () => {
  for (const file of [MATRIX, INVENTORY, README]) assert.ok(existsSync(file), `${file} missing`);
  assert.equal(
    readFileSync(INVENTORY, 'utf8').split(/\r?\n/)[0],
    INVENTORY_HEADER,
    'committed inventory uses the script header',
  );
});

test('AC2: every column of the agreed contract is present and every enum value is allowed', () => {
  const { header, records } = matrix();
  for (const column of COLUMNS)
    assert.ok(header.includes(column), `column ${column} missing from matrix header`);
  records.forEach((r, i) => {
    for (const [column, allowed] of Object.entries(ENUMS)) {
      assert.ok(
        allowed.includes(r[column]),
        `${where(r, i)}: ${column}="${r[column]}" not in ${allowed.join(' | ')}`,
      );
    }
    assert.ok(r.table.trim(), `${where(r, i)}: table is empty`);
    if (r.gap_rank)
      assert.ok(GAP_RANKS.includes(r.gap_rank), `${where(r, i)}: gap_rank="${r.gap_rank}"`);
    if (r.ticket) assert.match(r.ticket, TICKET, `${where(r, i)}: ticket`);
    if (r.write_paths) {
      for (const p of r.write_paths.split(/\s*[;|]\s*/).filter(Boolean)) {
        assert.match(
          p,
          /^(GET|POST|PUT|PATCH|DELETE) \/\S*$/,
          `${where(r, i)}: write path "${p}" is not "METHOD /path"`,
        );
      }
    }
  });
});

test('AC2: each rule row records what its kind needs (tenant column, same-tenant, idempotency key, states)', () => {
  const { records } = matrix();
  records.forEach((r, i) => {
    if (r.rule_kind === 'tenant')
      assert.ok(r.tenant_column, `${where(r, i)}: tenant rule without tenant_column`);
    if (r.rule_kind === 'reference') {
      assert.ok(r.columns, `${where(r, i)}: reference without columns`);
      assert.notEqual(
        r.same_tenant_required,
        '',
        `${where(r, i)}: reference without same_tenant_required`,
      );
    }
    if (r.rule_kind === 'idempotency')
      assert.ok(r.columns, `${where(r, i)}: idempotency rule names no key column`);
    if (r.rule_kind === 'state')
      assert.ok(r.allowed_states, `${where(r, i)}: state rule without allowed_states`);
    if (r.allowed_transitions)
      assert.ok(r.allowed_states, `${where(r, i)}: transitions without states`);
    if (r.enforcement === 'service check') {
      assert.ok(
        r.service_check_reason.trim(),
        `${where(r, i)}: service check without the reason a DB rule is impossible`,
      );
    }
  });
  const uniq = records.filter((r) => r.rule_kind === 'uniqueness');
  assert.ok(
    uniq.some((r) => /version/i.test(r.columns)),
    'AC2: a version-number-per-parent uniqueness row exists',
  );
  assert.ok(
    uniq.some((r) => /external/i.test(r.columns)),
    'AC2: an external-ID uniqueness row exists',
  );
  assert.ok(
    records.some((r) => r.rule_kind === 'idempotency'),
    'AC2: idempotency keys are classified',
  );
  for (const db of ENUMS.database)
    assert.ok(
      records.some((r) => r.database === db),
      `AC2: ${db} database is covered`,
    );
});

test('AC3: cross-database references state their guarantee and never claim a DB constraint/trigger', () => {
  const { records } = matrix();
  const cross = records.filter((r) => r.cross_db === 'yes');
  assert.ok(
    cross.length > 0,
    'AC3: at least one cross-database reference (Network <-> marketplace) is classified',
  );
  records.forEach((r, i) => {
    if (r.cross_db === 'yes') {
      assert.ok(
        ['verified_id_at_write', 'outbox_reconciliation', 'gap'].includes(r.cross_db_guarantee),
        `${where(r, i)}: cross_db_guarantee="${r.cross_db_guarantee}"`,
      );
      assert.ok(
        !['DB constraint', 'DB trigger'].includes(r.enforcement),
        `${where(r, i)}: a cross-database reference cannot be enforced by "${r.enforcement}"`,
      );
      if (r.cross_db_guarantee === 'gap')
        assert.match(r.ticket, TICKET, `${where(r, i)}: cross-db gap needs a ticket`);
      if (r.database === 'network' && FINANCIAL_GROUPS.includes(r.row_group)) {
        assert.ok(
          ['verified_id_at_write', 'gap'].includes(r.cross_db_guarantee),
          `${where(r, i)}: Network-to-financial links are verified IDs or gaps, never implicit`,
        );
      }
    } else {
      assert.equal(
        r.cross_db_guarantee,
        'n/a',
        `${where(r, i)}: cross_db=no must use cross_db_guarantee=n/a`,
      );
    }
  });
});

test('AC4: polymorphic references (incl. Fee chargedToEntityType/Id) give a replacement guarantee or are gaps', () => {
  const { records } = matrix();
  const poly = records.filter((r) => r.polymorphic === 'yes');
  assert.ok(
    poly.some((r) => /fee/i.test(r.table) && /chargedToEntity/i.test(r.columns)),
    'AC4: Fee chargedToEntityType/Id is classified as polymorphic',
  );
  poly.forEach((r) => {
    assert.ok(
      r.replacement_guarantee.trim() || r.enforcement === 'gap',
      `polymorphic ${r.table}.${r.columns}: needs replacement_guarantee or enforcement=gap`,
    );
    assert.notEqual(
      r.enforcement,
      'DB constraint',
      `polymorphic ${r.table}.${r.columns} cannot be a plain FK`,
    );
  });
});

test('AC5/AC9: money rows reference an AIN-446 row or say "unverified – pending AIN-446", and unverified ones are listed gaps', () => {
  const { records } = matrix();
  const money = records.filter((r) => r.rule_kind === 'money');
  assert.ok(money.length > 0, 'AC5: money/rate columns are listed');
  money.forEach((r) => {
    assert.ok(
      /^AIN-446\b\S*[:#/ -]?\S+/.test(r.money_ref) || UNVERIFIED_MONEY.test(r.money_ref),
      `money ${r.database}.${r.table}.${r.columns}: money_ref="${r.money_ref}"`,
    );
    if (UNVERIFIED_MONEY.test(r.money_ref)) {
      assert.ok(
        GAP_RANKS.includes(r.gap_rank) && TICKET.test(r.ticket),
        `AC9: unverified money ${r.table}.${r.columns} must appear in the ranked gap list with a ticket`,
      );
    }
  });
});

test('AC6: identity, eligibility, ownership, commitment, funded, risk and capacity are separate row groups', () => {
  const { records } = matrix();
  for (const group of RELATIONSHIP_GROUPS) {
    assert.ok(
      records.some((r) => r.row_group === group),
      `AC6: no rows in row group ${group}`,
    );
  }
  const key = (r) => `${r.database}|${r.table}|${r.rule_kind}|${r.columns}`;
  const commitment = new Set(
    records.filter((r) => r.row_group === 'financial_contribution_commitment').map(key),
  );
  const shared = records.filter(
    (r) => r.row_group === 'financial_contribution_funded' && commitment.has(key(r)),
  );
  assert.deepEqual(
    shared.map(key),
    [],
    'AC6: a commitment rule row never doubles as a funded-capital rule',
  );
  const network = records.filter((r) => r.database === 'network' && r.rule_kind === 'tenant');
  network.forEach((r) =>
    assert.ok(
      !(/organi[sz]ation/i.test(r.tenant_column) && r.same_tenant_required === 'yes'),
      `Network ${r.table}: membership must not require an organisation (tenant_column=${r.tenant_column})`,
    ),
  );
});

test('AC7: every gap is ranked financial / tenant-leak / data-quality and mapped to a ticket', () => {
  const { records } = matrix();
  const gaps = records.filter((r) => r.enforcement === 'gap');
  assert.ok(gaps.length > 0, 'AC7: gaps are listed');
  gaps.forEach((r) => {
    assert.ok(
      GAP_RANKS.includes(r.gap_rank),
      `gap ${r.database}.${r.table}.${r.columns}: gap_rank="${r.gap_rank}"`,
    );
    assert.match(
      r.ticket,
      TICKET,
      `gap ${r.database}.${r.table}.${r.columns}: ticket="${r.ticket}"`,
    );
  });
  assert.ok(
    gaps
      .filter(
        (r) => r.database === 'marketplace' && ['submissions', 'pricing'].includes(r.row_group),
      )
      .every((r) => r.ticket !== ''),
    'marketplace submission/pricing gaps are mapped',
  );
});

test('AC1/AC2: every "enforcement_today" name exists in the committed inventory for the same database', () => {
  const { records } = matrix();
  const inventory = readCsv(INVENTORY).records;
  const names = new Set(inventory.map((r) => `${r.database}|${r.name}`));
  records
    .filter((r) => r.enforcement_today)
    .forEach((r, i) => {
      for (const name of r.enforcement_today.split(/\s*[;|]\s*/).filter(Boolean)) {
        assert.ok(
          names.has(`${r.database}|${name}`),
          `${where(r, i)}: enforcement_today "${name}" is not in the inventory`,
        );
      }
    });
});

test('AC7/AC8/AC11: README explains re-running, the column dictionary, ranked gaps and the service boundaries', () => {
  assert.ok(existsSync(README), `${README} missing`);
  const text = readFileSync(README, 'utf8');
  assert.match(text, /inventory-db-constraints\.mjs/, 'how to re-run the script');
  assert.match(text, /--check/, 'how to run the unclassified check');
  for (const column of COLUMNS)
    assert.ok(text.includes(column), `column dictionary entry for ${column}`);
  for (const rank of GAP_RANKS) assert.ok(text.includes(rank), `ranked gap list mentions ${rank}`);
  for (const boundary of [
    'EnsuredAuth',
    'EnsuredKYC',
    'EnsuredSubmissionFeedback',
    'EnsuredServices',
  ]) {
    assert.ok(text.includes(boundary), `AC11: service-boundary list names ${boundary}`);
  }
  assert.match(text, /AIN-446/, 'AC5: money columns point at AIN-446');
});

test(
  'AC10: the committed matrix classifies every table and constraint of the real Network migration',
  { timeout: 300000 },
  () => {
    assertScriptExists(assert);
    matrix();
    const admin = adminUrl(assert);
    const networkDir =
      process.env.AIN622_NETWORK_MIGRATIONS ?? path.join(ROOT, 'EnsuredNetwork/backend/migrations');
    assert.ok(existsSync(networkDir), `EnsuredNetwork migrations not found at ${networkDir}`);
    const api = freshDatabase(admin, 'ain622_api');
    const network = freshDatabase(admin, 'ain622_net');
    const dir = mkdtempSync(path.join(tmpdir(), 'ain622-'));
    try {
      const full = path.join(dir, 'inventory.csv');
      const run = runScript([
        '--api-database-url',
        api.url,
        '--network-database-url',
        network.url,
        '--api-migrations',
        path.join(FIXTURES, 'api-migrations'),
        '--network-migrations',
        networkDir,
        '--out',
        full,
      ]);
      assert.equal(run.status, 0, `${run.stdout}\n${run.stderr}`);
      // Keep only the real Network rows (the marketplace side here is the fixture, not EnsuredAPI).
      const lines = readFileSync(full, 'utf8').split(/\r?\n/);
      const networkOnly = path.join(dir, 'network-inventory.csv');
      writeFileSync(
        networkOnly,
        [lines[0], ...lines.slice(1).filter((l) => l.startsWith('network,'))].join('\n') + '\n',
      );
      const check = runScript(['--check', MATRIX, '--inventory', networkOnly, '--strict']);
      assert.equal(
        check.status,
        0,
        `real Network constraints left unclassified:\n${check.stdout}\n${check.stderr}`,
      );
    } finally {
      api.drop();
      network.drop();
      rmSync(dir, { recursive: true, force: true });
    }
  },
);

test(
  'AC10: the committed matrix classifies every table and constraint of the real EnsuredAPI migrations',
  {
    timeout: 600000,
    skip: existsSync(path.join(ROOT, 'EnsuredAPI/node_modules'))
      ? false
      : 'needs the EnsuredAPI submodule checked out with node_modules (npm --prefix EnsuredAPI ci)',
  },
  () => {
    assertScriptExists(assert);
    matrix();
    const admin = adminUrl(assert);
    const api = freshDatabase(admin, 'ain622_api');
    const network = freshDatabase(admin, 'ain622_net');
    const dir = mkdtempSync(path.join(tmpdir(), 'ain622-'));
    try {
      const full = path.join(dir, 'inventory.csv');
      const run = runScript([
        '--api-database-url',
        api.url,
        '--network-database-url',
        network.url,
        '--out',
        full,
      ]);
      assert.equal(run.status, 0, `${run.stdout}\n${run.stderr}`);
      const check = runScript(['--check', MATRIX, '--inventory', full, '--strict']);
      assert.equal(
        check.status,
        0,
        `real constraints left unclassified:\n${check.stdout}\n${check.stderr}`,
      );
      assert.equal(
        readFileSync(full, 'utf8'),
        readFileSync(INVENTORY, 'utf8'),
        'the committed constraints-inventory.csv is the script output for this main (no hand edit)',
      );
    } finally {
      api.drop();
      network.drop();
      rmSync(dir, { recursive: true, force: true });
    }
  },
);
