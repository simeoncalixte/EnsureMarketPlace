## Owner-approved AIN-500 resolution (2026-12-02)

AIN-500 Done after explicit owner approval “Keep the corrected copy”, recorded Jira12120.
DocsPR27 still awaits repository review/integration. Parent17Done/12unfinished; remaining
251,252,253,254,255,256,257,259,266,267,273,495. Earlier pending-retention notes below
are superseded; no new wiki access or broader delivery claim.

## Scope refresh: AIN-500 added (2026-12-02)

Fresh Jira parent contains29 children:16 Done and13 unfinished after AIN-250
integration. AIN-500 is newly required backend documentation review work, not an
unrelated link. Live legacy wiki reference removed in docs PR27 at7d4857d;
source body byte-identical and diff clean. The original wiki-API retrieval remains
disclosed. PM confirmation that the Git copy may remain is explicitly required and
pending;500 is In Progress, not Done. The pre-existing design/AIN-262 link is excluded
by500's own scope. No new wiki calls were made.

AIN-250 allocation conflict is resolved by owner direction. See TASK_HANDOFF and
Jira12113 for the version-zero protocol, Feedback13 sprint integration and passing
acceptance. Its earlier Test/PM-blocker entry is historical, not a current gate.
AIN-251/257 remain sequenced after250 integration;267 retains compiler publication.

# AIN-234 completion scope — 2026-12-02

Original objective: complete every AIN-234 subtask, including required dependencies and integrated acceptance. Overall incomplete. Live issue descriptions and recent comments are in issues.json, comments.json, dependencies.json; comments supplement acceptance criteria.

## Required child map

| Ticket | Fresh status | Deliverable |
|---|---|---|
| AIN-269 | Done | [Shape 19] API: AI quote agent must respect archived read-only when saving submission versions |
| AIN-268 | Done | [Shape 18] UI: whole-form edit inside the existing submission workspace (replaces the standalone edit page) |
| AIN-247 | Done | [Shape 4] Shape operations and API: add, remove, move and reorder sections, sub-sections and components, then publish (users and AI) |
| AIN-246 | Done | [Shape 3] Unified shape contract: section tree with sub-sections and simple/complex components (shared package) |
| AIN-245 | Done | [Shape 2] Lock down risk-class schema authoring routes (org, role and publisher taken from the request body) |
| AIN-244 | Done | [Shape 1] Design record: user-editable submission shape model |
| AIN-248 | Done (sprint-integrated PR69; CI215 tests) | [Shape 5] Per-submission shape: derive a submission-scoped schema version from the pin, and promote it to the org template |
| AIN-249 | Done | [Shape 6] Rebase submission data onto a new shape version without losing values |
| AIN-250 | To Do | [Shape 7] Create/edit-submission API: serve and validate the DB-configured shape, save a new version |
| AIN-251 | To Do | [Shape 8] Version history API: list versions, view any version in its own shape, diff two versions |
| AIN-252 | To Do | [Shape 9] UI: render and edit any submission shape from its pin (simple and complex components) |
| AIN-253 | To Do | [Shape 10] UI: shape editor to build the section tree (sections, sub-sections, simple and complex components) and review AI proposals |
| AIN-254 | To Do | [Shape 11] UI: version history with who, when and what changed, including shape changes |
| AIN-255 | To Do | [Shape 12] Integration and end-to-end verification of editable shapes and versioned edits |
| AIN-256 | AI Review | [Shape 13] XDS: add complex form components (record list, editable table, field group) to the component registry |
| AIN-257 | To Do | [Shape 14] AI shape configuration: AI proposes section, sub-section and component changes through the shape operations |
| AIN-259 | In Progress | [Shape 15] Scope-aware shape guards: registry data paths, platform history, richer conditions |
| AIN-266 | In Progress | [Shape 16] Shared: compile conditional field rules (requiredWhen, showWhen) into the stored JSON Schema |
| AIN-267 | To Do | [Shape 17] API: validate submission values with Ajv against the pinned version's compiled schema, replacing the hand-written validator |
| AIN-270 | Done | [Shape 20] UI: link field errors to inputs in ManualFieldControl (aria-invalid, aria-describedby) and fix duplicate boolean labels |
| AIN-273 | In Progress | [Shape 21] Store edit versions as values + shapeRef only; merge the pinned shape on read (structure/values separation) |
| AIN-352 | Done | [Review gate] AIN-270 / EnsuredUI #29: update from main and attach labelled Before/After screenshots |
| AIN-368 | Done (verified this run) | [Review gate] AIN-269 / EnsuredSubmissionFeedback #6: no lint/format check exists; add one or record the gap |
| AIN-418 | Done | [Review gate, AIN-256] EnsuredXDS #60 (xds.currency decimal mode): Before/After evidence and Design match |
| AIN-422 | Done | [Review gate, AIN-256] EnsuredXDS #61 (xds.record-list) and #62 (xds.editable-table): labelled captures and Design match |
| AIN-423 | Done (verified this run) | [Review gate, AIN-256] EnsuredXDS #54 (xds.field-group, Design D1 re-check) and #57 (xds.form-section): captures and Design match |
| AIN-494 | Done (verified this run) | [Review finding for AIN-266] EnsuredPipelineShared #9: a `contains` condition with no value compiles to contains:{} (matches any row) but the normaliser never matches; fail closed |
| AIN-495 | In Progress | [Review finding for AIN-259] EnsuredPipelineShared #10: "bare key protects only the root field" silently unprotects nested registry fields in EnsuredAPI; text `equals` compared as decimals |

## Dependencies and order

- Existing access/pins/write protocol: AIN-183/205/240/241/344 Done, retain regression evidence.
- Shared compiler/guards: 259/266 plus 494/495; integrated into sprint, release not established. API legacy registry compatibility is required before consuming new shared guards.
- Backend: 248 + 273 + 267 → 250 → 251/257. Include line detached data, audit isolation, editability, attachment history and per-version pins, including PM comment amendments.
- UI: 256/265/391 and 263/264/393/430 feed 252/253/254. All design, executable interactions and readable matched Jira screenshots remain required. AIN-423 D1 now confirmed by Design Review comment 12023; current-head captures still need reconciliation.
- Cross-service editability: 282, 343/351 and their necessary prerequisites; snapshot reader compatibility: 453/467; CI: 377/490.
- Final 255 and parent AC1–7 verification on combined sprint heads; release/pins/migration/deployment separately tracked.

## Exclusions

AIN-236 is a related broader CRUD/demo story: reuse its applicable edit evidence, but do not expand into unrelated CRUD/demo acceptance. AIN-238's unrelated board features and AIN-210's unrelated intake work are not included merely because referenced; any actual prerequisite for editability remains required. AIN-416 standalone placeholder contrast is a linked follow-up, not a reason to omit required editor accessibility; assess whether required by final design acceptance. AIN-380 is a duplicate closed review gate, not new implementation scope. These exclusions do not narrow any child acceptance criteria.

## Current work

AIN-368 AC B verified against merged Feedback PR6, PM11051 and linked follow-up377; transitioned Done and read back. No deployment claimed.

AIN-495 consumer compatibility: isolated API worktree `/private/tmp/ain234-api-20261202`, branch `feature/AIN-495-registry-compat`, based on origin/sprint/37-s02 29acdd1; fetched main already contained. Additive registry key expansion retains legacy leaf protection and structured unmatched-key warnings, no stored-row rewrite. Verification in progress; no PR or merge yet. Original API/UI/root working changes preserved.

## Outstanding gates

Shared release remains owner-controlled. Production registry audit remains owner-controlled per PM11967; no production data inspected or changed. No completion claim for 495, 259, 266, 273 or parent. Continue all unblocked backend work and reconcile exact current design/component evidence. Aggregate sprint PRs remain draft until full manifest acceptance is satisfied.


### Verification checkpoint

AIN-494 Done after independent Review11960/12027, merged PR9 CI46922305609 and fresh18/18 condition tests. AIN-423 Done after independent Review12034, Design12023/12021, merged XDS54 at91f6479 and six downloadable PNGs verified (423-attachment-receipts.json). AIN-256 still requires release/consumer adoption and StructureTree dependency. Current child count14 Done/14 open.

API PR68 at23add77 implements495 consumer compatibility. Static check/build pass; unchanged route20 + new unit5 =25 pass against both released0.3.0 and local shared47d3316. CI46932578167 running. Logs saved here. CI now requires registry regression suite; package version unchanged. No deployment or production audit.

Final API integration: PR68 merged into sprint atcfc0a1206b5ee82046598121a12aeaaf35a81e29 after exact-head CI46932578167 PASS (147 submissions +6 CRUD +25 registry tests; static/build/migrations/merge-gate PASS). No default merge, package publication, production audit or deployment. AIN-495 remains open.

### Test-ready continuation

Owner confirmed AIN-248 and AIN-306 tests-ready. AIN-306 is additional authorized
scope (parent AIN-296), not a replacement for the AIN-234 children. Test branches
6220d04/cab6ee8 were imported unchanged. API PR69 implements248, API PR70 implements306;
see TASK_HANDOFF.md for current verification and integration status.

Fresh remaining gates:267 needs published266 compiler plus independent Test gate
(PM10948);250 needs248/273 integration and independent Test gate (PM10949), including
11783 revalidation/restore and11357 detached notices.251/257 downstream.273 latest
PM11976 makes merged-head required CI authoritative; default delivery still separate.
No required child or dependent acceptance was dropped from scope.

Final API integration: PR69 merged7959efe (CI46941416616,215 tests); PR70 merged7f20d797 (combined CI46943172765,267 tests). Root127 pins7f20d797 for consumer verification. AIN-248 Done;15/28 parent children Done. No default delivery/deployment.

Root consumer blocker: PR127 draft, CI46944462395 fails component-policy parity. Existing AIN-489 API sync9492d36 contains unpublished XDS metadata; locked published registry lacks it.32 packages/27 archives integrity verified first. Keep regenerated catalogs and parity check intact; coordinate authorized XDS/Constants publication and consumer locks, then rerun root CI. This is an existing required publication dependency, not a new scope exclusion.

### Backend continuation after owner request

AIN-266 blank parity fix Shared14 integrated at5b4543f; CI46971200757 static/build and507 tests pass with4 pre-existing OCR skips. No package publication.
AIN-259 platform-history consumer defect fixed in API71 at2658091, merged0ddf513. New6 real-migration route regressions (baseline4 failed/2 passed);67 targeted tests and final CI46972948903 (273 tests,merge-gate) pass. Existing Test acceptance unchanged.259 still has publication/default and250 seed obligations.
Recovered original PM spec13860937 v1 in docs27 at5c6b2fb. features/editable-submission-shapes.md preserves source text, marks historic notes, links amendments. Posted immutable Git reference to250/251/257. Docs draft: no repoCI/merge-gate; no auto-merge readiness claim.
Root draft127 advances API pin0ddf513. Existing489 catalog publication blocker unchanged. Next backend gates: published266 compiler/Test267 and independent Test250, followed by251/257. User backend focus does not remove any original parent child.
