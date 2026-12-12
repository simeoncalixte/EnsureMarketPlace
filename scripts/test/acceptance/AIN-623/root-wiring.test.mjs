/**
 * AIN-623 AC6 (workspace wiring): the EnsureMarketPlace root has one documented command per
 * service that runs its schema-drift check against a disposable database, reusing
 * scripts/test-api.mjs (Architect 13333: `--run "<cmd>"` and `npm run api:drift`), never port 5432.
 *
 * Docker is replaced by a stub on PATH that records calls and reports a random port, so the test
 * checks the wiring without starting containers.
 *
 * Owner: Test Agent. Build agents must not edit, skip or delete this file. Dispute on Jira AIN-623.
 * Run: node --test scripts/test/acceptance/AIN-623/
 */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../../', import.meta.url));
const STUB_PORT = '55987';

function stubDocker() {
  const dir = mkdtempSync(path.join(tmpdir(), 'ain623-docker-'));
  const log = path.join(dir, 'calls.log');
  const stub = path.join(dir, 'docker');

  writeFileSync(log, '');
  writeFileSync(
    stub,
    `#!/bin/sh
echo "$*" >> "${log}"
case "$*" in
  *" port postgres 5432"*) echo "0.0.0.0:${STUB_PORT}" ;;
esac
exit 0
`,
  );
  chmodSync(stub, 0o755);
  return { dir, log };
}

function runTestApi(args) {
  const docker = stubDocker();
  const out = path.join(docker.dir, 'env.json');
  const result = spawnSync(
    process.execPath,
    [path.join(root, 'scripts/test-api.mjs'), ...args(out)],
    {
      cwd: root,
      env: { ...process.env, PATH: `${docker.dir}${path.delimiter}${process.env.PATH}` },
      encoding: 'utf8',
      timeout: 60_000,
    },
  );

  return { result, out, calls: readFileSync(docker.log, 'utf8') };
}

/** Writes a small script that records the DB env it was given, and returns the command to run it. */
function dumpEnv(out, exitCode = 0) {
  const script = path.join(path.dirname(out), 'dump-env.cjs');
  const keys = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD', 'NODE_ENV'];

  writeFileSync(
    script,
    `const env = {};
for (const key of ${JSON.stringify(keys)}) env[key] = process.env[key];
require('fs').writeFileSync(${JSON.stringify(out)}, JSON.stringify(env));
process.exit(${exitCode});
`,
  );
  return `node ${script}`;
}

test('scripts/test-api.mjs --run "<cmd>" runs <cmd> (not Jest) against the disposable database', () => {
  const { result, out, calls } = runTestApi((o) => ['--run', dumpEnv(o)]);

  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.doesNotMatch(`${result.stdout}${result.stderr}`, /jest/i);

  const env = JSON.parse(readFileSync(out, 'utf8'));

  assert.equal(env.DB_HOST, '127.0.0.1');
  assert.equal(env.DB_PORT, STUB_PORT, 'uses the port Docker assigned, never a fixed 5432');
  assert.match(env.DB_NAME, /_test$/);
  assert.equal(env.DB_USER, 'postgres');
  assert.ok(env.DB_PASSWORD && env.DB_PASSWORD !== 'postgres', 'random per-run password');
  assert.equal(env.NODE_ENV, 'test');
  assert.match(calls, /\bup\b/);
  assert.match(calls, /\bdown\b.*--volumes/, 'the disposable database is removed afterwards');
});

test('the --run command exit code is the runner exit code, and the database is still removed', () => {
  const { result, calls } = runTestApi((o) => ['--run', dumpEnv(o, 3)]);

  assert.equal(result.status, 3);
  assert.match(calls, /\bdown\b.*--volumes/);
});

test('root package.json api:drift runs EnsuredAPI schema:drift through scripts/test-api.mjs --run', () => {
  const script = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).scripts?.[
    'api:drift'
  ];

  assert.ok(script, 'root package.json has an "api:drift" script');
  assert.match(script, /scripts\/test-api\.mjs/);
  assert.match(script, /--run/);
  assert.match(script, /EnsuredAPI/);
  assert.match(script, /schema:drift/);
  assert.doesNotMatch(script, /5432/);
});

test('the root README documents npm run api:drift', () => {
  assert.match(readFileSync(path.join(root, 'README.md'), 'utf8'), /npm run api:drift/);
});
