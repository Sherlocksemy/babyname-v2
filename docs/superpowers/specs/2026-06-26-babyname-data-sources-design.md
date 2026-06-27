# Baby Name Data Sources MVP-0 Design

## Purpose
MVP-0 creates a trustworthy data-source foundation for the fourth newborn naming project. It does not generate names, build a database, or create a UI. Its job is to document what data exists, how reliable it is, how it should be interpreted, and what gaps still need external sources.

This directly addresses the earlier failure modes:
- no silent reliance on cleaned knowledge bases;
- no premature feature modules before the data base is understood;
- no small repetitive generated-name loop;
- no vague planning that lets scope expand unchecked.

## Scope
MVP-0 covers:
- local source inventory under `G:\AI coding\Codex\babyname\00_raw_repos`;
- key file-level inspection for important `.csv`, `.txt`, `.json`, `.xlsx`, `.pdf`, `.zip`, and source-code data files;
- field-level normalization guidance for future ingestion;
- two-dimensional grading of each source;
- a missing-source backlog with GitHub candidates for known gaps.

MVP-0 does not cover:
- downloading or integrating new GitHub sources;
- building SQLite tables or an API;
- generating baby names;
- ranking final names;
- frontend or CLI workflows;
- fortune, bazi, numerology, or semantic scoring implementation.

## Deliverables
Create a `docs/data_sources` directory containing three documents.

### `catalog.md`
The source catalog is the main inventory. It should group sources by local folder:
- `01_char_base`
- `02_pronunciation`
- `03_culture`
- `04_name_bigdata`
- `05_numerology`
- `06_auxiliary`
- `07_github_supplement`

Each source entry should include:
- source id;
- local path;
- upstream project or source name when available;
- license and usage constraints when available;
- important files;
- data format;
- sample records or sample fields;
- naming value grade;
- data quality grade;
- recommended future use;
- risks or caveats.

### `field_spec.md`
The field specification defines normalized field names for future ingestion. It should include field groups for:
- source metadata;
- person/name records;
- surname records;
- given-name character statistics;
- full-name corpus records;
- pronunciation records;
- cultural text and provenance records;
- character-shape or dictionary records;
- numerology or calendar records;
- quality and license metadata.

The document should explicitly distinguish raw fields from normalized fields. It should not force every source into one table.

### `gap_backlog.md`
The missing-source backlog lists data sources that are relevant to naming but not currently solved by local data. It should include:
- national full-name database;
- national duplicate-name/repeated-name database;
- historical-person database;
- datasets distinguishing 名, 字, 号, 谥号;
- any other naming-related source discovered during cataloging.

For each gap, record:
- what product need it supports;
- whether local data partially covers it;
- GitHub candidate URLs;
- candidate trust level;
- integration risk;
- recommended next action.

GitHub candidates are research notes only in MVP-0. They should not be downloaded or wired into the project without a separate approval step.

## Grading Model
Each source gets two independent grades.

### Naming Value
- Core: directly useful for future newborn naming decisions.
- Auxiliary: useful for explanation, filtering, provenance, or display, but not a primary naming source.
- Deferred: potentially useful but outside MVP-1 needs.
- Reject: not suitable for this product or too risky to use.

### Data Quality
- Direct Ingest: structured enough to parse with minimal cleaning.
- Needs Cleaning: useful, but encoding, formatting, duplicates, bad cases, or mixed content must be handled.
- Reference Only: helpful for human understanding or source discovery, but not safe as direct data.
- Unusable: inaccessible, unclear, legally risky, or structurally unsuitable.

The catalog should avoid combining these grades. A source can be high value but low quality, or clean but low value.

## Initial Source Assessment
Early inspection suggests these sources are especially important:

- `04_name_bigdata/ChineseNames-main/data-csv`: structured surname and given-name character statistics. Likely Core + Direct Ingest, subject to license review.
- `04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Names_Corpus`: large full-name and gender-tagged corpus. Likely Core + Needs Cleaning because it is cleaned but may still contain bad cases.
- `03_culture/chinese-poetry-master`: cultural provenance text. Likely Auxiliary + Needs Cleaning.
- `01_char_base`: character dictionaries, stroke/shape sources, and the standard character PDF. Likely Core or Auxiliary depending on file, with mixed quality.
- `02_pronunciation`: pinyin and dialect resources. Likely Auxiliary + Direct Ingest or Needs Cleaning.
- `05_numerology`: calendar and fate-related code/data. Likely Deferred until the data foundation and plain-name quality are proven.
- `07_github_supplement`: mixed supplemental repositories. Each must be evaluated separately.

These are starting assumptions for the catalog, not final grades.

## Missing-Source Candidate Policy
MVP-0 may search GitHub for missing-source candidates, but only to document them. The catalog work must not become an uncontrolled data acquisition project.

Candidate records should prefer:
- active or official repositories;
- clear licenses;
- downloadable static data;
- documented schema;
- provenance that can be explained to a user.

First-pass candidate findings:
- CBDB SQLite is a strong candidate for historical-person data.
- Duplicate-name sources found so far appear closer to online-query scripts or portal references than reusable static datasets.
- A broad dataset cleanly distinguishing 名, 字, 号, 谥号 remains an open gap.

## Verification
MVP-0 is complete only if:
- the three documents exist under `docs/data_sources`;
- every top-level local raw data folder is represented in `catalog.md`;
- every Core or Auxiliary source has at least one important file listed;
- each source has both a naming value grade and data quality grade;
- `field_spec.md` defines normalized fields without requiring one universal table;
- `gap_backlog.md` lists missing sources and candidate links separately from local sources;
- obvious encoding, license, and provenance risks are called out;
- no application code, database schema, or UI is created as part of MVP-0.

## Open Decisions Deferred
The following decisions are intentionally deferred until after MVP-0:
- whether to use SQLite, DuckDB, JSONL, or another storage format;
- whether the first user-facing tool should be CLI or web;
- whether fortune/numerology sources belong in MVP-1;
- how to score candidate names;
- whether to fetch and persist new GitHub sources.
