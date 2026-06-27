# Task Plan: Baby Name Data Sources MVP-0

## Goal
Produce a field-spec-level data-source catalog for the baby-name project from local raw sources plus a research-only missing-source GitHub backlog.

## Current Phase
Phase 5: Verification & Delivery

## Phases

### Phase 1: Requirements & Discovery
- [x] Capture failure lessons from prior attempts
- [x] Inspect current workspace shape
- [x] Inventory initial usable raw datasets
- [x] Ask clarifying questions one at a time
- **Status:** complete

### Phase 2: Design Approval
- [x] Propose MVP approaches with trade-offs
- [x] Present a narrow design for approval
- [x] Write approved design spec
- [x] Self-review spec for ambiguity and scope creep
- **Status:** complete

### Phase 3: Implementation Planning
- [x] Create a step-by-step implementation plan after spec approval
- [x] Define verification commands and fixtures
- **Status:** complete

### Phase 4: Documentation Execution
- [x] Create `docs/data_sources/catalog.md`
- [x] Create `docs/data_sources/field_spec.md`
- [x] Create `docs/data_sources/gap_backlog.md`
- [x] Inventory every top-level local raw data folder
- [x] Inspect and grade core name bigdata sources
- [x] Inspect and grade character, pronunciation, and culture sources
- [x] Inspect and grade numerology, auxiliary, and supplement sources
- [x] Write missing-source backlog with research-only GitHub candidates
- **Status:** complete

### Phase 5: Verification & Delivery
- [x] Verify required docs exist
- [x] Verify catalog grading labels exist
- [x] Verify placeholder scan is clean
- [x] Verify candidate backlog isolation language and candidate links exist
- [x] Confirm no app code, database schema, CLI, or UI was created as part of MVP-0
- **Status:** complete

## Decisions Made
| Decision | Rationale |
|----------|-----------|
| MVP-0 is documentation only | Avoid repeating earlier scope explosion before the data-source landscape is clear. |
| Catalog scope covers local `00_raw_repos` plus research-only missing-source candidates | Local sources are the current source of truth; external candidates are backlog notes only. |
| Source grading uses both naming value and data quality | Prevents conflating cultural interest, cleanliness, and actual usefulness for newborn naming. |
| Numerology/fate sources remain deferred | They are rule engines or metaphysical references, not empirical name-quality foundations. |
| GitHub candidates are not downloaded or integrated in MVP-0 | Keeps the deliverable bounded and reproducible. |

## Verification Summary
| Check | Result |
|-------|--------|
| Required documents exist | Passed |
| `catalog.md` has `Naming Value` and `Data Quality` labels | Passed |
| `docs/data_sources` placeholder scan | Passed |
| `gap_backlog.md` has candidate isolation and key candidates | Passed |
| New MVP-0 deliverables are Markdown docs | Passed |

## Notes
- Workspace root is not a git repository, so no commit was created.
- A pre-existing `data/` directory is present in the workspace but is outside the MVP-0 documentation deliverable.
- Subagent execution was used until quota was reached; Task 6 and final verification were completed inline.
