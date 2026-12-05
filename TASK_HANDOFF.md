# Task handoff

## AIN-253 / AIN-574 / required AIN-577 (2026-12-05; implemented and feature-integrated; aggregate delivery pending)

Requested outcome: complete nested shape editing and its additive API contracts.
Required247/248/252/256/257/263/264/430 and parent234 refreshed; no253/574 subtasks.
AIN-577 is an additional required dependency, not a replacement. Optional572/573,
existing254 and broader255/full parent delivery excluded with their obligations retained.

API85/86 merged through sprint/37-s02; latest139e44b907f6cc2f6024bb2b6dd220e938d51f76.
CI47569064636 passed all required steps, none skipped; local119 real-service tests
across16 suites and check/build passed. Contracts docs/shape-editor-contract.md.
574/577 Pending Sprint Merge. No migration or deployment.

UI66 provides the nested XDS editor, template/submission scope, staged AI acceptance,
server preview/protection/notices, saved-version fill, reset/promotion, registry settings,
keyboard operations, publish diffs/counts and host routes. Original25 interactions
retained plus8 regressions; final tested head af469c25e3d10bec6021b991f4151238cc2c1878.
UI66 merged9772d049cd0bf13d666749f7582d5ffdf2701544; CI47570311163
build/unit/acceptance/merge-gate PASS, no skipped steps; final evidence reconciled.
Source src/Pages/Underwriting/shapeEditor. Localcheck/build,72unit,15form,2static tests
and66 editor plays at1280/375 pass on final provenance-label correction.
11 affected host stories atboth widths pass. No clipped controls; existing manualdrawer
box-only transition warnings retained. Before11032–11035 and byte-verified matching
After11062–11069 preserved. Final af469c2 After11070–11077 byte-verified;
matching host and AI impact/fill screenshots reviewed at both widths.

Root workspacecheck,7guards,theme/package policy and published-artifact verification
passed (32 packages/27 archives). API/UI final pins and evidence are carried by feature/AIN-253-574-delivery.
Its root PR records final release-parity/merge-gate results and merge SHA.
AIN-215 owner ruling explicitly says Vercel is not a required gate; release deployment
belongs to AIN-402. No deployment claimed. Aggregate sprint PRs remain draft.

Release boundary:253/574/577 use Pending Sprint Merge after verified feature/root
integration. They are not Done or deployed. Next unfinished delivery step is the
separately coordinated complete aggregate sprint verification/merge and authorized
release (AIN-402). Full parent234 and sprint delivery remain incomplete.

## AIN-254 version history (2026-12-05; sprint-integrated)

Objective: complete AIN-254 (the repeated254 in the request was treated as one ticket).
Fresh Jira scope has no subtasks. Required foundations: AIN-250/251/252/256/264/393/575/576.
Parent234's history, authorization, validation and concurrency criteria apply. Separate
AIN-253/574 editor work, optional572 and broader255 E2E are not replaced or closed.

UI PR64 merged49f9013 from testedc97a488; mandatory CI47562383084 passed every suite
and merge-gate, including29/29 AIN-254 plays. Workspace runtime pin PR131 mergedcc78b7b
with release-parity/merge-gate47562899021 passing. UI PR65 merged470f0bd after all
mandatory CI47563116034 passed; it only corrects the README command to expect29 stories.
The workspace pin now includes that documentation correction; runtime source is unchanged.

Implementation: src/Pages/Underwriting/submissionHistory in EnsuredUI provides the
paginated immutable ledger, human/AI provenance, abandoned attempts, local/UTC times,
per-line pins, own-pin Shape9 views, server comparison, exact money and URL state.
Restore uses server-authorized coordinates, expectedVersion and operationId, preserves
retry payloads, handles conflicts and confirms supersession. Host header and Shape9
links are visible at both widths. Saved versions are never overwritten. Old combined
branchb73fe05/PR61 and AIN-253 tests remain intact; no sprint-base suite was removed.
Authorized matcher corrections preserve values, provenance and submitted payloads.

Verification: check/build PASS;72 unit,15 submission and2 static acceptance tests PASS.
29 history stories at1280/375:58/58 PASS.10 affected host/form stories:20/20 PASS.
No clipping opt-outs;3 existing drawer-animation box-only warnings contain no clipped
text/actions. XDS audit:0 errors,3 expected data-container warnings. Workspace check,
7 guards, theme/package checks and registry verification PASS (32 packages/27 archives).
Backend575/576 inputs are unchanged; their102 real-service tests remain separate evidence.

Before11036/11037 (ShapeForm) and11038/11039 (manual host) remain attached. Matching
After11060/11061 and11058/11059 plus workflow states11040–11057 were visually reviewed;
all22 After files downloaded byte-identically. Settings:1280x900/375x900,dark,100%zoom,
top scroll,synthetic,no account,system fonts. Exact mapping/hashes and commands are in
task-evidence/ain-254-delivery.json and output/ain-254-completion. Existing Shape9's
unsupported percentage control explicitly preserves its value in the historical fixture.

No migration, package release or application deployment. Optional Vercel preview failed.
AIN-254 is ready for Pending Sprint Merge, not Done. Full release delivery and parent234
remain incomplete. Next: finish outstanding committed sprint work, verify the combined
aggregate UI53/root125 heads and deliver in dependency order. Keep those aggregates draft
until their full acceptance criteria are met; do not treat this feature's CI as sprint delivery.

## AIN-575 / AIN-576 priority resolution (2026-12-05)

Owner prioritized575/576 before253/254. Both prerequisite implementations are verified
and integrated into canonical sprint branches. No subtasks were present. Parent234,
574 and the253/254 host workflows remain unfinished;572/573 are optional improvements.

Shared PR17 mergedfacb4c3584734ba431dca0a7447a3432d2e187ad;0.4.1 published through
47556095636 and independently SHA1/SHA512 verified.520tests PASS/4existing skips;
check/build and verify/merge-gate PASS. New currency schemas preserve decimal strings;
stored numeric schemas are immutable and legacy precision is explicitly distinguished.

API PR84 merged dfeacaf4069e94c554b957696c0a507087c04907 from tested9e22a6b.
Current required CI47557970226 and every mandatory suite PASS; localcheck/build and
102/102 real-service tests PASS. Registry0.4.1 dedupes across pipeline consumers.
History now projects per-line immutable metadata, effective actor/version provenance,
abandoned attempts, moved/detached changes and typed effects. Restore validates source,
current shape, type/currency, row identity, permissions, expectedVersion and retry IDs.
Explicit compatible-field remapping and numeric AI IDs remain backward-compatible;
requestedByName/acceptedByName are additive. Contract: API docs/submission-history-contract.md.

UI PR63 merged75b14be4a3d39a67eb577534dadf882d48ce8969 from1e7a74c. Required
CI47556363719, check/build,15submission tests and2moneyinteraction stories PASS.
The adapter reads currency constraints without rounding or mutating source definitions.
Separate Vercel preview failed; no deployment claimed. Existing253/254 baseline
screenshots remain on their tickets; no new host workflow is claimed here.

This workspace change pins the verified API/UI sprint merges. Local workspacecheck,
7guard tests and artifact verification PASS:32installed packages,27integrity-checked
archives, matching component inventories. Evidence: output/ain-575-576/evidence.json.
No database migration or application deployment. Aggregate sprint-to-default delivery
remains pending. Next:574 then253/254 implementations, full interaction/visual evidence
and final aggregate acceptance. Downstream254 fixture corrections remain in its own
feature branch67f0802/8dcee41, with owner authorization retained.

Worktrees: /private/tmp/ain576-shared, /private/tmp/ain575-api, /private/tmp/ain576-ui,
/private/tmp/ain575-root. Tests used disposable PostgreSQL15439 and Feedbackf850181.

## AIN-264 authorized publication and design waiver (2026-12-05; package published)

Owner explicitly waived pre-publication Design Review and requested publication to
unblock pending tickets, with non-blocking design improvement follow-ups. This
supersedes earlier design-review/release holds; remaining CI/release gates retained.
Created AIN-572 (comparison layouts) and AIN-573 (proposal selection), linked to264
and254/253 respectively. Actual baseline Before screenshots attached and byte-verified;
review ACs include measurable findings, matching After/interaction evidence for any
improvements. Receipts: output/ain-264-publication/design-followups.json. Jira12433.

PR83 integrated to sprint1bb051e after final head3289ec8 CI/static checks and packed
consumer2/2 PASS. Full local run had one npm-cache sandbox failure, resolved by a
writable cache/network-enabled packed test; no code assertion failure. Actual sibling
schema-registry and component-policy CLI checks now PASS against remote API/UI/Shared
sprint catalogs and Constants/main (no Constants sprint branch). Original45/45 plays
and visuals remain applicable: merged upstream changed release notes only.

Release PR84 integrated to2e4f876507224f102c299f9315d1c85a4b98433c. Final release
lint,typecheck:stories,format,build/npm test156PASS/1existing skip; package and
Storybook CI47550097569/47550097641 plus merge-gate PASS. Tag v0.9.0-rc.1 pushed on
that merge, whose tree equals tested c7eea46. Publication47550388858 SUCCESS; independently downloaded package verifies SHA1
3dc4f0bdca8c2332ee5fd5d0bca5d00ca74d2e47 and SHA512. Public JS/types export
and registry entry verified. Evidence output/ain-264-publication/published-evidence.json.
Use next; existing latest0.8.0 confirmed through authenticated registry lookup.
XDS73 remains draft; no default merge or application deployment.

UI consumer PR62 at2dd8a54 pins the verified registry artifact; local check,71unit,
14submission tests,build and Vite public import/render PASS. Remote unit/build/
acceptance/merge-gate47550757592 PASS. UI62 merged307b505e09c0f83f695e35e0e325a44ee7cd29ad.
Separate Vercel preview failed (as on prior sprint PR); no deployment claimed.
Next: update root consumer pin and verify exact-head published-package parity. Isolated
/private/tmp/ain264-ui-release.
XDS checkout /private/tmp/ain264-xds; logs /private/tmp/ain264-release-*.log.
Publication and UI sprint consumer integration are verified complete; root pin pending and
AIN-253/254 host workflows remain unfinished.



## AIN-430 / AIN-489 consumer delivery (2026-12-05; incomplete)

Objective: complete AIN-430, including required child AIN-489. Fresh Jira and
GitHub reconciliation confirms XDS64, API64, Shared11 and UI52 are sprint-integrated.
All three current sprint registry copies equal the XDS sprint projection and the
released XDS0.9.0-rc.0 projection. Existing Before attachments10734–10737 and
After10749–10752 remain on AIN-430; registry plays and review evidence are recorded
in Jira11925 and489/12005. PM11895 accepted requested-coverage summary copy.

Required scope: summaries/placement validator, generator description preservation,
registry documentation/plays, coordinated consumer parity, release and final default
delivery. AIN-253 is a downstream palette consumer, not a prerequisite; its editor
implementation is excluded. Unrelated sprint features remain governed by their own
acceptance criteria and are not declared complete here.

Root PR127 current2f269f9 fails release-parity run47416758633 because its UI gitlink
7975894 predates the XDS prerelease pin. This branch pins UI2026ace (current sprint,
XDS0.9.0-rc.0) and API2735f00 (same current API pin as PR127), retaining the strict
catalog equality check. Root baseline sprint2848ecf already contains default main.
No package source, product UI, migration or deployment changes.

Verification: current remote API/UI/Shared catalogs match current XDS and released
registry projections. Root CI on this new combination is pending. Full aggregate
sprint-to-default delivery remains blocked by the complete sprint acceptance gate;
XDS73 and the other aggregate PRs stay draft. Neither430 nor489 is Done.
Next: run exact-head root gates, integrate the pin correction if eligible, then
retain final default delivery and aggregate verification as unfinished obligations.


## AIN-234 all-subtask completion checkpoint (2026-12-02; incomplete)

Owner objective: complete ALL AIN-234 subtasks. Fresh Jira audit found28 children;
14 are now Done and14 remain open. Scope, dependency order and exclusions:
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

Remaining child keys:248,250,251,252,253,254,255,256,257,259,266,267,273,495.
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
