# AIN-234 backend → independent Test handoff

2026-12-02. Owner explicitly retained the Test-first implementation gate in this
session. No AIN-250/251/257/267 implementation or readiness-label change is
approved by this handoff. This is a source audit and coverage map, not replacement
acceptance criteria. All original parent obligations remain in scope.

## Verified starting point

- API sprint `0ddf513`: AIN-248 derive/promote, AIN-306 reads, AIN-259 platform history.
  CI46972948903: 273 tests pass, including the unchanged independent acceptance.
- Shared sprint `5b4543f`: AIN-266 blank-value parity. CI46971200757: 507 tests pass,
  four pre-existing OCR skips. Not published; API still consumes released0.3.0.
- Recovered PM spec: [immutable Git reference](https://github.com/simeoncalixte/EnsureMarketPlace-docs/blob/5c6b2fb07f93ad1d7a449dae477f9f6c8df481e4/features/editable-submission-shapes.md).
  Later Jira PM decisions override the dated source; docs27 is still draft.

## AIN-250 acceptance map

Read the ticket description and PM10949,11357,11783 in full before writing tests.
The Test Agent may write tests early under PM10949; this does not bypass readiness
or the published compiler dependency for AIN-267.

| Obligation | Existing implementation to reuse | Missing integration / acceptance evidence |
| --- | --- | --- |
| DB-sourced template, tenant selection, platform fallback, stale create pin | submissionShape.ts, submissionCreation.ts, submissionLines.ts | Exercise changed org templates, two tenants, missing active version, stale pin, and source-import prohibition together. |
| POST submission versions, optional shapeOps/riskClass/draft | Existing PUT values route and saveSubmissionEdit/saveSubmissionLinesEdit | No POST versions route or editSubmission orchestration found. Preserve existing PUT consumers. |
| Add a section and fill it in one save | submissionShapeDerivation.ts, shapeRebase.ts | Derivation currently saves separately. A combined edit must allocate one version/operation and commit shape, values and audit together. |
| Validation and field paths | validateManualSections, validateLine | New route error objects plus compatibility messages; nested/repeatable data and configured unlike shapes. Retain AIN-267 parity expectations. |
| Rebase revalidation (11783) | rebaseSubmissionData | Same invalid rebased input: draft saves with warnings; live edit422 with no effective version or durable partial change. |
| Detached values per saved version | submission_line_versions.detached and lineView | Summary labels/counts and source-version records, exact scalar/subtree/money values, zero-count result, no pricing/signing contamination. |
| Restore detached value (11783) | Stored detached records and canonical row-id paths | Live-key restore writes a new version/audit; removed/tombstoned target422 detached_key_not_in_shape and no writes; old record unchanged. Test pins the request contract. |
| Notices after Draft (11357) | Existing notifications table; withEditableSubmission transaction | One in-app notice per assigned underwriter with version/count; none in Draft, no opt-out/email, notice failure rolls back the API commit and prevents feedback becoming effective. Recipient semantics need a pin (below). |
| AIN-344 retries/concurrency | submissionEditOperations.ts and withEditableSubmission | Stale expectedVersion; lost response; remote-pending/API-rollback; same-operation retry; changed-payload retry refusal; confirm/reconcile/abandon boundaries. |
| Lifecycle and access | submissionEditability.ts, submissionQueries.ts | Current AIN-282 rules, exact supersede confirmation, immutable prior quote/history; cross-org, view-only, archived/read-only refusals produce no writes. |
| Attachments | Existing files and detachedFileIds | Add/remove is versioned; historical attachment remains retrievable and no file is deleted. |
| Audit/history | lifecycle events, shape events, feedback details | Actor/time/changed paths, operations and old/new pins under the same atomic write; immutable prior versions. |
| Seed-only constants (also AIN-259) | submissionShapeSeed.ts and frozen pin migration | manualSubmissionFields.ts still imports defaultFormStructure for the seed helper; COVERAGE_FIELDS is still in the bidirectional converter. Isolate seed-only defaults without editing applied migrations or changing generic parity. |

Use real PostgreSQL migrations and the feedback service for the required integrated
write-protocol cases. Existing AIN-248 harness mocks the feedback protocol: it is
useful for service isolation but does not replace AIN-250's real-service evidence.
Do not modify the existing Test-owned suites to fit implementation.

## Recipient contract that needs an independent pin

PM11357 requires notices to the underwriter(s) on the submission. Current repository
loading exposes `workflowState.assignedToUser`; a board display also uses submitting
user data. I found no plural assigned-underwriter collection in the audited service
path. A board display fallback is not evidence of notification authority.

PM/Test should specify the authoritative recipient relation, handling of unassigned
submissions, multiple recipients, and inactive/cross-tenant assignees. Do not infer
recipients as every organization user or silently substitute the submitter. The
existing `notifications` table is reusable infrastructure, not a recipient rule.

## Remaining dependencies

- AIN-267: PM10948 still requires published AIN-266 compiler and independent Test
  readiness. Preserve exact error-message/path parity, hidden-value detachment and
  the immutable stored schema policy; no speculative package bump.
- AIN-251: after250; PM11781 pins detached values/reasons and stored statusWhenSaved;
  PM11360 requires honest historical reconstruction or422, never current-value fallback.
- AIN-257: after248/250; no auto-apply; PM11158 requires real document provenance on
  proposal and accepted audit, null when no source was used.
- AIN-273: implementation is on main; merged sprint CI exists. PM/Review still needs
  to reconcile AC4 versus AIN-490 main delivery, as recorded in comment12071.
- AIN-495: production audit and publication remain owner-controlled. No stored keys
  were rewritten. Root draft127 remains blocked on AIN-489 published-catalog parity.

Next action belongs to the existing unified Test/PM queues. Backend resumes only
when the owner-preserved readiness gates are met. No release/deployment requested
or performed by this handoff.

## New independent suites verified

Owner identified the new AIN-250 tranche 2, AIN-251 history and AIN-257 proposal
suites as potential unblockers. Fresh Jira confirms the tests exist, but not all
implementation prerequisites are satisfied. The explicit owner instruction to
keep the Test-first implementation gate remains in force.

- AIN-250 tests/AIN-250 at da0e6f1: 32 independent tests; Test reports 28 failures
  and 4 passes on main. Comment12090 explicitly says not tests-ready: AC10 notices
  still needs PM recipient semantics and independent tests. Do not begin partial
  implementation as a workaround for the ticket-level gate.
- AIN-251 tests/AIN-251 at4974c79: tests-ready; Test reports12 failures/1 pass.
  PM10950 still requires AIN-250 merged first. Compare uses ?from=&to= (12092).
- AIN-257 tests/AIN-257 ate7d6d46: tests-ready; Test reports19 failures.
  PM10951 still requires AIN-248 and AIN-250 merged first.
- AIN-267 tests/AIN-267 atbdf4cac: now tests-ready; Test reports4 failures/12 passes.
  PM10948 still requires AIN-266 published and the API dependency updated.

These are independent Test receipts, not new passing implementation verification.
Prepared isolated API feature/AIN-250-tested-edits in
/private/tmp/ain250-api-20261202 with unchanged Test branch merged onto sprint
0ddf513; no application edits. It is preparation only, not implementation readiness.
No ticket closed, package published, shared migration applied or deployment made.
Full AIN-234 outcome remains incomplete with all13 unfinished children retained.
Next: PM pins notice recipients and Test completes AC10, allowing250 first, then
251/257; owner-controlled compiler publication separately unlocks267.

## AIN-250 tests-ready implementation checkpoint (2026-12-02; incomplete)

PM12098 resolved notice recipients and required POST/PUT parity. Test12107 marked
AIN-250 tests-ready at55d8038 (41 independent tests), imported unchanged into API
feature/AIN-250-tested-edits, /private/tmp/ain250-api-20261202. AIN-250 is now In
Progress. This supersedes the earlier AC10 test gate; the owner Test-first policy
was honored. AIN-251/257 still require250 integrated;267 still requires publication.

Verified prerequisites implemented:
- Feedback PR12 head d959e8afe9e7dce7f3e14d2544e178990cea9b05, merged into canonical
  sprint/37-s02 at5bd36646b4d0901aa0cc95cb50f6e3131049dc80. CI46991755626 verify and
  merge-gate PASS. New authenticated tenant-scoped POST versions/read returns exact
  confirmed immutable snapshots; pending/abandoned/other-tenant reads404. Local
  check/build and36 tests pass,0skips. Initial fresh DB run hit the existing concurrent
  schema-creation race; initialized DB rerun passed. No migration or deployment.
  Worktree /private/tmp/ain250-feedback-20261202. JS has syntax/build+ESLint; noTScheck.
- API draft PR72 at8274a3a: specific lob/subType DB template resolution,422 for no
  configured shape; defaultFormStructure imports isolated to seed; authenticated
  pipeline baseline readsDB. Historical GET values reconstructs version0 from saved
  manual input and later mono snapshots through Feedback's confirmed read, using
  historical line pins and attachments; cross-tenant reads404. No current-data fallback.
  CI pins Feedback d959e8a; complete250 acceptance is mandatory and regression cache
  now includes the imported acceptance fixture. All independent tests unchanged.
- API npm format/check/build PASS. Real PostgreSQL+real Feedback selected77 tests:
  44pass/33fail =36passing form/route/history regressions plus8/41 acceptance passes.
  All33 failing acceptance cases remain unfinished; no merge readiness claimed.
  Logs /private/tmp/ain250-{check,build,verification,history-tests}.log and
  /private/tmp/ain250-feedback-{check,tests}.log. DisposablePG ain250-test-postgres
  port15439; no shared database touched.

New concrete protocol conflict, Jira12110: P1 requires first edit expected0→1,
while current Feedback saves baseline1+edit2; existing twoPhase.test.js and
valuesSnapshot.test.js explicitly require2 and both pending rows. Do not lie about
returned version, introduce a second counter, or edit/skip either independent
contract. Test/PM must reconcile initial-baseline allocation, including legacyPUT,
replay and abandon, before changing that protocol.

Remaining250: shared POST/PUT editSubmission orchestration, shapeOps and risk-class
re-pins, additive pin/audit migration, changed-path audit, detached/restored values,
transactional notices, retry/failure acceptance and final integrated regressions.
Historical reads for future derived/risk-class changes also need that integration.
AIN-259 COVERAGE_FIELDS seed mapping remains open. No parent child closed here.
All13 unfinished AIN-234 children remain in scope; overall objective incomplete.
Root127 still draft with known AIN-489 publication/catalog blocker. No default
merge, shared migration, package publication or deployment. Next: independent
allocation decision/tests, complete250, then251/257 in dependency order.
