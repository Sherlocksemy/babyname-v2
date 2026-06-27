# Baby Name Missing Source Backlog

## Candidate Trust Levels
- High: active or official source, clear schema or release artifact, clear license.
- Medium: useful source, but incomplete schema, uncertain maintenance, or partial domain coverage.
- Low: interesting lead, but stale, service-dependent, legally unclear, or hard to reproduce.

GitHub candidates are research notes only for MVP-0; they are not downloaded, integrated, or treated as approved sources without separate approval.

## Gaps

### National Full-Name Database

- **Product need:** A broad real-name benchmark for full-name realism, frequency, and collision/popularity risk.
- **Local coverage:** Partially covered by `ChineseNames-main` and `Chinese-Names-Corpus-master`.
  - `ChineseNames-main` provides structured surname and given-name character statistics, but not current full-name registration data.
  - `Chinese-Names-Corpus-master` provides large full-name corpora and gender labels, but it is a cleaned corpus with known bad-case risk.
- **GitHub candidate status:** First-pass research did not find a stronger static GitHub source than the local sources already present.
- **Candidate trust level:** No candidate selected.
- **Integration risk:** High risk of confusing sample corpora with authoritative national registration data.
- **Recommended next action:** Use local sources first for MVP-1 realism checks; revisit official or public statistical sources later.

### National Duplicate-Name Database

- **Product need:** Estimate repeated-name risk and avoid recommending names likely to be heavily duplicated.
- **Local coverage:** Not directly covered. Existing local frequency data can approximate popularity but cannot answer full-name duplicate counts.
- **GitHub candidates:**
  - `https://github.com/babyname/fate/blob/main/docs/chinese_name_query.md`
    - **Trust level:** Medium.
    - **Reason:** Useful portal/reference catalog for province or national same-name query channels.
    - **Risk:** Reference list, not a reusable static dataset.
  - `https://github.com/xu42/china-same-name`
    - **Trust level:** Low.
    - **Reason:** Potential same-name lookup or scraping lead.
    - **Risk:** Likely service-dependent; reproducibility, legality, and freshness require review.
  - `https://github.com/callmefeifei/baby-names`
    - **Trust level:** Low.
    - **Reason:** Potential baby-name or same-name query script lead.
    - **Risk:** Likely service-dependent; reproducibility, legality, and freshness require review.
- **Candidate status:** Current candidates are closer to online query portals or scripts than reproducible static data.
- **Recommended next action:** Keep as backlog only. Do not automate same-name querying until legal, rate-limit, privacy, and reproducibility questions are resolved.

### Historical-Person Database

- **Product need:** Historical-person references, name-style analysis, and cultural/historical exclusion or inspiration filters.
- **Local coverage:** Partially covered by `Chinese-Names-Corpus-master/Ancient_Names_Corpus（25W）.txt`, but that file includes long, transliterated, and mixed historical-style names and is not field-structured.
- **GitHub candidates:**
  - `https://github.com/cbdb-project/cbdb_sqlite`
    - **Trust level:** High candidate for later review.
    - **Reason:** Official-looking CBDB SQLite release channel for China Biographical Database data.
    - **Risk:** Must review license, schema, field meanings, and whether names/courtesy names/posthumous names are usable for this product.
  - `https://github.com/SimmerChan/corpus`
    - **Trust level:** Medium/Low.
    - **Reason:** Secondary corpus/conversion reference that mentions CBDB-related data.
    - **Risk:** Prefer official CBDB sources; conversion scripts may be stale or lossy.
- **Candidate status:** CBDB SQLite is the strongest historical-person candidate found so far, but it is not integrated in MVP-0.
- **Recommended next action:** Review CBDB schema and license in a separate approved task before downloading or importing.

### Name, Courtesy Name, Art Name, And Posthumous Name Fields

- **Product need:** Distinguish personal name, courtesy name, art name, temple name, posthumous name, and other historical naming fields so historical data is not misused as modern given-name evidence.
- **Local coverage:** Not solved by current local sources.
- **GitHub candidate:**
  - `https://github.com/weiwei-uvic/sanguo/blob/main/README.md`
    - **Trust level:** Low/Medium.
    - **Reason:** Three Kingdoms-specific data documents fields such as `NameCN`, `LastName`, and `Zi`.
    - **Risk:** Narrow historical period; not a broad authority for all Chinese historical names; does not solve art-name/posthumous-name coverage globally.
- **Candidate status:** No broad GitHub dataset found in first-pass research that cleanly distinguishes 名, 字, 号, and 谥号 across Chinese history.
- **Recommended next action:** Treat as an open research gap. If CBDB has suitable alias/name-type fields, evaluate it before adding smaller specialty datasets.
