# Task handoff

## Backend run 3f9c7d21: root API pin moved to 2735f00; AIN-474 built (2026-12-04)

**Root pin**
- The root EnsuredAPI gitlink moved fead576 -> 2735f00b9ead1fea905e2d36acbbae378ac6bce6, the current API sprint/37-s02 head.
- 2735f00 is Review's merge of API PR82 (AIN-267 pin to @simeoncalixte/ensured-pipeline-shared 0.4.0, head 619b09a). Evidence: 16/16 and 182/182; CI 47170837086 green.

**AIN-474 (sprint 38 / AIN S03), EnsuredAPI half**
- API PR83: feature/AIN-474-pricing-lines -> sprint/37-s02, head 5c123a6. Tests are tests/AIN-474 @ 211bc88, unchanged.
- PR83 is not part of this pin.
- There is no API sprint/38 branch yet, so PR83 targets sprint/37-s02. Review/PM should retarget it once a sprint 38 branch exists.
- Local evidence (PG16, Feedback f8501815):
  - format and check: 0.
  - AIN-474: 64/64.
  - AIN-429, 453, 467 and 474 together: 136/136.
  - /test/submissions/: 182/182.
- The producer half (EnsuredServices/PipelineShared) is still owner-gated (AIN-434 gap).

**Not verified:** root CI and parity for this pin (AIN-489 catalog blocker known). No deployment or delivery is claimed.

## Backend run 65192e1a: root API pin moved to fead576 (2026-12-03)

The backend role took this branch (feature/AIN-234-test-ready-delivery, root PR127) over from the idle agent continuation. Its last commit was 83c8914 at 05:48 UTC. This follows the run 7b1e5c2a precedent for API PR78.

**What changed**
- The root EnsuredAPI gitlink moved 81c3660 -> fead576cc4e048d604178a89be88e664e5693fd9, the current API sprint/37-s02 head.
- fead576 is Review's merge of API PR78 (AIN-267, head 7edd8e5).
- The owner waived AIN-503 (saved forms with a 0.3.0-shaped catalog snapshot) during development. Pre-0.4.0 saved forms that carry a catalog snapshot must be regenerated in dev data before a deal is created from them.

**Evidence for AIN-267 at 7edd8e5 (Review, inbox 2555e770 / d7eca9c6)**
- Static checks and build: PASS.
- Acceptance: 276 PASS, plus the TZ case 49/49.
- /test/submissions/: 182/182.
- CI: green.

**Root CI**
- Root release-parity was already failing on "Application catalog differs from published XDS registry". That is the known AIN-489 blocker (unpublished XDS/Constants), not this pin.
- This run did not verify root parity locally.
- No deployment, release or default-branch delivery is claimed.

## Backend continuation after approved publication (2026-12-03)

The approved Shared0.4.0-rc.0 publication is complete (Jira12161, exact artifact below).
AIN-267 draft API PR78 nowa9840a67101a49bc523791c2ca6e70ea68cb98a2. This supersedes
older notes saying the hand-written validator remains: it is replaced by stored-schema
validation plus documented transport normalization. Fixed immutable pin preservation through
values-only edits, nested/table row identity, draft projection and duplicate hidden-value audit.
Backend-owned regressions include the unchanged versionHistory.journey.ts against real
PostgreSQL/Feedback. Final format/check/build PASS; final combined DB-enabled run406 PASS/12 FAIL,
zero skips,39 suites. Independent acceptance untouched. Jira12165 records final evidence.
Logs /private/tmp/ain267-integrated-{format,check,build,tests}.log; worktree unchanged path below.

PR78 remains draft: Test fixture reconciliation12163 remains necessary. Two267 failures:
maxLength12 setup creates a13-character value; hidden fixture expects1 while submitting4
populated hidden values. Same generic hidden inputs affect9 AIN-250 detached/restore/notice
counts and1 AIN-251 count. No values discarded, assertions weakened or historical schema
rewritten. CI retains mandatory acceptance. Latest Test head stillbdf4cac.

AIN-252 backend dependency12133 addressed by API PR79, head
abaf96f073cc4582c2096ddd91bf0c78f87514bc, feature/AIN-252-full-shape-response,
worktree /private/tmp/ain252-api-20261203. Additive full DB definition on template and
submission shape responses, including each line; legacy sections preserved. Test-first3/3
failed for missing definition; final252/252 PASS,29 suites,zero skips; format/check/build PASS.
Tests verify exact per-org definition, tenant isolation, effective nested shape after edit.
Independent acceptance unchanged. CI47043507870 submissions + merge-gate PASS; PR79 merged serially as
81c366064b9337af17529d864e5c8709d24a1b4d after fresh exact-head/labels/ancestry checks.
Jira12166/12168. Base ec5bff1 contains main05f19ff. Root API pin advanced to81c3660. No UI implementation/completion claimed.

Fresh parent reconciliation:17 Done,12 unfinished. Required scope remains251/257 sprint
integrated awaiting final delivery;259/266 consumer/default delivery;267 acceptance and
integration;273 final delivery reconciliation;495 owner production registry audit and consumer
release/default delivery;252/253/254 UI,255 end-to-end,256 component release/consumer work.
XDS StructureTree49 is now merged fb3bea8 (older conflict notes superseded), but GitHub
Packages still lists XDS0.8.0 and Constants0.1.2. UI252 Test fixture /api-path dispute remains.
Unrelated linked issues remain excluded per the existing ticket map below; no scope removed.

PR78 merged current sprint81c3660; overlapping definition additions resolved by retaining
full definition plus compiledJsonSchema in the service and backend-owned mock. Final combined
format/check/build pass and406/418 tests pass; the same12 fixture failures remain. Independent
acceptance unchanged. Earlier head4a8e9aa CI47042991276 failed the expected9 AIN-250
detachment cases and merge-gate. New draft head is pushed; no integration readiness claim.
Next: resolve independent fixture conflicts, finish267 acceptance, then remaining published
component/consumer/UI/E2E gates.
Aggregates API67/Feedback11/Shared13 and root127 remain draft under the full sprint manifest.
No default merge, production data rewrite, migration or deployment. AIN-234 is incomplete.

## Approved prerelease published; AIN-267 draft (2026-12-03)

Owner explicitly approved publication of exact archive b7e7ed78c48f5033420736802199f9f463812c8f.
Published @simeoncalixte/ensured-pipeline-shared@0.4.0-rc.0 to GitHub Packages with next;
verified remote SHA1 matches and latest remains0.3.0. Evidence /private/tmp/ain266-published-evidence.json.
SharedPR15 metadata integrated after fresh passing gates as e37432298d120fc2630e8ab96007e7ab8057c102.
Jira12161 records publication. Earlier owner-pending notes below are superseded. No production
migration, data rewrite, default merge or deployment; owner production registry audit remains.

AIN-267 now In Progress. Isolated /private/tmp/ain267-api-20261203,
feature/AIN-267-compiled-validation, draft API PR78 atc7fe32ec02a1381b8316a883caca0d55ca3f9082,
based sprint ec5bff1/main05f19ff with unchanged tests/AIN-267 bdf4cac imported first.
Actual registry dependency installed/pinned0.4.0-rc.0. Baseline4fail/40pass before code changes.
Draft implements stored schema lookup, canonical coordinate mapping, readable errors, draft
required-check projection and durable hidden-value detachment; mandatory267 CI added.
Generated shared contract updates now emit deterministic Prettier output (staged hook passed).
Final format/check/build PASS. Independent tests unchanged. Combined129tests:118pass/11fail;
AIN-26714/16, forms28, registry25 and AI19 pass. The final generator change is formatting only.

Concrete Test disputes in Jira12163: tightened edit setup creates13-char "Test dealName" with
maxLength12; hidden fixture sends4 populated hidden fields but expects1. The latter also
conflicts with old250 detachment/restore/notice fixture counts (9 further failures). No values
discarded to satisfy counts; no Test-owned assertions changed. Test branch stillbdf4cac on lastfetch.
Remaining implementation is explicit: replace legacy hand-written validator (still called by
draft), complete stored-schema/draft/nested/cache/error-path coverage and full submissions journey.
DO NOT promote/merge78 or claim267 complete. Test correction/confirmation is needed before
acceptance can finish. Logs /private/tmp/ain267-{baseline,regressions,check3,build3}.log.

Next: obtain Test fixture reconciliation (and PM if hidden-value semantics are disputed),
finish the validator replacement, run all unchanged parity/acceptance and consumer suites,
then independent Review and serial sprint integration. Full AIN-234 scope remains open:
251/257 integrated awaiting delivery;259/266 release-consumer/default delivery;273 delivery/CI
reconciliation;495 owner audit;252/253/254/255/256 UI/components/end-to-end obligations.

## Owner completion continuation (2026-12-03)

Fresh Jira confirms AIN-251 and AIN-257 remain In Progress solely for delivery after
Review passed and sprint integration: PR73 merge69759a4 (Jira12143), PR75 mergefe5672e
(Jira12150). Sprint fe5672e CI47024471118 PASS. Full-workspace chat recheck on the identical
integrated tree passes9/9 including authenticated whole-app interaction; Jira12156/log
/private/tmp/ain257-integrated-chat.log closes Review's isolated-checkout gap.

AIN-251 Review documentation nit fixed in API PR77 head9f8e1f2: merge Test branch;
only11 README lines, full acceptance directory matches Test. CI47036222049 submissions+merge-gate
PASS; PR77 merged serially asec5bff17796bbe649c59090cff77c129695bece0 after fresh exact-head gates.
No application or assertion change. Worktree /private/tmp/ain251-closure-20261203.

AIN-266 release candidate prepared in Shared draftPR15, branch feature/AIN-266-release-candidate,
heada329b41, from sprint5b4543f. Only version metadata changes to0.4.0-rc.0. Fresh check/build
PASS,507 tests PASS/4 existing skips. Archive /private/tmp/simeoncalixte-ensured-pipeline-shared-0.4.0-rc.0.tgz,
SHA1 b7e7ed78c48f5033420736802199f9f463812c8f;176 files, only dist/README/package metadata.
SharedPR15 CI47036540530 verify+merge-gate PASS. Owner approval pending for publishing
exact artifact with next tag before aggregate main
delivery. No publication, tag change or API bump. PM11967 explicitly reserves publication
to owner; production registry audit is owner-held but DOES NOT block267 bump.

Remaining In Progress scope:251/257 aggregate delivery;259 shared consumer bump/default
delivery;266 publication/default delivery;273 final delivery/CI reconciliation (current
sprint CI green);495 owner production audit and consumer release/default delivery.
AIN-267 Test-ready but publication gate10948 still applies. Original UI252/253/254,
XDS256 and end-to-end255 obligations remain; not removed from parent scope.
Aggregate API67, Feedback11, Shared13 remain draft until the complete manifest is verified.
No default merge, production data change, migration or deployment. AIN-234 incomplete.
Next: obtain pending owner release decision; publish only if
approved, then implement267 against its unchanged independent tests and verify consumers.

## AIN-257 Review 12144 resolved (2026-12-02/03)

API PR75 now at 524f1f23a46263670022e9492e093e4a3be9f72c, merging current sprint
69759a428e238cb84c42d20efe9d471463eabb20 (PR73 history and PR74 snapshot readers) into
remote feature head1ed5526. Main05f19ff is contained. Both conflicting files resolved by
retaining history + proposal routes, mandatory AIN-251 + AIN-257 CI steps/artifacts, and
Feedback f850181. Independent AIN-257 tests match their Test branch; AIN-251/250/467 tests
match sprint unchanged. PR73 has landed; earlier hold notes below are superseded.

Final local format/check/build PASS; 124/124 tests in AIN-257, AIN-251, AIN-250, AIN-467,
proposal and history suites PASS. New combinedHistory.db.test.ts covers AI provenance and
nested shape diff, plus successful edits through versions1/2/3 and exact earlier nested
values/row identity. Historical getSubmissionValues line.values selection serves AIN-257
AC1 and AIN-251 AC1 / parent AC2: legacy flat sections lose nested children. Both checks
and the regression support retaining that change. Logs /private/tmp/ain257-review-*.log.
PR body updated with this rationale. Current-head CI47022800969 submissions+merge-gate
PASS; GitHub MERGEABLE; fresh sprint69759a4 and main05f19ff unchanged. Review re-requested
in PR75 comment7366020372; Jira12147 records resolution. Left draft for Review promotion
and integration. No deployment or shared migration. Next: Review handoff; retain full AIN-234 scope.

## Backend continuation: AIN-257 implemented; AIN-259 seed isolation (2026-12-02)

AIN-251 PR73 head9b3e739 CI47003923488 submissions+merge-gate PASS. Fresh Jira PM12124
and Review12128 explicitly hold it draft until Test confirms owner-approved correction9b9c479.
Review independently verified20 history+41 edit tests. Do not merge or bypass this hold.

AIN-257 is In Progress, API draftPR75, feature/AIN-257-shape-proposals at
c8d1ade618ffbccd1c6e76959b9f2deee11a68f1, /private/tmp/ain257-api-20261202.
All19 independent tests frome7d6d46 remain byte-identical. Adds shape/palette/preview tools,
bounded schema validation, per-user proposal rate limits, immutable provenance, tenant-scoped
list/read/accept/reject routes, atomic edit+audit+proposal decisions, partial acceptance,
replay, stale preview and evidence enforcement. Chat first reads the authorized shape;
ingestion reads a tenant-scoped output artifact and maps ops to stored document evidence.
Neither auto-applies. Nested answers keep their tree and validate recursively; legacy strict
converter remains unchanged. New migration20261202030000 adds proposal storage and chat receipt;
rollback passes before use and refuses after immutable provenance exists. No shared migration.

Verification: full affected backend351/351 (31suites) passed; final focused29/29 after adding
rollback coverage; format/check/build PASS. Existing chat9/9 and Storybook interaction
ai-application-chat-live--authenticated-whole-app PASS in isolated verification workspace.
Backend-owned chat harness clones synthetic Response bodies and accepts workspace override;
assertions unchanged. Four recorded evaluations PASS; opt-in live runner exists but not run.
CI47011367667 submissions + merge-gate PASS; complete257 acceptance mandatory. Logs /private/tmp/ain257-*.log.

AIN-257 + heldAIN-251 local integration verified in /private/tmp/ain257-combined-20261202,
local-only verify/AIN-257-history merge5584b78. Route and workflow insertion conflicts resolved
by retaining both features and both mandatory suites. check/build PASS;50/50 tests including
new nested AI history comparison pass. This proves compatibility, NOT sprint integration or
permission to bypass Test. Combined regression file test/submissions/proposals/combinedHistory.db.test.ts
is on the local verification branch for carrying into257 after251 integrates. PR75 stays draft.

AIN-259 item6 now in /private/tmp/ain259-seed-20261202, feature/AIN-259-seed-component-defaults,
based sprint7650cbd + main05f19ff. Baseline new unit1fail/1pass reproduces field-id inference.
COVERAGE_FIELDS mapping moved into submissionShapeSeed; converter becomes field-id agnostic.
Original seed hash b911786d7fff0dec7260a929969946a5eef0abe196c1529cac58489f62134231 is a
regression invariant; old coverage assertion retained against the seed, plus converter isolation
and seed hash checks. No applied migration or stored row changed. Final format/check/build PASS;
118/118 affected tests PASS. API PR76 head42fb2fa CI47012717533 submissions+merge-gate PASS;
merged serially into sprint at0ebf88e2cb4549b068d044f3b7e6bd8e439c5a19 after fresh
labels, draft, exact head/base, main ancestry and CI checks. Jira12136 records local evidence. Remaining259 shared publication/default delivery and495 audit retained.

Parent scope unchanged:17Done/12unfinished (251,252,253,254,255,256,257,259,266,267,273,495).
267 awaits published266 compiler;273 requires Review/PM merged-head delivery reconciliation.
Test branch tests/AIN-251 at6db25fb now records independent confirmation of9b9c479,
13/13 tests and unchanged exclusions. Jira12138 links this evidence; Review ticket confirmation
and integration handoff remain outstanding, so PR73 stays draft. Jira12137 records75 green CI.
Next: follow Review251 integration (sprint advanced to0ebf88e; retain seed changes), then
carry combined regression into257 and reverify the final canonical combined head. API root
pin advances to0ebf88e only in isolated root PR127; neither251 nor257 is sprint-integrated. Docs500 approval remains resolved. No default merge, package release,
shared migration or deployment. Overall AIN-234 objective is incomplete.


## AIN-500 owner approval recorded (2026-12-02)

Owner explicitly approved “Keep the corrected copy”. Jira12120 records approval and
all correction evidence; AIN-500 is Done. DocsPR27 head7d4857d retains the corrected
Git copy, plain-text provenance and disclosure of the original wiki-API retrieval.
Only the live provenance hyperlink changed; source body byte-identical. Fresh main
and sprint are contained, diff clean. PR27 remains draft for repository Review because
no CI/merge-gate exists; documentation integration and AIN-234 delivery are not claimed.
No new wiki access. Parent now17Done/12unfinished:251,252,253,254,255,256,257,259,266,
267,273,495. Earlier500 owner-pending notes below are superseded.

AIN-251 API PR73 at9b3e739 remains draft; CI47003923488 is running static/build checks.
All13 AIN-251 tests pass; final affected history106pass/1pre-existing AIN-271 backfill
harness failure is recorded in12118/12119. Next: finish CI and integration verification,
then AIN-257 implementation from its unchanged test-first baseline.267 still requires
owner compiler publication. No default merge, shared migration, release or deployment.


## AIN-251 approved test correction and history implementation (2026-12-02)

AIN-250 is Done and sprint-integrated: API PR72 merge7650cbd47cd5bdaadd230f4607c4985380efd2ed;
head a813c7825dcb28498b162e3b68bc232aebbdad85, CI46999136356 PASS including merge-gate.
Final frozen-head regression323/323 passed. This supersedes the in-progress checks below.

AIN-251 is In Progress in /private/tmp/ain251-api-20261202 (feature/AIN-251-version-history).
Independent tests at4974c79 were imported first. Owner explicitly approved exactly two
Test-owned assertion corrections: include saved initial version0 in effective history,
retaining all pending/abandoned exclusion assertions. Those two changes passed13/13.
The earlier automatic approval rejection was resolved by that explicit owner approval.
No other independent assertions or README were changed.

Feedback prerequisite PR14 head f8501815fcdcf235eb43cc99c7edbb208639d730 is sprint-integrated
at821fa983017efde40a778c1d2621fe81c0a7fda2, CI47002293517 verify/merge-gate PASS.
Authenticated tenant-scoped keyset history returns metadata only, excludes pending writes,
and labels abandoned attempts. All39 real-PG tests pass,0skips; check/build pass.
No migration. API history list/read/compare implementation and extra multi-line regression
are in API draftPR73 at0b1bf5b6316cdf3d484372e6227f880c6e51c650. Final combined334/334
across29suites passed at that head, including13 acceptance and2 new multi-line/cursor tests.
Final follow-up head9b3e73928acd145c6420010f58c32a1361e07f8c checks the immutable confirmed
API operation receipt before serving historical multi-line values, with Feedback fallback
for legacy versions. Final format/check/build PASS. Affected history suites106pass/1fail:
AIN-25113/13, AIN-24836/36, AIN-27228/28 and new/history regressions pass. Sole remaining
failure is pre-existing AIN-271 rerunBackfill selecting unrelated one-time migrations;
reproduced on integrated250 baseline22pass/1fail and reported Jira12118. Test-owned
harness untouched. Logs /private/tmp/ain251-final-history2.log and ain271-sprint-baseline.log.
Intermediate regressions2 run333pass/1fail used the earlier external-read guard and is
superseded by final focused verification; do not present it as a final passing run.
API draftPR73 CI47003923488 pending; no251 integration/Done yet. Next: inspect final CI,
resolve any findings, integrate under current gates, then continue257 implementation.

Remaining parent scope:251,252,253,254,255,256,257,259,266,267,273,495,500.
AIN-234 has29children,16Done/13unfinished. AIN-500 docs link fix7d4857d retains source body
and retrieval disclosure; PM12100 requires owner permission to keep the copy in Git; async question is pending.
AIN-257 is next after251; unchanged independent tests e7d6d46 imported into
/private/tmp/ain257-api-20261202, feature/AIN-257-shape-proposals, based current sprint7650cbd.
Baseline19/19 fail on missing implementation as expected (/private/tmp/ain257-baseline.log).
No257 implementation yet. Required scope includes nested acceptance, chat/ingestion triggers,
atomic proposal acceptance/audit, rate limits and provenance beyond fixture-only behavior.267 still requires owner-published266 compiler.
No default merge, shared migration, package release or deployment. Overall objective incomplete.


## AIN-250 conflict resolved; final verification (2026-12-02)

Owner explicitly instructed Backend to resolve the test conflict and continue.
Resolution: API manual-input is the durable version-zero parent. API form edits opt
into manualBaselineVersion:0, so Feedback writes exactly one pending edit at1.
Legacy Feedback callers retain baseline1/edit2; no renumbering, second counter or
reuse of abandoned numbers. Independent41 AIN-250 tests and legacy Feedback tests
remain unchanged. Earlier Test/PM-allocation blocker is superseded/resolved.

Feedback PR13 head de51be45f113ec0315e70172c9d625d53b1971ae merged into sprint at
eaa23f3bad770e8312bcb4235ee883857f1584db. CI46998340496 verify/merge-gate PASS;
37 real-PG tests pass,0skips. No Feedback migration. API72 head a813c78 implements
shared POST/PUT mono-form editSubmission, private shape/value saves, version-backed
re-pins, immutable lifecycle audit, detached values/restoration, atomic notices,
operation retries, explicit integer validation and final locked-status revalidation.
New API migration20261202020000 is additive; rollback tested before use, refuses
after immutable edit history exists. Disposable PostgreSQL only, no shared migration.

Verification: API format/check/build pass; final focused46 tests pass (41 unchanged
acceptance plus history, replay, rollback, lifecycle-race and real API journey).
Earlier combined80 and full submissions160 passed; final stable full suite and CI
46999136356 are in progress. An intermediate full run overlapped a callback-signature
edit and is invalid evidence; frozen-head rerun is required, not waived. Complete
real-service version journey passes with37 Feedback tests. Backend-owned journey
assertions now reflect version1 and the root runner uses the full migration chain;
independent acceptance assertions were not modified. Root runner validated from an
isolated workspace pointing at the exact feature sources.

API worktree /private/tmp/ain250-api-20261202; Feedback worktree
/private/tmp/ain250-feedback-20261202 on feature/AIN-250-zero-baseline. Full logs in
/private/tmp/ain250-final-*.log, /private/tmp/ain250-journey.log and zero-*.log.
Next: confirm frozen-head full CI, ready/integrate API72, record250 acceptance;
then251 history and257 proposals sequentially. Their unchanged independent suites
are available.267 still awaits owner compiler publication. All13 unfinished parent
children retained until verified closure. Root127 stays draft with489 catalog gate.
No default merge, release, package publication or deployment performed.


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


## Independent test handoffs refreshed (2026-12-02; gates retained)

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


## Owner confirmation: keep Test-first gate (2026-12-02)

Owner explicitly chose "Keep the Test-first implementation gate" when asked about
starting draft250/267 code. Do not interpret later generic continuation as a waiver.
No backend implementation changed in this continuation. Refreshed Jira250/251/257/267
remain To Do without tests-ready; compiler publication remains outstanding.

Prepared [backend Test handoff](task-evidence/AIN-234/backend-test-handoff.md): full
250 AC-to-source coverage map, real-feedback test requirement, atomic retry/failure
cases and remaining267/251/257 dependencies. Identified a recipient-contract gap:
PM11357 says underwriter(s), but audited code exposes workflowState.assignedToUser;
submitter display fallback must not silently become notification recipients.
PM/Test needs to pin recipient semantics. Existing implementation and CI receipts
remain unchanged. All13 unfinished parent children retained; overall incomplete.


## Backend continuation (2026-12-02; verified progress, overall incomplete)

Owner requested continuation of AIN-234 backend tickets. Full13-child remaining
scope retained; backend focus259/266/267/250/251/257/273/495 plus required490.
Fresh Jira:250/251/257/267 still not tests-ready.267 explicitly awaits published
266 compiler.273/490 await main delivery.495 production audit remains owner-only.

New prerequisite integrated: Shared PR14 (AIN-266 blank select/radio/date parity),
head5a5b18c, merged into sprint at5b4543f666a530cccb58f5a2d5caa09d1348b4e6.
CI46971200757 PASS: static/build,507 tests,4 existing OCR skips,merge-gate.
Jira266 comment12073. No publication/API package bump;266 remains open.

AIN-259 consumer gap confirmed: marketplace loadShapeContext loads only the
organization's schema versions, omitting platform published paths/types. Working
on feature/AIN-259-platform-history from API sprint7f20d797 with main05f19ff,
worktree/private/tmp/ain259-api-20261202. New real-migration PostgreSQL route
regressions exercise type/data-key changes, preview/replacement, retirement,
unpublished platform and other-tenant isolation. Baseline4fail/2pass; fix6/6pass.
API PR71 at2658091: check/build PASS;67 targeted tests PASS. CI46972948903
PASS:157 submissions+6CRUD+49bound+36shape+25registry=273 tests; merge-gate PASS.
Merged into API sprint at0ddf513bf8bc1b0ac39ab90ff0b5d8cde73c938e.
COVERAGE_FIELDS seed migration remains250 scope; no silent closure of259.

Recovered Confluence13860937 v1 via authenticated REST. Exact PM source body
preserved in docs PR27 / feature/AIN-234-spec-reference at5c6b2fb,
features/editable-submission-shapes.md, with historical status/lifecycle warning
and later Jira amendments. Source text equality and links verified. Git reference
posted to250/251/257 (12075/12076/12077). Docs27 remains draft: repo has no
CI/merge-gate; no automatic merge readiness claimed. The reference is readable
from the immutable commit; independent Test/prerequisite gates remain.

Root draft127 now carries API0ddf513; the known489 published-catalog blocker
is unchanged (catalog and lock inputs identical to the failed consumer check).
No root/default merge, shared-database migration, package publication or deployment.
Next backend implementation:267 after owner compiler publication + Test gate;
250 after its independent acceptance is ready, then251/257. No additional child
closed this continuation; all13 remaining child obligations are retained.


## AIN-248 / AIN-306 test-ready continuation (2026-12-02; overall incomplete)

Owner confirmed both tickets tests-ready; AIN-306 supplements the original ALL
AIN-234 objective. Independent Test branches merged unchanged into isolated
sprint-based features. Existing workspace changes preserved.

- AIN-248: API PR69, feature/AIN-248-submission-shapes,
  /private/tmp/ain248-api-20261202. Implements private shape derive/promote,
  historical pins, detached line data, immutable audit, and two-phase retry recovery.
  All36 acceptance plus related regressions passed (85 tests). CI exposed an older
  pin-migration rollback conflict; fixed the new trigger (no old migration/test edits).
  Final static/build plus41 migration/acceptance/recovery tests pass. CI46941416616
  PASS:148 submissions+6CRUD+36shape+25registry=215 tests; merge-gate PASS.
  PR69 merged into sprint at7959efe7beabad9abafd046c5a81487423274e6f; AIN-248 Done.
  Migration20261202010000 only applied to disposable PostgreSQL. Rollback before use;
  after use preserve history. No shared migration/deployment/default delivery.
- AIN-306: API PR70 final head7323cb3, feature/AIN-306-bound-contracts,
  /private/tmp/ain306-api-20261202. GET /api/underwriting/bound-contracts and /counts,
  tenant-scoped, PM11556 inclusive expiration dates, recorded exact monetary strings,
  undated counts, stable keyset pagination.49 unchanged acceptance+3HTTP tests pass;
  npm check/build pass. Initial CI46941232526 PASS:230 tests and merge-gate.
  Integrated sprint7959efe; resolved only CI workflow conflict retaining both suites.
  Combined static/build and93 targeted tests PASS. Exact-head CI46943172765 PASS:
  151 submissions+6CRUD+49bound+36shape+25registry=267 tests, merge-gate PASS.
  PR70 merged into sprint at7f20d797cf8838b5938d6f6ff9a72938396902be; AIN-306 Done.
  No migration; AIN-296 UI remains separate.

Jira progress comments12055/12056; AIN-248 completion recorded after integration.
Fresh parent audit:15 of28 children Done,13 open; AIN-306 is separate added scope. AIN-267 explicitly awaits AIN-266 published
compiler and independent Test gate (PM10948). AIN-250 awaits248/273 and Test gate,
including PM11783 restore/revalidation and11357 detached notices; no acceptance
suite/tests-ready currently. AIN-251/257 remain downstream. AIN-273 PM11976 requires
merged-head required CI including AIN-490, not another sandbox-only journey.
Shared/XDS releases, production registry audit and final aggregate delivery remain
open. Do not mark parent delivered or promote incomplete sprint aggregates.

Root consumer pin PR127 -> API7f20d797 is BLOCKED and draft. Exact-head root
CI46944462395 verified32 installed packages against27 registry archives, then failed
component-policy:check: API sprint includes AIN-489 metadata sync9492d36, while locked
published XDS lacks formAllowed/summary/placement metadata. Preserve the sync and
strict parity check. AIN-489 coordinated publication plus consumer lock updates
and fresh root CI are required before this pin can merge. No root merge claimed.
Next: resolve that publication gate, independent Test readiness for250 and published
compiler for267; preserve all13 unfinished child obligations. Default delivery,
shared migrations, production audit, packages and deployment remain outstanding.


## AIN-234 all-subtask completion checkpoint (2026-12-02; incomplete)

Owner objective: complete ALL AIN-234 subtasks. Fresh Jira audit found28 children;
15 are now Done and13 remain open. Scope, dependency order and exclusions:
[task-evidence/AIN-234/scope.md](task-evidence/AIN-234/scope.md).

Closed after refreshed evidence: AIN-368 (PM-approved optionB linked from merged
Feedback6), AIN-494 (independent Review, merged Shared9 CI and18/18 fresh tests),
AIN-423 (Design D1 + FormSection matches, Review12034, merged XDS54 and six
readable Jira image attachments). These closures do not imply parent delivery.

AIN-495 consumer compatibility: API PR68,23add77, based on sprint29acdd1 containing
fetched main. Expands legacy registry keys before full-path guards, retains keys,
logs unmatched declarations; no stored configuration rewrite. npm format/check/build
pass; unchanged route20 + unit5 pass on both released Shared0.3.0 and pending local
Shared47d3316. Required CI46932578167 PASS:147 submissions+6CRUD+25registry=178tests,0failures;
merge-gate PASS. PR68 merged into sprint atcfc0a12. No shared dependency version bump.
Worktree:/private/tmp/ain234-api-20261202. Evidence logs and live snapshots remain
in workspace output/ain-234-completion. Existing workspace changes preserved.

Remaining child keys:250,251,252,253,254,255,256,257,259,266,267,273,495.
Backend chain248/273/267→250→251/257; components/release feed252/253/254;255 last.
Required dependencies and PM comment amendments stay in scope. Shared/XDS/Constants
publication, production registry audit, shared migrations and deployment retain
existing authority. Aggregates stay draft until full committed acceptance passes.
Next:continue backend chain and required independent Test/Design gates; API68
is sprint-integrated, not main-delivered. Production registry audit remains outstanding. No package release, default delivery or deployment claimed.


## Open PR reconciliation (2026-12-02; in progress)

Owner requested completion of all open PRs, conflicts first. Fresh root inventory
contained 17 PRs, not 18. Thirteen pointer PRs (93,96,99,102,103,104,106,107,108,
110,112,113,114) reference submodule commits already ancestral to current main
pins. Isolated conflict resolutions produced trees identical to main; those PRs
are superseded, with ancestry evidence on each PR and branches preserved.

Historical documentation PRs 92,94,95 are consolidated into 98 without deleting
logs or review history. Historical statuses below are dated evidence, not current
requirements. Current release-parity and explicit merge-gate must pass before
integration. No application source, migrations or deployments changed.

Original AIN-486, AIN-263 and xds/design-ready scope remains incomplete: fresh
Jira shows 486 To Do; 263 AI Review with open child397 and downstream253.
Continue current acceptance/evidence reconciliation after the PR queue.

## AIN-379 root CI dependency installation (2026-11-29)

Owner confirmed checkout token repaired; main run46269637774 now fails TS2307 in
four root verification scripts importing EnsuredNetwork/node_modules/playwright.
Required AIN-379 scope: restore release-parity on main and rerun root pointer PRs.
Fresh Jira: In Progress, no children/linked dependencies. Feature implementation,
feature merges and docs-only PRs are outside this CI repair.

Fix dfd0211 adds the existing Network root package's locked `npm ci --ignore-scripts`
before its frontend install in `.github/workflows/pipeline-parity.yml`. No package
publication, compiler exclusions, secrets or submodule revisions changed.
Fresh /tmp/ain379-root-fix: all five workflow installs PASS; packages:check,
workspace:check (TypeScript/ESLint/Prettier), pipeline:test-gate (7/7), and
pipeline:verify (registry archives + component policy) PASS. Local Node24.20;
GitHub runner Node22.14 remains the authoritative CI verification.

Next: verify fix PR CI, merge only the CI repair, verify main and propagate the
workflow-only commit to open pointer PRs before rerunning them. No deployment or
database/UI change. Overall AIN-379 remains incomplete until those CI steps finish.
Evidence lives in the owner's workspace `output/ain-379/` and Jira AIN-379.

Navigation aid, not evidence. Reconcile with Jira and current code before resuming (see
[AGENTS.md](AGENTS.md)). Session history and evidence from 2026-11-03 to 2026-11-18 are in
[docs/history/task-handoff-archive-2026-11.md](docs/history/task-handoff-archive-2026-11.md).
Older docs that say evidence is "recorded in TASK_HANDOFF.md" now refer to that archive.

## review-merger run (2026-11-26, scheduled, ~12:40 UTC)

Scope: every non-draft open PR in the root repo, its submodules and EnsuredXDS. That is 17 PRs: root #94, #95 and #96;
EnsuredAPI #35, #36 and #38; EnsuredUI #26–#29, #32, #34 and #35; EnsuredXDS #22, #25 and #26. This branch carries
run 3's handoff (#95, which already includes run 2's #94), so it supersedes #94 and #95.

While this run was triaging, the owner merged EnsuredXDS #19, #20, #21, #23 and #24 (main `b8237c6`) and EnsuredUI #30,
#31 and #33 (main `cb0ef69`) by hand, between 12:39 and 12:42 UTC. Those merges were not reviewed by this run.

Logs: `output/review-merger-2026-11-26/<repo>-<pr>/`.

**No PR merged.**

| PR                        | Head verified   | Decision          | Failed gates                                                            | Jira subtasks      |
| ------------------------- | --------------- | ----------------- | ----------------------------------------------------------------------- | ------------------ |
| EnsuredAPI#35 (AIN-235)   | 9dc39bf         | changes requested | 1 (no status checks), 2 (`npm run check` red: typecheck/lint/format)    | AIN-346 (new)      |
| EnsuredAPI#36 (AIN-321)   | d9e38d5         | changes requested | 1 (no status checks), 2 (`npm run check` red), 3 (must land after #35)  | AIN-347 (new)      |
| EnsuredAPI#38 (AIN-282)   | 5211612         | blocked           | 1 (stacked on draft #32), 3 (AIN-344 open)                              | AIN-351 (new)      |
| EnsuredUI#29 (AIN-270)    | 8fb64f8         | changes requested | 1 (10 behind main), 4 (no Jira Before/After)                            | AIN-352 (new)      |
| EnsuredUI#34 (AIN-309)    | 47802c4         | changes requested | 1 (10 behind main), 4 (no Jira Before/After)                            | AIN-350 (new)      |
| EnsuredUI#32 (AIN-290)    | 064c3dd         | blocked           | 1 (conflicts with main)                                                 | AIN-349 (new)      |
| EnsuredUI#35 (AIN-317)    | 98fe4b8         | blocked           | 1 and 3 (stacked on #32); head unchanged since run 3                    | AIN-341 (existing) |
| EnsuredUI#26 (AIN-289)    | 0888b8d         | changes requested | 1 (behind main), 4 (head unchanged; still no Jira attachments)          | AIN-327 (existing) |
| EnsuredUI#27 (AIN-294)    | a5461c0         | changes requested | 1 (behind main), 4 (head unchanged; still no Jira attachments)          | AIN-328 (existing) |
| EnsuredUI#28 (AIN-298)    | 27f646d         | changes requested | 1 (behind main), 4 (head unchanged; still no Jira attachments)          | AIN-329 (existing) |
| EnsuredXDS#25 (AIN-315)   | 39133c9         | blocked           | 1 (22 behind main, conflicts)                                           | AIN-348 (new)      |
| EnsuredXDS#26 (AIN-315)   | 98299f0         | blocked           | 1 (22 behind main, conflicts)                                           | AIN-348 (new)      |
| EnsuredXDS#22 (release)   | dce4c01         | changes requested | 1 (26 behind main), 3 (AIN-340 still To Do); head unchanged since run 3 | AIN-340 (existing) |
| EnsureMarketPlace#96      | f958b9f         | blocked           | 3 (EnsuredUI pointer 8fb64f8 is not on EnsuredUI main)                  | AIN-352 (new)      |
| EnsureMarketPlace#94, #95 | a0765ba/76cfab6 | superseded        | 3 (no Jira key; handoff-only docs); this branch supersedes both         | none               |

- **EnsuredAPI main baseline is red.** On #36's head (which only removes files), `typecheck` exit 2 (26 TS errors),
  `check:type-safety` 1, `lint` 1 (112 errors) and `format:check` 1 (8 files); `check:contracts` 0. The errors are
  in unbuilt `test/acceptance/**` (AIN-238/279/282) and `scripts/*browser-test.ts`. Until main passes `npm run check`
  or the owner records an exemption, no EnsuredAPI PR can pass gate 2. EnsuredAPI also has no PR CI (AIN-311).
- New PRs only got short comments on their cheap gate failures. Full local runs were done for EnsuredAPI #35 and #36.
- **Jira:** AIN-235, AIN-270, AIN-290 and AIN-309 moved from AI Review back to In Progress, and AIN-282 from Human Review back to In Progress. Nothing was moved to Done.
- Reviews were posted as COMMENT, because GitHub refuses REQUEST_CHANGES on your own PR.

Next:

- Owner: decide whether to fix EnsuredAPI main's `npm run check` baseline first (recommended), or to record an exemption. Then #35, then #36.
- Update XDS #25/#26 (AIN-348) and UI #32 (AIN-349) from main. Then #35 can be retargeted (AIN-341).
- Update UI #29 and #34 from main and attach Before/After evidence (AIN-352, AIN-350). Then root #96 can be re-pointed.
- No PR is unblocked for merge right now.

## review-merger run 3 (2026-11-25, scheduled, ~19:40 UTC)

Scope: every non-draft open PR in the root repo and its submodules, plus EnsuredXDS. That is 11 PRs:
root #94; EnsuredXDS #18, #19, #20, #22 and #23; EnsuredUI #26, #27, #28, #30 and #35. Every other open PR
is a draft. This branch also carries run 2's handoff and logs (root #94), so it supersedes #94.

Logs: `output/review-merger-2026-11-25c/<repo>-<pr>/`. Tools: `output/review-merger-2026-11-25c/tools/`. They are
`run-stories.cjs` (play functions + axe; it needs `axe-core` installed next to it), `pixdiff.cjs` and `shot.cjs`.

**One PR merged:** EnsuredXDS#18 → `main` `f32ec4b`. After that merge, #19, #20 and #23 conflict with `main` on
the `package.json` test line.

| PR                      | Head verified | Decision           | Failed gates                                                  | Jira subtasks      |
| ----------------------- | ------------- | ------------------ | ------------------------------------------------------------- | ------------------ |
| EnsuredXDS#18 (AIN-281) | 95b43cf       | **merged** f32ec4b | none                                                          | n/a                |
| EnsuredXDS#19 (AIN-278) | c423837       | blocked            | 1 (conflicts with main after #18: package.json)               | AIN-338 (existing) |
| EnsuredXDS#20 (AIN-278) | 273898a       | blocked            | 1 (conflicts with main after #18: package.json)               | AIN-338 (existing) |
| EnsuredXDS#23 (AIN-315) | 72bc25c       | blocked            | 1 (conflicts with main after #18: package.json)               | AIN-339 (new)      |
| EnsuredXDS#22 (release) | dce4c01       | changes requested  | 1 (behind main), 3 (no Jira key; stale "what ships")          | AIN-340 (new Task) |
| EnsuredUI#26 (AIN-289)  | 0888b8d       | changes requested  | 4 (unchanged; no Jira attachments)                            | AIN-327 (existing) |
| EnsuredUI#27 (AIN-294)  | a5461c0       | changes requested  | 4 (unchanged; no Jira attachments)                            | AIN-328 (existing) |
| EnsuredUI#28 (AIN-298)  | 27f646d       | changes requested  | 4 (unchanged; no Jira attachments)                            | AIN-329 (existing) |
| EnsuredUI#30 (AIN-296)  | 6a35b2c       | changes requested  | 3 (AIN-278 and the nav gap are open; XDS 0.3.0 unreleased), 4 | AIN-330, AIN-331   |
| EnsuredUI#35 (AIN-317)  | 98fe4b8       | blocked            | 1 and 3 (stacked on draft #32 / AIN-290)                      | AIN-341 (new)      |
| EnsureMarketPlace#94    | a0765ba       | superseded         | 3 (no Jira key; handoff-only docs)                            | none               |

- **XDS#18 verification:**
  - `lint` 0, `format:check` 0, `tsc --noEmit` 0.
  - `npm test`: 27 tests (26 pass, 0 fail, 1 env-gated skip).
  - Storybook build ok. DataTable play functions 17/17, axe 0.
  - The 73bd39d Jira After captures still hold: in a pixel comparison of 73bd39d and 95b43cf, the DataTable rendering is unchanged. The only delta is the QUOTED badge colour, which comes from #17.
- **Jira:** AIN-281, AIN-323 and AIN-324 → Human Review (AIN-281 comment 10819). AIN-317 went from AI Review back to In Progress. Nothing was moved to Done.
- Reviews were posted as COMMENT, because GitHub refuses APPROVE or REQUEST_CHANGES on your own PR.

Next:

- Merge `main` into XDS #19, #20 and #23 (AIN-338, AIN-339), then re-review. #19 and #20 also conflict with each other.
- Fix the release PR (AIN-340). The owner decides whether 0.3.0 waits for #19, #20 and #23, then tags `v0.3.0`.
- After the release, EnsuredUI#30 can go ahead (it also needs AIN-331 and AIN-330).
- Attach Before/After evidence for EnsuredUI #26, #27 and #28 (AIN-327, AIN-328, AIN-329).
- Land EnsuredUI#32 (draft, AIN-290), then retarget #35 (AIN-341).
- No PR is unblocked for merge right now. The owner can close root #94, because this branch supersedes it.

## review-merger run 2 (2026-11-25, scheduled, ~13:00 UTC)

Scope: every non-draft open PR in the root repo and its submodules. That is the same 8 PRs as the
earlier run today (draft EnsureMarketPlace#92 has that run's table and logs). All other open PRs are
drafts: root #90, #91 and #93; EnsuredAPI #32 and #33; EnsuredUI #29, #31–#34; EnsuredXDS #21; docs #7–#10.

Logs: `output/review-merger-2026-11-25b/<repo>-<pr>/`. The story runner (play functions + axe) is
`output/review-merger-2026-11-25b/run-stories.cjs`.

**One PR merged:** EnsuredXDS#17 → `main` `3d16d71`. Every pair of the four XDS PRs conflicts (the
`package.json` test line, index exports, README), so only one could land this run.

| PR                      | Head verified | Decision           | Failed gates                                                           | Jira subtasks      |
| ----------------------- | ------------- | ------------------ | ---------------------------------------------------------------------- | ------------------ |
| EnsuredXDS#17 (AIN-281) | 51d6918       | **merged** 3d16d71 | none                                                                   | n/a                |
| EnsuredXDS#18 (AIN-281) | 73bd39d       | blocked            | 1 (conflicts with main after #17: package.json, README.md)             | AIN-324 (existing) |
| EnsuredXDS#19 (AIN-278) | 0675651       | blocked            | 1 (conflicts with main after #17: package.json)                        | AIN-338 (new)      |
| EnsuredXDS#20 (AIN-278) | a6ec930       | blocked            | 1 (conflicts with main after #17: package.json)                        | AIN-338 (new)      |
| EnsuredUI#28 (AIN-298)  | 27f646d       | changes requested  | 4 (no Before/After on Jira; the story was added and passes 2/2, axe 0) | AIN-329 (existing) |
| EnsuredUI#26 (AIN-289)  | 0888b8d       | changes requested  | 4 (unchanged head and evidence; the first run's review stands)         | AIN-327 (existing) |
| EnsuredUI#27 (AIN-294)  | a5461c0       | changes requested  | 4 (unchanged; the first run's review stands)                           | AIN-328 (existing) |
| EnsuredUI#30 (AIN-296)  | 6a35b2c       | changes requested  | 3 and 4 (unchanged; still blocked by AIN-278/281)                      | AIN-330, AIN-331   |

- XDS#17 verification: `lint` 0, `format:check` 0, `npm test` 22 tests (21 pass, 0 fail, 1 skipped),
  Storybook build ok, Badge play functions 7/7 with axe 0. Evidence: AIN-281 comment 10779.
- UI#28 verification: `npm run check` 0, `test:submissions` 4/4, `test:dashboard` 5/5, stories 2/2 with axe 0.
- AIN-281 stays In Progress, not Human Review, because #18 (scope item 1) is still open. AIN-323 is
  satisfied by comments 10779 and 10799.
- Reviews were posted as COMMENT, because GitHub refuses APPROVE or REQUEST_CHANGES on your own PR.

Next:

- Rebase XDS#18 (AIN-324), then #19 and #20 (AIN-338). Each one needs a fresh review on its new head.
- Then the XDS 0.3.0 release, then EnsuredUI#30 (after AIN-331).
- Attach Before/After evidence for EnsuredUI #26, #27 and #28.
- No PR is unblocked for merge right now.

## review-merger run (2026-11-25, scheduled)

Scope: every non-draft open PR in the root repo and submodules. That is 8 PRs, all in EnsuredXDS
and EnsuredUI. The 2 root PRs, the 2 EnsuredAPI PRs, the other 4 EnsuredUI PRs and the 4 docs PRs
are drafts and were skipped. **Nothing was merged.** Every PR passed local verification, but each one
failed at least one gate. Logs are in `output/review-merger-2026-11-25/<repo>-<pr>/`. The story
runner (play functions + axe) is `output/review-merger-2026-11-25/run-stories.cjs`.

`npm ci` now works here because the proxy injects npm.pkg.github.com credentials, so local checks are
no longer blocked.

| PR                      | Head verified | Decision          | Failed gates                                                                        | Jira subtasks    |
| ----------------------- | ------------- | ----------------- | ----------------------------------------------------------------------------------- | ---------------- |
| EnsuredXDS#17 (AIN-281) | 38527a6       | changes requested | 1 (2 unresolved threads), 4 (no Before/After on Jira)                               | AIN-323, AIN-324 |
| EnsuredXDS#18 (AIN-281) | 73bd39d       | changes requested | 1 (1 unresolved thread), 4                                                          | AIN-323, AIN-324 |
| EnsuredXDS#19 (AIN-278) | f200123       | changes requested | 1 (2 unresolved, non-outdated threads), 4                                           | AIN-325, AIN-326 |
| EnsuredXDS#20 (AIN-278) | a6ec930       | changes requested | 4 (no After screenshots)                                                            | AIN-325          |
| EnsuredUI#26 (AIN-289)  | 0888b8d       | changes requested | 4 (styling change, no Before/After)                                                 | AIN-327          |
| EnsuredUI#27 (AIN-294)  | a5461c0       | changes requested | 4                                                                                   | AIN-328          |
| EnsuredUI#28 (AIN-298)  | 2853a59       | changes requested | 4 (also: no story renders the component)                                            | AIN-329          |
| EnsuredUI#30 (AIN-296)  | 6a35b2c       | changes requested | 3 (blocked by unmerged AIN-278/281; API nav catalog still lists Active Coverage), 4 | AIN-330, AIN-331 |

Verified passing on every head:

- XDS: lint, format, `npm test` (build + tsc), Storybook build, and play functions plus axe for the
  changed stories: Badge 7/7, DataTable 17/17, Banner 11/11, CalloutPanel 9/9.
  - DataTable `generic` and `interactive` show a minor axe `empty-table-header`. It already exists on
    main (`DataTable.tsx:209`).
- UI: typecheck, lint, format, `test:submissions` and `test:dashboard`.
  - #26 and #27: their component tests also pass (4/4 and 3/3).
  - #30: AIN-296 acceptance 21/21; stories 4/4 with axe 0.

Reviews were posted as COMMENT, because GitHub refuses REQUEST_CHANGES on your own PR.

Tickets AIN-281, 289, 294, 296 and 298 moved from AI Review to In Progress. AIN-278 was already In
Progress.

Next:

- Attach the screenshot evidence and resolve the threads.
- The XDS PRs conflict with each other: they share the `package.json` test line, the index exports
  and the manifest. Once the first one merges, the rest need a rebase and a regenerated manifest.
- No PR is unblocked yet. When the evidence lands, merge in this order: XDS #17 → #18 → #19 → #20,
  then the 0.3.0 release, then EnsuredUI #30 (after AIN-331). EnsuredUI #26, #27 and #28 are
  independent.

## Sprint assignment update (2026-11-21)

User requested AIN-239–243 in Sprint 2. Verified live Jira: AIN-239–242 were already in
`AIN S02: Submission CRUD` (sprint 37). Moved AIN-243 from S03 (38) to S02 and
read back all five assignments successfully. All remain To Do. Scope was sprint assignment
only; linked issues, implementation, sprint goals and workflow statuses were unchanged.
This scheduling request is complete; implementation remains outstanding.

## Sprint AIN S02 (Submission CRUD): AIN-237 review (2026-11-20)

Objective (user): start AIN-237 and work out how submission CRUD can meet the sprint goal while
submissions take different shapes for different lines of business. Then update the tickets and
sprint with the findings. This was a read-only review: no code, migration or deployment changes.

- **AIN-237 Done.** The findings comment (id 10438) holds the ER diagram, delete behaviour, gaps,
  canonical leftovers and the recommended model.
- **Model:** a shared envelope on `submissions` + a risk-class/schema-version pin + versions.
  Initial input stays in `manual_input`; edits stay in `submission_feedback.versions`.
- **New tickets, all To Do, under AIN-3:**
  - AIN-239 (Highest, S02): purge route open to any authenticated user; truncation bypasses
    immutability triggers. Blocks AIN-235.
  - AIN-240 (S02): archive, lifecycle and list indexes. Blocks AIN-234, 235, 238.
  - AIN-241 (S02): risk-class schema pin with a generic default. Blocks AIN-234; relates to 238.
  - AIN-242 (S02): draft hard delete across services. Blocks AIN-235.
  - AIN-243 (S02): protect the legacy canonical archive and remove leftovers.
- **Story comments:** scope-update comments added to AIN-234, 235 and 238.
- **Sprint goal:** sprint 37's goal now names the prerequisites; name and dates unchanged.
- **Not verified:** live database state; the `extracted_fields` FK re-add; the purge behaviour is
  inferred from PostgreSQL semantics and not yet reproduced (AIN-239 AC4).
- **Next:** AIN-239, then AIN-240 → AIN-241 → AIN-242. After those, AIN-238, AIN-234, AIN-235,
  then AIN-236 (end to end).
- **Open question:** the record-retention rule in AIN-235 still needs an owner decision.

## Frontend agent and UI skills (2026-11-20)

Direct user request, not ticket-driven: build a long-running agent that works on EnsuredUI,
commit the UI skills, and open PRs. No application source, dependency, migration or deployment
changes.

- EnsuredUI skills (`storybook`, `ui-engineer`): [EnsuredUI#22](https://github.com/simeoncalixte/EnsuredUI/pull/22)
  merged (`878a7b4`). Its `npm run check` passed, and ESLint passed on the skill scripts.
- Workspace: `.claude/agents/frontend-engineer.md` and `scripts/frontend-agent/` (runner,
  Stop-hook gate, PreToolUse guard, scoped settings, queue example, README). Runtime state is in
  the gitignored `/.frontend-agent/`. `gate.mjs` and `guard.mjs` are now covered by
  `npm run workspace:check`, which passed.
- Verified in isolation: guard allow/deny cases, the gate passes on EnsuredUI `main`, and the
  Stop hook blocks a `done` ticket that has no evidence.
- Not yet verified: a full `run.sh` session on a real ticket (it starts a paid session), and Jira
  updates from headless sessions (they depend on a Jira tool being available).
- Both PRs merged and local `main` branches synced. Next step: populate `.frontend-agent/queue.json`
  and run `scripts/frontend-agent/run.sh --once`.

## Agent skills delivery (2026-11-20)

Direct user request: create PRs for all current changes, merge them, and sync the project.
Scope is documentation and skill-directory symlinks in the parent and ten code submodules;
there are no application source, dependency, migration, or UI changes.

- Shared workspace skills: `.agents/skills/README.md`; `.claude/skills` links to it.
- Each code submodule has the corresponding repository skills README and local symlink.
- `AGENTS.md` points to the shared skills conventions.
- Validation: all eleven symlinks resolve to their local skills directory; whitespace checks
  passed; root `npm run workspace:check` passed (typecheck, ESLint, Prettier). The API commit
  hook also passed `npm run check`. Application suites were not rerun for these documentation
  and symlink changes; this is not evidence of application release readiness.
- No migrations or deployment were performed as part of this request.
- All ten service PRs are merged and local service `main` branches synced:
  - [EnsuredAPI#27](https://github.com/simeoncalixte/EnsuredAPI/pull/27) (`6ebda57`).
  - [EnsuredAuth#21](https://github.com/simeoncalixte/EnsuredAuth/pull/21) (`0125c44`).
  - [EnsuredEmail#6](https://github.com/simeoncalixte/EnsuredEmail/pull/6) (`ec69815`).
  - [EnsuredKYC#4](https://github.com/simeoncalixte/EnsuredKYC/pull/4) (`e2b2080`).
  - [EnsuredLogistics#5](https://github.com/simeoncalixte/EnsuredLogistics/pull/5) (`9346efc`).
  - [EnsuredNetwork#8](https://github.com/simeoncalixte/EnsuredNetwork/pull/8) (`4a77a30`).
  - [EnsuredServices#13](https://github.com/simeoncalixte/EnsuredServices/pull/13) (`6e6c71d`).
  - [EnsuredSubmissionFeedback#4](https://github.com/simeoncalixte/EnsuredSubmissionFeedback/pull/4) (`c08d58e`).
  - [EnsuredUI#21](https://github.com/simeoncalixte/EnsuredUI/pull/21) (`b8808c0`).
  - [SubmissionUI#6](https://github.com/simeoncalixte/SubmissionUI/pull/6) (`7621e38`).
- Parent [EnsureMarketPlace#85](https://github.com/simeoncalixte/EnsureMarketPlace/pull/85) (`af6bdb2`) is merged
  and synced. Reconciled afterwards: every submodule pointer matches its `main`, all eleven `.claude/skills`
  entries are stored as symlinks to `../.agents/skills`, and the merged local branches were deleted.
- No skills exist yet; only the READMEs. Agents started inside a submodule see only that repository's
  skills (see `.agents/skills/README.md`).

## Current work: project context and documentation cleanup (2026-11-20)

Direct user request, not ticket-driven: make the project's purpose the default context for agents, and
organize the docs so each one's intent is clear.

Delivered by merged PRs on 2026-11-20 (the owner asked for all pending changes, including earlier
sessions' work, to be merged and main synced). Not deployed, and no migrations applied:

- EnsureMarketPlace-docs#4 (`d5a0d39`): docs reorganization.
- EnsuredAPI#26 (`1ac47ca`): pipeline-free manual submissions (AIN-209), lineage migrations (AIN-205,
  AIN-208), submission test reorganization (AIN-211), pipeline packages 0.2.x.
- EnsuredUI#20 (`1c6ec05`): saved manual input in the workbench, plus ManualInput stories.
- EnsuredSubmissionFeedback#3 (`7c956c1`): nullable `base_execution_id` for manual-input baselines.
- Parent PR: these docs, the root test runner (`scripts/test-api.mjs`), VS Code test settings, evidence
  and the submodule pointers.

Verification: see `output/pr-delivery-2026-11-20/verification.json`.

- Passed: API format and check; API `test:submissions` 118/118 plus the API/feedback journey; UI check,
  tests and 6/6 manual-input interaction stories; feedback tests and build; root `workspace:check`.
- Root `npm test`: 21 of 140 suites fail (80 tests). An identical failure set occurs on unmodified
  `main`, so these are not regressions. Created AIN-212 (gateway auth in the test harness), AIN-213 (DB
  suites bypass the test DB), AIN-214 (stale expectations) and AIN-215 (UI Vercel check fails on main).
  The owner accepts known failures when they are ticketed.
- Gaps: the feedback service has no static gates (AIN-210), and parent CI cannot check out because a
  secret is missing (AIN-13).

Before deploying: apply the API migrations (`20261114000000` through `20261117000000`) and the feedback
`base_execution_id` migration, then deploy the API, feedback service and UI together.

Documentation work:

- `PRODUCT.md` (new, root): the owner's authoritative product vision, saved verbatim, plus draft
  sections 10–15 answering the insurer, broker and reinsurer reviews (owner decisions still open). The
  review files themselves were removed from disk by the owner and are not kept.
- `Claude.md` (owner-added): a pointer to AGENTS.md.
- `AGENTS.md`: new "Product purpose (read first)" section with the vision summary and build principles,
  plus a pointer to the docs index.
- `docs/` (separate repository, EnsureMarketPlace-docs) reorganized by intent into `product/`,
  `architecture/`, `features/`, `proposals/`, `history/` and the existing `data-models/`. Indexed in
  [docs/README.md](docs/README.md) with a current/proposed/historical status for each doc.
- Moved from the root into `docs/`: ROADMAP.md, pipeline.md, AI_CHAT.md, insurance_dashboard_erd.md and
  this handoff's history. The owner intentionally deleted MODEL_SETTINGS.md, PIPELINE_PACKAGES.md,
  PIPELINE_RELEASE.md, PIPELINE_VALIDATION.md and the three reinsurance route files. Dead references to
  them in `README.md` and `EnsuredAPI/README.md` were replaced.
- Status banners were added to moved docs that had none. Relative links were rewritten for the new
  locations and checked with a link checker.

Known gaps:

- Links in older proposals to code that now lives in separate package repositories (`EnsuredPipeline*`,
  `EnsuredXDS`, `EnsuredConstants`) were already unresolvable and are left as is.
- `docs/` already had someone else's uncommitted edits (data-models README, field dictionary, sequelize
  contracts, the risk-class registry design, and untracked submission lineage/revisions docs). They are
  preserved; the registry design was moved to `history/` with its edits intact.

Next steps:

- Owner decisions: the product name ("AInsured" vs `Ensured*`), whether the stablecoin proposal is in
  scope, and the open decisions in PRODUCT.md sections 10–13.
- Then create Jira user stories for PRODUCT.md section 14.
- Agent-context fixes proposed and not yet done:
  - Split the draft sections out of PRODUCT.md.
  - Add pointer files to each service repo.
  - Point `.claude/agents/` at PRODUCT.md.
  - `Claude.md` may need to be `CLAUDE.md` on case-sensitive systems.
- Fix AIN-212 to AIN-215.

## Open obligations carried from the archive (unverified against Jira)

Taken from the archived log on 2026-11-20. Refresh each in Jira before acting on it.

| Jira                                             | Open item                                                                                                                                                                                                         | Last logged |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| AIN-209                                          | Ticket Done, but migrations `20261117000000-manual-submission-input` and feedback nullable `base_execution_id` are not applied or deployed                                                                        | 11-17       |
| AIN-210                                          | Feedback package lacks typecheck/ESLint/Prettier scripts (To Do)                                                                                                                                                  | 11-17       |
| AIN-206                                          | Package check gaps: Shared and SchemaGeneration test-inclusive tsc failures; libraries lack ESLint/Prettier (To Do)                                                                                               | 11-14       |
| AIN-187, 188–203                                 | Unclaimed-party capture and verified claims (To Do). Start with the AIN-187 contract, then AIN-190. After screenshots are required.                                                                               | 11-14       |
| AIN-13                                           | Pipeline release gate. Parent CI fails at checkout because the `ENSURED_READ_TOKEN` secret is missing (In Progress).                                                                                              | 11-14       |
| AIN-137–140, 143–145                             | Model settings and chat: real-provider and staging gates. Blocked on provider access; the owner's own account test is deferred.                                                                                   | 11-12       |
| AIN-79                                           | Effective marketplace inventory filtering (To Do)                                                                                                                                                                 | 11-12       |
| AIN-48, 35, 59, 7, 30, 47                        | Data model, currency, identity, eligibility, pending vs funded (In Progress). Next: AIN-48 field semantics, AIN-35 writers/backfills, AIN-59 links.                                                               | 11-17       |
| AIN-18, 49, 50, 51, 54                           | Data-model slices only partly delivered                                                                                                                                                                           | 11-17       |
| AIN-14, 15, 20, 22, 26, 29, 36–40, 43–46, 53, 55 | Finance gaps (To Do as of 11-03). AIN-36 needs a provider sandbox.                                                                                                                                                | 11-04       |
| AIN-28, 31, 32, 80, 92, 41, 42                   | Finance/marketplace and sprint S01 items; status not stated                                                                                                                                                       | 11-14       |
| AIN-86–130, 131–136                              | Persona backlog (To Do). AIN-87 is the dependency-ready foundation.                                                                                                                                               | 11-04       |
| Not ticketed                                     | Submissions review follow-ups (dashboard DTO consolidation, artifact-writer extraction, seed decomposition); pipeline page data-service error; failing remote checks (Logistics E401, UI Vercel, Auth Cloudflare) | 11-13       |

Open parent outcomes: AIN-1 (release, staging, rollback, provider gates), AIN-2, AIN-3, AIN-95,
AIN-47, AIN-108, AIN-185, AIN-186 and AIN-12. Nothing has been deployed to production.

To check in Jira: AIN-151 is logged as both Done and To Do on 11-08, and AIN-156 was reopened on 11-07 with
no logged closure.

## Standing facts

- API gate: `npm --prefix EnsuredAPI run format`, then `npm --prefix EnsuredAPI run check`.
- Submission suite: `npm --prefix EnsuredAPI run test:submissions` (118 tests / 11 suites as of 11-18).
- Root `npm test` and `scripts/test-api.mjs` use a disposable PostgreSQL container; Docker Desktop must be
  running, and sandboxed sessions may need escalation for Docker.
- Host port 5432 belongs to another project; never use it for tests.
- Library source lives outside this workspace (`/Users/simeon/Projects/EnsuredPackages`); the workspace
  installs published packages only.
- Jira access is configured through the local, gitignored root `.env`. Its `JIRA_URL` points at a backlog
  page, so use its origin for API calls. Never copy credentials into docs or tickets.
