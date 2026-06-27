# Baby Name Data Sources Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a field-spec-level data-source catalog for the baby-name project from local raw sources plus a research-only missing-source GitHub backlog.

**Architecture:** This plan creates documentation only. `catalog.md` inventories local raw data sources, `field_spec.md` defines normalized future-ingestion fields, and `gap_backlog.md` tracks missing sources and GitHub candidates without downloading or integrating them.

**Tech Stack:** Markdown, PowerShell, `rg`, GitHub web/search for candidate links, local file sampling.

---

## File Structure

- Create: `docs/data_sources/catalog.md`
  - Responsibility: source-by-source inventory for every top-level folder under `00_raw_repos`.
- Create: `docs/data_sources/field_spec.md`
  - Responsibility: normalized field definitions for future ingestion; no database schema.
- Create: `docs/data_sources/gap_backlog.md`
  - Responsibility: known missing data sources and research-only GitHub candidates.
- Modify: `task_plan.md`
  - Responsibility: mark implementation planning and execution phases.
- Modify: `findings.md`
  - Responsibility: capture discoveries from local source inspection and candidate research.
- Modify: `progress.md`
  - Responsibility: log completed tasks, commands, and verification results.

## Constraints

- Do not create application code, database schema, CLI, or UI.
- Do not download or integrate new GitHub repositories during MVP-0.
- Do not silently initialize git in the workspace.
- Every local top-level raw folder must appear in `catalog.md`.
- Every source entry must include both `Naming Value` and `Data Quality`.

### Task 1: Create Documentation Skeleton

**Files:**
- Create: `docs/data_sources/catalog.md`
- Create: `docs/data_sources/field_spec.md`
- Create: `docs/data_sources/gap_backlog.md`
- Modify: `progress.md`

- [ ] **Step 1: Create `docs/data_sources/catalog.md` with required sections**

Use this exact starting structure:

```markdown
# Baby Name Data Source Catalog

## Grading Model

### Naming Value
- Core: directly useful for future newborn naming decisions.
- Auxiliary: useful for explanation, filtering, provenance, or display.
- Deferred: potentially useful but outside MVP-1 needs.
- Reject: not suitable for this product or too risky to use.

### Data Quality
- Direct Ingest: structured enough to parse with minimal cleaning.
- Needs Cleaning: useful, but encoding, formatting, duplicates, bad cases, or mixed content must be handled.
- Reference Only: helpful for human understanding or source discovery, but not safe as direct data.
- Unusable: inaccessible, unclear, legally risky, or structurally unsuitable.

## Inventory

### 01_char_base

### 02_pronunciation

### 03_culture

### 04_name_bigdata

### 05_numerology

### 06_auxiliary

### 07_github_supplement
```

- [ ] **Step 2: Create `docs/data_sources/field_spec.md` with required sections**

Use this exact starting structure:

```markdown
# Baby Name Data Field Specification

## Principles
- Preserve raw source fields when they are meaningful.
- Use normalized fields to make future ingestion consistent.
- Do not force every source into one universal table.
- Keep license and provenance fields attached to every future record.

## Source Metadata Fields

## Person And Full-Name Fields

## Surname Fields

## Given-Name Character Statistic Fields

## Pronunciation Fields

## Cultural Provenance Fields

## Character Dictionary And Shape Fields

## Calendar And Numerology Fields

## Quality And License Fields
```

- [ ] **Step 3: Create `docs/data_sources/gap_backlog.md` with required sections**

Use this exact starting structure:

```markdown
# Baby Name Missing Source Backlog

## Candidate Trust Levels
- High: active or official source, clear schema or release artifact, clear license.
- Medium: useful source, but incomplete schema, uncertain maintenance, or partial domain coverage.
- Low: interesting lead, but stale, service-dependent, legally unclear, or hard to reproduce.

## Gaps

### National Full-Name Database

### National Duplicate-Name Database

### Historical-Person Database

### Name, Courtesy Name, Art Name, And Posthumous Name Fields
```

- [ ] **Step 4: Verify skeleton files exist**

Run:

```powershell
Test-Path 'docs/data_sources/catalog.md'
Test-Path 'docs/data_sources/field_spec.md'
Test-Path 'docs/data_sources/gap_backlog.md'
```

Expected: three `True` lines.

- [ ] **Step 5: Update `progress.md`**

Add a Phase 3 log entry saying the documentation skeleton was created and verified.

### Task 2: Inventory Top-Level Local Raw Sources

**Files:**
- Modify: `docs/data_sources/catalog.md`
- Modify: `findings.md`
- Modify: `progress.md`

- [ ] **Step 1: List top-level raw folders**

Run:

```powershell
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos' -Directory | Select-Object -ExpandProperty Name
```

Expected folder names:

```text
01_char_base
02_pronunciation
03_culture
04_name_bigdata
05_numerology
06_auxiliary
07_github_supplement
```

- [ ] **Step 2: For each top-level folder, list immediate child sources**

Run one command:

```powershell
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos' -Directory | ForEach-Object {
  "`n## $($_.Name)"
  Get-ChildItem -LiteralPath $_.FullName -Force | Select-Object Mode,Length,Name
}
```

Expected: each section shows child repositories, archives, PDFs, or files.

- [ ] **Step 3: Add source-entry template to every child source in `catalog.md`**

Use this exact entry shape for each source:

```markdown
#### `source_id`
- **Path:** `00_raw_repos/...`
- **Upstream/source:** Top-level pass only; inspect README or package metadata in the file-level task.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** Immediate child files from the top-level listing; refine in the file-level task.
- **Format:** Directory or file type observed in the top-level listing.
- **Sample:** Top-level pass only; capture concrete sample records in the file-level task.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Hold for file-level inspection before using in future ingestion.
- **Risks:** Needs license, schema, and encoding review.
```

Replace `source_id` and `Path` with the real source id and relative path.

- [ ] **Step 4: Update `findings.md`**

Add a short note listing the top-level categories and any unexpectedly duplicated or ambiguous sources.

- [ ] **Step 5: Verify all top-level folders are represented**

Run:

```powershell
foreach ($name in '01_char_base','02_pronunciation','03_culture','04_name_bigdata','05_numerology','06_auxiliary','07_github_supplement') {
  if (-not (Select-String -LiteralPath 'docs/data_sources/catalog.md' -SimpleMatch $name -Quiet)) { throw "Missing $name" }
}
'catalog top-level coverage ok'
```

Expected: `catalog top-level coverage ok`.

### Task 3: Inspect Core Name Bigdata Sources

**Files:**
- Modify: `docs/data_sources/catalog.md`
- Modify: `docs/data_sources/field_spec.md`
- Modify: `findings.md`
- Modify: `progress.md`

- [ ] **Step 1: Sample `ChineseNames-main` CSV files**

Run:

```powershell
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\04_name_bigdata\ChineseNames-main\data-csv\familyname.csv' -TotalCount 5
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\04_name_bigdata\ChineseNames-main\data-csv\givenname.csv' -TotalCount 5
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\04_name_bigdata\ChineseNames-main\data-csv\top1000name.prov.csv' -TotalCount 5
```

Expected: visible CSV headers for surname, given-name character statistics, and provincial top names.

- [ ] **Step 2: Update `catalog.md` entry for `ChineseNames-main`**

Set:
- **Naming Value:** Core
- **Data Quality:** Direct Ingest
- **Recommended use:** Use as the primary structured statistics source for surnames, given-name characters, gender tendency, frequency, uniqueness, and positive impression ratings.
- **Risks:** Non-commercial/attribution constraints must be preserved; data covers Han Chinese population born 1930-2008 and alive in 2008, not current newborn registrations.

- [ ] **Step 3: Sample `Chinese-Names-Corpus-master` key files**

Run:

```powershell
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\04_name_bigdata\Chinese-Names-Corpus-master\Chinese_Names_Corpus\Chinese_Names_Corpus（120W）.txt' -TotalCount 20
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\04_name_bigdata\Chinese-Names-Corpus-master\Chinese_Names_Corpus\Chinese_Names_Corpus_Gender（120W）.txt' -TotalCount 20
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\04_name_bigdata\Chinese-Names-Corpus-master\Chinese_Names_Corpus\Ancient_Names_Corpus（25W）.txt' -TotalCount 20
```

Expected: source marker lines and name rows; gender file includes `dict,sex`.

- [ ] **Step 4: Update `catalog.md` entry for `Chinese-Names-Corpus-master`**

Set:
- **Naming Value:** Core
- **Data Quality:** Needs Cleaning
- **Recommended use:** Use full-name and gender-tagged corpora as name-likeness references, not as sole authority.
- **Risks:** README states cleaned data may still contain bad cases; ancient-name corpus includes transliterated or long historical names that are unsafe as direct newborn candidates.

- [ ] **Step 5: Add normalized fields to `field_spec.md`**

Under relevant sections, define these fields:

```markdown
| Field | Type | Meaning | Example |
|-------|------|---------|---------|
| `surname` | string | Chinese family name, including compound surnames. | `王` |
| `surname_compound` | boolean | Whether the surname has multiple characters. | `false` |
| `given_name` | string | Given-name portion or full given-name candidate. | `安` |
| `full_name` | string | Complete person/name string when source does not split surname and given name. | `王安` |
| `gender_hint` | enum | Source-provided or inferred gender tendency. | `male`, `female`, `unknown`, `neutral` |
| `frequency_ppm` | number | Frequency per million when source provides ppm. | `4345.212` |
| `name_uniqueness` | number | Source-provided uniqueness index. | `2.362` |
| `name_valence` | number | Positive meaning rating when available. | `4.5625` |
```

### Task 4: Inspect Character, Pronunciation, And Culture Sources

**Files:**
- Modify: `docs/data_sources/catalog.md`
- Modify: `docs/data_sources/field_spec.md`
- Modify: `findings.md`
- Modify: `progress.md`

- [ ] **Step 1: Sample character base files**

Run:

```powershell
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\01_char_base\chinese-xinhua-master\README.md' -TotalCount 40
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\01_char_base\makemeahanzi-master\dictionary.txt' -TotalCount 3
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\01_char_base\makemeahanzi-master\svgs' -File | Select-Object -First 5 Name
```

Expected: README text, JSON-like character dictionary rows, and SVG file names.

- [ ] **Step 2: Sample pronunciation files**

Run:

```powershell
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\02_pronunciation\pinyin-data-master\pinyin.txt' -TotalCount 10
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\02_pronunciation\python-pinyin-master\README.rst' -TotalCount 40
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\02_pronunciation\dieghv-master\dictionary.tsv' -TotalCount 10
```

Expected: pinyin mapping samples, pypinyin README, and TSV dialect/prototype rows.

- [ ] **Step 3: Sample cultural text files**

Run:

```powershell
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\03_culture\chinese-poetry-master\诗经\shijing.json' -TotalCount 20
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\03_culture\chinese-poetry-master\楚辞\chuci.json' -TotalCount 20
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\03_culture\chinese-poetry-master\论语\lunyu.json' -TotalCount 20
```

Expected: JSON content for classical provenance sources.

- [ ] **Step 4: Update `catalog.md` grades**

Apply these starting grades unless sampling proves otherwise:
- Character dictionaries and standard-character files: **Naming Value:** Core or Auxiliary; **Data Quality:** Needs Cleaning.
- Pronunciation sources: **Naming Value:** Auxiliary; **Data Quality:** Direct Ingest or Needs Cleaning.
- Poetry/classical sources: **Naming Value:** Auxiliary; **Data Quality:** Needs Cleaning.

- [ ] **Step 5: Add normalized fields to `field_spec.md`**

Add these fields:

```markdown
| Field | Type | Meaning | Example |
|-------|------|---------|---------|
| `hanzi` | string | Single Chinese character. | `安` |
| `pinyin` | string | Pinyin without tone or with tone depending on source. | `an` |
| `pinyin_tone` | string | Tone-marked or numbered pinyin. | `an1` |
| `stroke_count` | integer | Stroke count from source. | `6` |
| `radical` | string | Radical or component when available. | `宀` |
| `source_text_title` | string | Title of source work. | `诗经` |
| `source_text_excerpt` | string | Short source excerpt for future provenance display. | `...` |
| `source_text_author` | string | Author when known. | `佚名` |
```

### Task 5: Inspect Numerology, Auxiliary, And Supplemental Sources

**Files:**
- Modify: `docs/data_sources/catalog.md`
- Modify: `docs/data_sources/field_spec.md`
- Modify: `findings.md`
- Modify: `progress.md`

- [ ] **Step 1: Sample numerology/calendar sources**

Run:

```powershell
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\05_numerology' -Force
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\05_numerology\pyLunarCalendar-master\README.md' -TotalCount 60
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\05_numerology\fate-main' -Force | Select-Object Mode,Length,Name
```

Expected: calendar/fate-related repositories and docs.

- [ ] **Step 2: Sample auxiliary sources**

Run:

```powershell
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\06_auxiliary' -Force
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\06_auxiliary\Chinese-Word-Vectors-master\README_zh.md' -TotalCount 60
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\06_auxiliary\unicode_unihan' -Force
```

Expected: auxiliary NLP, Hanzi, or Unicode data sources.

- [ ] **Step 3: Sample GitHub supplement sources**

Run:

```powershell
Get-ChildItem -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\07_github_supplement' -Force
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\07_github_supplement\johnwu1114-chinese-name\README.md' -TotalCount 80
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\07_github_supplement\shuowenjiezi-shuowen\README.md' -TotalCount 80
Get-Content -LiteralPath 'G:\AI coding\Codex\babyname\00_raw_repos\07_github_supplement\yht050511-gushiwen\README.md' -TotalCount 80
```

Expected: mixed quality supplemental projects, some likely useful only as references.

- [ ] **Step 4: Update `catalog.md` grades**

Apply these starting grades unless sampling proves otherwise:
- Numerology/fate sources: **Naming Value:** Deferred; **Data Quality:** Reference Only or Needs Cleaning.
- Word vectors and NLP auxiliaries: **Naming Value:** Deferred; **Data Quality:** Reference Only.
- Unihan/Hanzi auxiliary sources: **Naming Value:** Auxiliary; **Data Quality:** Needs Cleaning.
- Supplemental GitHub sources: evaluate one by one; do not give a whole folder one grade.

- [ ] **Step 5: Add normalized fields to `field_spec.md`**

Add these fields:

```markdown
| Field | Type | Meaning | Example |
|-------|------|---------|---------|
| `calendar_system` | string | Calendar or fate system represented by the source. | `lunar` |
| `wuxing` | enum | Five-elements category when source provides it. | `wood`, `fire`, `earth`, `metal`, `water` |
| `zodiac` | string | Chinese zodiac when available. | `dragon` |
| `reference_only_reason` | string | Why a source should not be directly ingested. | `service-dependent script` |
```

### Task 6: Write Missing-Source Backlog

**Files:**
- Modify: `docs/data_sources/gap_backlog.md`
- Modify: `findings.md`
- Modify: `progress.md`

- [ ] **Step 1: Add national full-name database gap**

Record:
- product need: real-name frequency and realism benchmark;
- local coverage: partially covered by `ChineseNames-main` and `Chinese-Names-Corpus-master`;
- candidate status: no stronger static GitHub candidate found in first pass;
- recommendation: use local sources first, revisit official/public datasets later.

- [ ] **Step 2: Add duplicate-name database gap**

Record these candidates:
- `https://github.com/babyname/fate/blob/main/docs/chinese_name_query.md`
- `https://github.com/xu42/china-same-name`
- `https://github.com/callmefeifei/baby-names`

Set trust level:
- `babyname/fate` docs: Medium as portal/reference catalog.
- scripts/service-dependent repos: Low until reproducibility and legality are reviewed.

- [ ] **Step 3: Add historical-person database gap**

Record these candidates:
- `https://github.com/cbdb-project/cbdb_sqlite`
- `https://github.com/SimmerChan/corpus`

Set trust level:
- CBDB SQLite: High candidate for later review.
- SimmerChan corpus: Medium or Low as secondary conversion/reference.

- [ ] **Step 4: Add 名/字/号/谥号 gap**

Record:
- local coverage: not solved by current local data;
- candidate: `https://github.com/weiwei-uvic/sanguo/blob/main/README.md`;
- limitation: Three Kingdoms-specific and not a broad authority;
- recommendation: treat as open research gap.

- [ ] **Step 5: Verify backlog separates candidates from integrated sources**

Run:

```powershell
Select-String -LiteralPath 'docs/data_sources/gap_backlog.md' -Pattern 'not downloaded|research|candidate|without approval'
```

Expected: at least one line stating candidates are not integrated during MVP-0.

### Task 7: Final Verification And Review

**Files:**
- Modify: `task_plan.md`
- Modify: `progress.md`

- [ ] **Step 1: Verify required documents exist**

Run:

```powershell
foreach ($path in 'docs/data_sources/catalog.md','docs/data_sources/field_spec.md','docs/data_sources/gap_backlog.md') {
  if (-not (Test-Path -LiteralPath $path)) { throw "Missing $path" }
}
'all docs exist'
```

Expected: `all docs exist`.

- [ ] **Step 2: Verify grades are present**

Run:

```powershell
$catalog = Get-Content -LiteralPath 'docs/data_sources/catalog.md' -Raw
if ($catalog -notmatch 'Naming Value') { throw 'Missing Naming Value labels' }
if ($catalog -notmatch 'Data Quality') { throw 'Missing Data Quality labels' }
'catalog grading labels ok'
```

Expected: `catalog grading labels ok`.

- [ ] **Step 3: Verify no accidental implementation files were created**

Run:

```powershell
Get-ChildItem -Force | Select-Object Name
Get-ChildItem -Recurse -File -Path 'docs' | Select-Object FullName
```

Expected: new MVP-0 files are Markdown docs only.

- [ ] **Step 4: Scan for placeholder text**

Run:

```powershell
rg -n "TBD|TODO|fill in|Not sampled yet|Unknown|None inspected yet|Revisit after file-level inspection" docs/data_sources
```

Expected: no output. If output remains, replace placeholders with inspected findings or explicit risk statements.

- [ ] **Step 5: Update planning files**

Update:
- `task_plan.md`: mark Phase 3 complete and Phase 4 in progress or complete depending on execution state.
- `progress.md`: record final verification commands and outcomes.

- [ ] **Step 6: Report completion**

Final response should include:
- paths to the three created docs;
- verification commands run;
- any gaps or sources that remain risky;
- confirmation that no application code, database, or UI was created.
