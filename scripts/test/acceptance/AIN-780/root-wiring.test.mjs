/**
 * AIN-780 AC6 (workspace wiring): the EnsureMarketPlace root runs the EnsuredNetwork schema-drift
 * check against a disposable database through the same runner as `api:drift` (AIN-623:
 * `scripts/test-api.mjs --run "<cmd>"`, which passes the exit code through), never port 5432.
 * Architect 13333 names the root script `network:drift`.
 *
 * The `--run` pass-through itself is covered by scripts/test/acceptance/AIN-623/root-wiring.test.mjs.
 *
 * Owner: Test Agent. Build agents must not edit, skip or delete this file. Dispute on Jira AIN-780.
 * Run: node --test scripts/test/acceptance/AIN-780/
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const scripts = () =>
  JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).scripts ?? {};

test('root package.json network:drift runs EnsuredNetwork schema:drift through scripts/test-api.mjs --run', () => {
  const script = scripts()['network:drift'];

  assert.ok(script, 'root package.json has a "network:drift" script');
  assert.match(script, /scripts\/test-api\.mjs/);
  assert.match(script, /--run/);
  assert.match(script, /EnsuredNetwork/);
  assert.match(script, /schema:drift/);
  assert.doesNotMatch(script, /5432/, 'never a fixed port 5432');
  assert.doesNotMatch(script, /NETWORK_DATABASE_URL/, 'never the developer database');
});

test('network:drift and api:drift use the same disposable-database runner', () => {
  const { 'network:drift': network, 'api:drift': api } = scripts();

  assert.ok(network, 'network:drift exists');
  assert.ok(api, 'api:drift exists (AIN-623)');

  const runner = (s) => s.slice(0, s.indexOf('--run'));

  assert.equal(runner(network), runner(api));
});

test('the root README documents npm run network:drift', () => {
  assert.match(readFileSync(path.join(root, 'README.md'), 'utf8'), /npm run network:drift/);
});
