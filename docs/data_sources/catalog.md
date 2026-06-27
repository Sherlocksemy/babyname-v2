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

#### `chinese-xinhua-master`
- **Path:** `00_raw_repos/01_char_base/chinese-xinhua-master`
- **Upstream/source:** README describes a Chinese Xinhua dictionary database/API with idioms, characters, xiehouyu, words, and ci data.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; likely `data/word.json`, `data/idiom.json`, `data/xiehouyu.json`, `data/ci.json` per README.
- **Format:** JSON dictionary data, with README examples showing fields such as `word`, `pinyin`, `explanation`, `derivation`, and `example`.
- **Sample:** README says it includes 16,142 Hanzi, 264,434 words, 31,648 idioms, and 14,032 xiehouyu; idiom example includes `word: 阿鼻地狱`, `pinyin: ā bí dì yù`, and explanation/provenance text.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Character/word/idiom explanation and display support after validating the concrete JSON schemas.
- **Risks:** Mixed dictionary scopes are broader than naming; license and per-file schema still need review; dictionary prose must not be treated as curated name advice.

#### `cnchar-master`
- **Path:** `00_raw_repos/01_char_base/cnchar-master`
- **Upstream/source:** Top-level pass only; inspect README or package metadata in the file-level task.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** Top-level child directory; refine in the file-level task.
- **Format:** Directory as observed.
- **Sample:** Top-level pass only; capture concrete sample records in the file-level task.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Hold for file-level inspection before using in future ingestion.
- **Risks:** Needs license, schema, and encoding review.

#### `makemeahanzi-master`
- **Path:** `00_raw_repos/01_char_base/makemeahanzi-master`
- **Upstream/source:** Local file-level sampling confirms dictionary records and SVG glyph/stroke resources.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `dictionary.txt`; `svgs/*.svg`.
- **Format:** Line-delimited JSON in `dictionary.txt`; one SVG file per encoded character/glyph id in `svgs`.
- **Sample:** `dictionary.txt` starts with records such as `{"character":"⺀","definition":"ice","pinyin":[],"decomposition":"？","radical":"⺀","matches":[null,null]}`. First sampled SVG names: `11904.svg`, `11912.svg`, `11914.svg`, `11916.svg`, `11917.svg`.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Radical/decomposition/glyph/stroke-order display support, not primary name scoring.
- **Risks:** Includes components/radicals as well as ordinary Hanzi; empty pinyin arrays and unknown decomposition markers need filtering; SVG file ids need mapping before use.

#### `通用规范汉字表.pdf`
- **Path:** `00_raw_repos/01_char_base/通用规范汉字表.pdf`
- **Upstream/source:** Local PDF file for the General Standard Chinese Characters table.
- **License:** Reference document; confirm source/license before redistributing extracted data.
- **Important files:** `通用规范汉字表.pdf`.
- **Format:** PDF reference document.
- **Sample:** File exists locally; sampled size is 100,606,660 bytes.
- **Naming Value:** Core
- **Data Quality:** Reference Only
- **Recommended use:** Use as an authority/reference for the allowed modern standard-character range before accepting candidate name characters.
- **Risks:** PDF requires extraction and manual QA before machine ingestion; terminal path display can mojibake if encoding is wrong.

### 02_pronunciation

#### `dieghv-master`
- **Path:** `00_raw_repos/02_pronunciation/dieghv-master`
- **Upstream/source:** Local `dictionary.tsv` sampled as dialect/phonology table data.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `dictionary.tsv`.
- **Format:** TSV with columns including `韻母`, `聲母`, `聲調`, `字頭`, `異體`, `安澄饒揭潮`, and `附加語音特徵`.
- **Sample:** First records group characters under finals/initials/tones, e.g. `亞` with tone `1`, then variant/head characters such as `丫`, `椏`, `鴉`, `氬`, `錒`, `阿`.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Optional dialect or historical phonology reference after schema interpretation; not primary Mandarin pinyin.
- **Risks:** Sparse repeated TSV rows inherit context from previous rows; uses traditional phonological labels and variants; requires domain-specific normalization.

#### `pinyin-data-master`
- **Path:** `00_raw_repos/02_pronunciation/pinyin-data-master`
- **Upstream/source:** `pinyin.txt` identifies version 0.15.0 and source `https://github.com/mozillazg/pinyin-data`.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `pinyin.txt`.
- **Format:** Text mapping from Unicode code point to one or more pinyin readings, with comment suffix showing the character.
- **Sample:** `U+3007: líng,yuán,xīng  # 〇`; `U+3400: qiū  # 㐀`; `U+3401: tiàn  # 㐁`.
- **Naming Value:** Auxiliary
- **Data Quality:** Direct Ingest
- **Recommended use:** Character-to-pinyin mapping source for future pronunciation normalization and display.
- **Risks:** Multiple readings need downstream disambiguation; tone marks must be converted if numeric tone fields are needed.

#### `python-pinyin-master`
- **Path:** `00_raw_repos/02_pronunciation/python-pinyin-master`
- **Upstream/source:** README identifies this as the Python `pypinyin` Hanzi-to-pinyin conversion tool.
- **License:** README says MIT license.
- **Important files:** `README.rst`; package code and dictionaries should be inspected before relying on bundled data.
- **Format:** Python library/tool, not just a raw dataset.
- **Sample:** README says it converts Hanzi to pinyin for annotation, sorting, and search; features include phrase-aware matching, polyphonic characters, traditional Chinese support, zhuyin, Wade-Giles, and multiple output styles.
- **Naming Value:** Auxiliary
- **Data Quality:** Reference Only
- **Recommended use:** Possible future conversion library or reference implementation for pinyin formatting; keep separate from raw data catalog decisions.
- **Risks:** Library behavior may include algorithmic choices and bundled dictionaries; using code introduces dependency/version concerns beyond MVP-0 documentation.

### 03_culture

#### `chinese-poetry-master`
- **Path:** `00_raw_repos/03_culture/chinese-poetry-master`
- **Upstream/source:** Local Chinese classical text corpus sampled from poetry and classical prose JSON files.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `诗经/shijing.json`; `楚辞/chuci.json`; `论语/lunyu.json`.
- **Format:** JSON arrays of works/chapters with fields such as `title`, `chapter`, `section`, `author`, `content`, and `paragraphs` depending on subcorpus.
- **Sample:** `诗经/shijing.json` begins with `关雎` under `国风` / `周南` and content lines; `楚辞/chuci.json` begins with `离骚`, author `屈原`, and content lines; `论语/lunyu.json` begins with `学而篇` and `paragraphs`.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Cultural provenance, source-text snippets, and allusion support after candidate names are generated or filtered elsewhere; not a name database.
- **Risks:** Classical text segmentation, punctuation, authorship conventions, and quote length need cleaning; cultural text can suggest meanings but should not directly generate names without modern name-likeness filters.

### 04_name_bigdata

#### `Chinese-Names-Corpus-master`
- **Path:** `00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master`
- **Upstream/source:** Top-level pass only; inspect README or package metadata in the file-level task.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `Chinese_Names_Corpus/Chinese_Names_Corpus（120W）.txt`; `Chinese_Names_Corpus/Chinese_Names_Corpus_Gender（120W）.txt`; `Chinese_Names_Corpus/Ancient_Names_Corpus（25W）.txt`; `Chinese_Family_Name（1k）.xlsx`; `ChengYu_Corpus（5W）.txt`.
- **Format:** TXT/CSV-like TXT/XLSX
- **Sample:** `Chinese_Names_Corpus（120W）.txt` has source/date preface lines, then one full name per line. `Chinese_Names_Corpus_Gender（120W）.txt` has the header `dict,sex`, followed by name-like strings and labels such as male, female, or unknown. `Ancient_Names_Corpus（25W）.txt` is one name-like item per line and includes long or transliterated historical names.
- **Naming Value:** Core
- **Data Quality:** Needs Cleaning
- **Recommended use:** Name-likeness reference, gender hint reference, family-name/idiom auxiliary; not sole authority.
- **Risks:** Cleaned corpus may still contain bad cases; ancient-name corpus is unsafe as a direct newborn source without filtering; encoding display issues in terminals can misrepresent Chinese filenames or labels.

#### `ChineseNames-main`
- **Path:** `00_raw_repos/04_name_bigdata/ChineseNames-main`
- **Upstream/source:** Top-level pass only; inspect README or package metadata in the file-level task.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `data-csv/familyname.csv`; `data-csv/givenname.csv`; `data-csv/top1000name.prov.csv`; `data-csv/top100name.year.csv`; `data-csv/top50char.year.csv`; `data-csv/population.csv`.
- **Format:** CSV/R package data
- **Sample:** `familyname.csv` headers include `surname`, `compound`, `initial`, `n.1930_2008`, `ppm.1930_2008`, and `surname.uniqueness`. `givenname.csv` headers include `character`, `pinyin`, `bihua`, gender counts/tendency, cohort ppm fields, `name.ppm`, `name.uniqueness`, `name.valence`, `name.warmth`, and `name.competence`. `top1000name.prov.csv` headers include `name`, male/female counts, and province count columns.
- **Naming Value:** Core
- **Data Quality:** Direct Ingest
- **Recommended use:** Primary structured statistics source for surnames, given-name characters, gender tendency, frequency, uniqueness, and positive impression ratings.
- **Risks:** Non-commercial/attribution constraints; covers Han Chinese population born 1930-2008 and alive in 2008, not current newborn registrations.

#### cbdb_sqlite-master (CBDB)
- **Path:** `00_raw_repos/04_name_bigdata/cbdb_sqlite-master`
- **Upstream/source:** [China Biographical Database](https://cbdb.hsites.harvard.edu/) (Harvard) - SQLite database of ~659K historical Chinese biographical records, downloaded from HuggingFace.
- **License:** CC BY-NC-SA + Harvard-specific terms; review before commercial use.
- **Important files:** `cbdb_20260620.sqlite3` (550MB); extracted subset `data/raw_backup/04_name_bigdata/cbdb_extracted.json` (3.9MB).
- **Format:** SQLite -> extracted JSON (clean Chinese given names, char frequency stats, notable name+courtesy-name pairs).
- **Sample:** 594K clean Chinese given names (227K single-char + 367K two-char), 8,704 unique characters with frequency and gender-bias stats, 118K courtesy/art names.
- **Naming Value:** Core
- **Data Quality:** Needs Cleaning
- **Recommended use:** Historical name citation source (50K+ two-char given names indexed for provenance matching), character frequency / historical-gender-bias enrichment for character scoring.
- **Risks:** Historical elite bias; archaic characters; does not equal modern naming suitability.

### 05_numerology

#### `bazi-master`
- **Path:** `00_raw_repos/05_numerology/bazi-master`
- **Upstream/source:** README describes a Python Bazi charting/numerology project with five-element scoring, zodiac-related scripts, and references to traditional fate-analysis books.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `bazi.py`; `datas.py`; `ganzhi.py`; `shengxiao.py`; `books/`; `examples/`.
- **Format:** Python scripts and embedded/reference data for Bazi, Ganzhi, Luohou, zodiac, and related calculations.
- **Sample:** Top-level files include `bazi.py`, `ganzhi.py`, `shengxiao.py`, and `datas.py`; README positions the project as Bazi charting and five-element scoring rather than empirical name-quality data.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Optional future reference for calendar/Bazi/five-element rule exploration after MVP-1; do not use as a foundation for MVP-0/MVP-1 name quality.
- **Risks:** Metaphysical rule source rather than observed naming data; README includes external book/download references and possible commercial/service claims; license, formulas, and encoding need review.

#### `excavator-master`
- **Path:** `00_raw_repos/05_numerology/excavator-master`
- **Upstream/source:** README describes a Go extraction tool for radical/pinyin/stroke/radical-bushou data, with MySQL defaults and xorm-backed database output.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `character.go`; `radical.go`; `radical_hancheng.go`; `radical_kangxi.go`; `json.go`; `model.go`.
- **Format:** Go code/tooling for extracting Hanzi radical, pinyin, stroke count, and bushou data.
- **Sample:** README examples run `New(RadicalTypeHanChengPinyin, ...)` and `New(RadicalTypeKangXiPinyin, ...)`; top-level files include Kangxi and Hancheng radical handlers.
- **Naming Value:** Deferred
- **Data Quality:** Needs Cleaning
- **Recommended use:** Possible later character-shape/radical support source if its outputs are inspected; not a numerology or core name-quality source for MVP-0/MVP-1.
- **Risks:** Tool assumes a default local database configuration; generated data/schema must be reviewed before use; source provenance is not yet clear.

#### `fate-main`
- **Path:** `00_raw_repos/05_numerology/fate-main`
- **Upstream/source:** README positions this Go project as a Bazi, five-elements, Sancai/Wuge, I Ching, zodiac, phonology, and name-scoring algorithm engine.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `README_EN.md`; `fate.go`; `cmd/`; `config/`; `data/`; `docs/`; `resources/`; `internal/`.
- **Format:** Go library/CLI/web code plus bundled rule/config resources.
- **Sample:** Top-level files include `fate.go`, tests such as `fate_name_test.go`, and resource/config directories; README examples show CLI name generation from surname, birth time, and gender.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Optional future reference for service-dependent naming-rule experiments; explicitly outside MVP-0/MVP-1 base quality scoring.
- **Risks:** Algorithmic/metaphysical scoring may conflict with empirical name-quality goals; code dependency and service behavior are not data-source substitutes; rule data and license need detailed review.

#### `pyLunarCalendar-master`
- **Path:** `00_raw_repos/05_numerology/pyLunarCalendar-master`
- **Upstream/source:** README describes a Python lunar-calendar/Huangli project with solar terms, lunar conversion, Bazi, zodiac, five elements, taboos, and auspicious/inauspicious daily items.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; lunar/calendar Python modules should be inspected before any future use.
- **Format:** Python calendar/numerology library and reference implementation.
- **Sample:** README sample output includes lunar date, Bazi, solar terms, zodiac clash, five elements, NaYin, lucky-god directions, and daily suitability/taboo fields.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Optional future lunar-calendar/Bazi/five-element reference if the product later exposes birth-date-dependent explanations; not a core input for MVP-0/MVP-1 name quality.
- **Risks:** Calendar calculations and rule interpretations are service-dependent; README text displayed with mojibake in PowerShell; formulas and licensing need verification.

### 06_auxiliary

#### `Chinese-Word-Vectors-master`
- **Path:** `00_raw_repos/06_auxiliary/Chinese-Word-Vectors-master`
- **Upstream/source:** README_zh describes a Chinese word-vector project with many pretrained embedding variants and the CA8 analogy/evaluation dataset.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README_zh.md`; model/vector files or download references require separate inspection before any use.
- **Format:** NLP embedding resources and documentation, not name-specific records.
- **Sample:** README states vectors are text formatted with a first line containing vocabulary count and vector dimension, followed by token/vector rows.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Possible future semantic-similarity research aid; do not treat embeddings as explainable or core newborn-name quality data.
- **Risks:** Large model artifacts may be absent or external; embeddings are opaque and corpus-dependent; license and intended-use constraints need review.

#### `chronos-master`
- **Path:** `00_raw_repos/06_auxiliary/chronos-master`
- **Upstream/source:** README describes a Go Chinese calendar library for solar/lunar conversion, solar terms, Gan-Zhi, zodiac, constellations, and Eight Characters/Five Elements analysis.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `README_CN.md`; `calendar.go`; `lunar.go`; `solar.go`; `eight_char.go`; `wuxing_data.go`; `zodiac/`; `term/`; `bazi/`.
- **Format:** Go calendar/numerology library code and static calculation data.
- **Sample:** README sample accesses lunar data, zodiac, constellation, Four Pillars, Five Elements, and NaYin from a parsed solar time.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Optional future calendar service reference; not a core naming source.
- **Risks:** Library behavior and calculation boundaries must be pinned if used; not empirical name data; license and dependency chain need review.

#### `hanzi-writer-master`
- **Path:** `00_raw_repos/06_auxiliary/hanzi-writer-master`
- **Upstream/source:** README describes a JavaScript library for Chinese character stroke-order animations and practice quizzes; data derives from Make Me a Hanzi with tweaks.
- **License:** README says the library is MIT; underlying stroke data comes from Make Me a Hanzi/Arphic Public License.
- **Important files:** `README.md`; `src/`; `demo/`; `package.json`; `LICENSE`; `COPYING.md`.
- **Format:** JavaScript library code; stroke-order data is referenced as a separate Hanzi Writer Data repository, not clearly bundled here.
- **Sample:** README states it supports simplified and traditional characters and points to derived character SVG/stroke-order data.
- **Naming Value:** Auxiliary
- **Data Quality:** Reference Only
- **Recommended use:** Optional display/education support for stroke animation after name candidates are selected.
- **Risks:** This repo is primarily a UI/library dependency; bundled data coverage must be confirmed separately; data license differs from code license.

#### `unicode_unihan`
- **Path:** `00_raw_repos/06_auxiliary/unicode_unihan`
- **Upstream/source:** Local folder contains Unicode Unihan archive material.
- **License:** Unicode data terms must be reviewed before extracting or redistributing.
- **Important files:** `Unihan.zip`.
- **Format:** Compressed Unicode Unihan data archive.
- **Sample:** Immediate child listing contains `Unihan.zip`.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Future Hanzi metadata support, such as Unicode codepoint properties, readings, variants, or dictionary indexes after archive extraction and field selection.
- **Risks:** Archive requires extraction and schema filtering; Unihan is broad character metadata, not name-quality data; license and version provenance must be recorded.

### 07_github_supplement

#### `johnwu1114-chinese-name`
- **Path:** `00_raw_repos/07_github_supplement/johnwu1114-chinese-name`
- **Upstream/source:** README describes a newborn-name program using Zhouyi character strokes/five elements, zodiac surname rules, 81 numerology, and Sancai/Wuxing rules.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `ChineseCharacters.json`; `EightyOne.json`; `Sancai.json`; `1_rat.json` through `12_pig.json`; `index.js`; `index.html`.
- **Format:** JavaScript app plus JSON rule tables for characters, zodiac, 81 numerology, and Sancai.
- **Sample:** Top-level files include zodiac JSON files for rat through pig, `EightyOne.json`, and `Sancai.json`.
- **Naming Value:** Deferred
- **Data Quality:** Needs Cleaning
- **Recommended use:** Optional future reference for traditional naming-rule experiments; not a core source for MVP-0/MVP-1 empirical quality.
- **Risks:** Rule tables are culturally/metaphysically specific and need provenance checks; app logic must not be imported wholesale without product decision and license review.

#### `NiuTrans-Classical-Modern`
- **Path:** `00_raw_repos/07_github_supplement/NiuTrans-Classical-Modern`
- **Upstream/source:** Local directory appears to contain only `.git` in this sample; content is not available in the working tree.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `.git` only observed with `Get-ChildItem -Force`.
- **Format:** Empty or unmaterialized repository working tree.
- **Sample:** No data files observed in the sampled working tree.
- **Naming Value:** Deferred
- **Data Quality:** Unusable
- **Recommended use:** Do not use until working-tree contents are restored or the archive/alternate directory is inspected.
- **Risks:** No usable files visible; may duplicate `NiuTrans-Classical-Modern-main.zip` or the bilingual directory.

#### `NiuTrans-Classical-Modern-bilingual`
- **Path:** `00_raw_repos/07_github_supplement/NiuTrans-Classical-Modern-bilingual`
- **Upstream/source:** Local top-level folders are classical Chinese works, likely a classical-modern aligned or bilingual corpus subset.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** Top-level sampled folders: `中庸`, `大学章句集注`, `孟子`, `论语`.
- **Format:** Directory corpus by classical text/work; file-level format not inspected in this task.
- **Sample:** Immediate children are four canonical-text folders, suggesting classical-modern parallel or explanatory material.
- **Naming Value:** Deferred
- **Data Quality:** Needs Cleaning
- **Recommended use:** Possible future cultural/explanation reference if aligned text is useful; not a core name-quality source.
- **Risks:** File-level schema, license, and overlap with other classical corpora are unresolved; content may be translation corpus rather than name data.

#### `rime-wubi`
- **Path:** `00_raw_repos/07_github_supplement/rime-wubi`
- **Upstream/source:** Rime Wubi input-method repository with Wubi dictionaries and schemas.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `wubi86.dict.yaml`; `wubi86.schema.yaml`; `wubi_pinyin.schema.yaml`; `wubi_trad.schema.yaml`; `AUTHORS`; `LICENSE`.
- **Format:** YAML Rime input-method schemas and dictionaries.
- **Sample:** Top-level files include Wubi 86 dictionary/schema files and pinyin/traditional variants.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Optional future support for shape/input-code metadata, deduplication, or search affordances; not a naming core.
- **Risks:** Input-method dictionaries are optimized for typing, not character eligibility or name quality; dictionary format and license need review.

#### `rime-wubi-86-single`
- **Path:** `00_raw_repos/07_github_supplement/rime-wubi-86-single`
- **Upstream/source:** Rime Wubi 86 single-character input-method repository with dictionary/schema files and trimming scripts.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `wubi86.dict.yaml`; `wubi86.dict.yaml.backup`; `wubi86_single.py`; `trim.py`; `pinyin_simp.dict.yaml`; `*.schema.yaml`.
- **Format:** YAML Rime dictionaries/schemas plus Python helper scripts.
- **Sample:** Top-level files include single-character Wubi dictionary material and pinyin simplified dictionary material.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Optional future character lookup/input-code support after parsing and filtering.
- **Risks:** Single-character input coverage is not equivalent to modern name suitability; duplicates/backups and generated files need cleanup.

#### `shuowenjiezi-shuowen`
- **Path:** `00_raw_repos/07_github_supplement/shuowenjiezi-shuowen`
- **Upstream/source:** README describes data for the Shuowen Jiezi website and points to format/contribution documentation.
- **License:** README includes Apache License 2.0 text.
- **Important files:** `README.md`; `LICENSE`; `data/`; `doc/`.
- **Format:** Shuowen-style character/etymology data and documentation; exact data schema should be inspected later.
- **Sample:** Top-level files include `data`, `doc`, `README.md`, and `LICENSE`.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Character etymology/explanation support after name candidates pass modern name filters.
- **Risks:** Classical etymology can enrich explanations but should not override modern usage; data format and coverage need file-level QA.

#### `yht050511-gushiwen`
- **Path:** `00_raw_repos/07_github_supplement/yht050511-gushiwen`
- **Upstream/source:** README describes a crawled Gushiwen poetry database with 108,197 poems from gushiwen.cn, crawled on 2022-12-28.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `README.md`; `gushiwen.json.gz`; `gushiwen.sql.gz`; `translation_index.json`; `LICENSE`.
- **Format:** Compressed JSON and SQL dumps plus an index file.
- **Sample:** README lists fields `id`, `href`, `title`, `author`, `dynasty`, `content`, `sons`, and `links`.
- **Naming Value:** Auxiliary
- **Data Quality:** Needs Cleaning
- **Recommended use:** Cultural provenance and quote/source lookup after candidates are generated; not direct name generation.
- **Risks:** Crawled website content may have copyright/licensing and provenance risks; compressed dumps require extraction, dedupe, and excerpt-length controls.

#### `NiuTrans-Classical-Modern-main.zip`
- **Path:** `00_raw_repos/07_github_supplement/NiuTrans-Classical-Modern-main.zip`
- **Upstream/source:** Archive for a NiuTrans classical-modern corpus; not unpacked or deeply inspected in this task.
- **License:** Top-level pass only; inspect LICENSE or README in the file-level task.
- **Important files:** `NiuTrans-Classical-Modern-main.zip`
- **Format:** Archive as observed; contents intentionally not expanded during MVP-0 source sampling.
- **Sample:** Zip archive exists as an immediate child of `07_github_supplement`.
- **Naming Value:** Deferred
- **Data Quality:** Reference Only
- **Recommended use:** Keep as a future optional classical-modern translation/corpus reference only if provenance and contents are confirmed.
- **Risks:** May duplicate the empty/partial `NiuTrans-Classical-Modern` directory; archive contents, license, and structure remain unverified.
