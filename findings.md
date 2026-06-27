# Findings & Decisions

## Requirements
- Build the fourth attempt of a newborn naming app.
- Learn from prior failures: do not rely on cleaned knowledge bases, do not return tiny repetitive batches, avoid random-looking 200-300 character recombinations, avoid vague plans, and keep the MVP small.
- Work from `G:\AI coding\Codex\babyname`.
- Directly connect to real/raw data sources where possible.
- If local naming-related datasets are missing, fetch from GitHub and persist them locally.
- Ask questions promptly when requirements are unclear.

## Research Findings
- Workspace root currently contains `00_raw_repos` and is not itself a git repository.
- `00_raw_repos` already has categorized source folders: character base, pronunciation, culture, name bigdata, numerology, auxiliary, and GitHub supplements.
- Task 2 top-level inventory confirmed exactly these local raw categories: `01_char_base`, `02_pronunciation`, `03_culture`, `04_name_bigdata`, `05_numerology`, `06_auxiliary`, and `07_github_supplement`.
- Task 2 immediate child-source counts: `01_char_base` has 4 children, `02_pronunciation` has 3, `03_culture` has 1, `04_name_bigdata` has 2, `05_numerology` has 4, `06_auxiliary` has 4, and `07_github_supplement` has 8.
- Task 2 observed file-type top-level children: `01_char_base/通用规范汉字表.pdf` is a PDF file, and `07_github_supplement/NiuTrans-Classical-Modern-main.zip` is an archive file; other immediate children observed in this pass are directories.
- Task 2 `04_name_bigdata` immediate children are `Chinese-Names-Corpus-master` and `ChineseNames-main`; both appear name-data-related and should be treated as separate sources until file-level inspection confirms overlap, provenance, and license.
- Task 2 observed potentially overlapping or ambiguous NiuTrans sources under `07_github_supplement`: `NiuTrans-Classical-Modern`, `NiuTrans-Classical-Modern-bilingual`, and `NiuTrans-Classical-Modern-main.zip`. File-level inspection should determine whether the archive duplicates one of the directories and whether the bilingual directory is a distinct dataset.
- Local sources visible so far include Chinese character dictionaries, pinyin data, poetry/classical text data, numerology/name-rule data, and auxiliary Hanzi/Unihan/Wubi resources.
- A GitHub-supplement folder includes `johnwu1114-chinese-name`, `shuowenjiezi-shuowen`, `yht050511-gushiwen`, Wubi repos, and classical-modern corpora.
- The name bigdata folder includes `Chinese-Names-Corpus-master` with 120W Chinese name corpus files, gender-tagged name corpus, 25W ancient names, 1k family names, idiom corpus, and Excel naming tools.
- The name bigdata folder includes `ChineseNames-main`, an R package with CSV files for family names, given names, population, top names by province/year, and top characters by year.
- `Chinese-Names-Corpus-master\Chinese_Names_Corpus\Chinese_Names_Corpus（120W）.txt` begins with a source marker then one full name per line, including real-looking names such as two-character and three-character full names. It is a cleaned corpus but still documents possible bad cases.
- `ChineseNames-main\data-csv\givenname.csv` is structured CSV with columns for character, pinyin, stroke count, male/female counts, gender tendency, cohort frequencies, ppm, uniqueness, corpus ppm, valence, warmth, and competence.
- `ChineseNames` README says its source is nationwide frequency statistics from the National Citizen Identity Information Center through Beijing Meiming Science and Technology Company, covering about 1.2B Han Chinese population born 1930-2008 and alive in 2008, but the license is GPL-3 plus CC BY-NC-SA for non-commercial use with citation.
- Some README text from Chinese-source repos displays mojibake in PowerShell's default decoding, so later ingestion should explicitly handle encoding instead of trusting terminal display.
- `Chinese-Names-Corpus-master\Chinese_Names_Corpus\Chinese_Names_Corpus_Gender（120W）.txt` has `dict,sex` rows with full given-name candidates and gender labels such as 男/女/未知.
- `Ancient_Names_Corpus（25W）.txt` includes historical/ancient full names but also includes multi-ethnic/transliterated long names, so it is not safe as a direct newborn candidate source without filtering.
- `ChineseNames-main\data-csv\familyname.csv` provides structured surname statistics with surname, compound flag, pinyin initial, count, ppm, and uniqueness.
- `ChineseNames-main\data-csv\top1000name.prov.csv` provides top given names by province with male/female counts and regional counts; examples include common single-character and two-character given names.
- Initial MVP candidate: use real-name corpora as a pattern/reference filter, use `ChineseNames` statistics for popularity/gender/positive-character scoring, and use classical text only for provenance snippets after a candidate passes name-likeness filters.
- Task 3 sampled `ChineseNames-main` CSV files with UTF-8 decoding: `familyname.csv` exposes surname, compound flag, count/ppm, and uniqueness; `givenname.csv` exposes character-level pinyin, strokes, gender counts/tendency, cohort ppm, uniqueness, corpus ppm, valence, warmth, and competence; `top1000name.prov.csv` exposes name, gender counts, and province-level counts.
- Task 3 confirms `ChineseNames-main` is the strongest structured core source for MVP-0 data-source documentation because it directly maps to surname, given-name character, gender tendency, frequency, uniqueness, and positive impression fields.
- Task 3 sampled `Chinese-Names-Corpus-master` TXT files with UTF-8 decoding: the 120W corpus has preface lines followed by one full-name candidate per line; the gender corpus has a visible `dict,sex` header; the ancient corpus includes long and transliterated historical names.
- Task 3 confirms `Chinese-Names-Corpus-master` is useful as a name-likeness and gender-hint reference, but it needs cleaning and should not be treated as sole authority for newborn naming.
- Task 3 notes terminal encoding/display remains a risk for Chinese filenames and labels; documentation should use verified UTF-8 content and normal Chinese examples instead of copying mojibake.
- Task 4 sampled `chinese-xinhua-master/README.md`: it describes a Chinese Xinhua dictionary database/API with idioms, Hanzi, words, ci, and xiehouyu, including JSON examples with pinyin, explanation, derivation, and examples. It is useful for explanation/display support, but broader than naming and needs schema/license review.
- Task 4 sampled `makemeahanzi-master/dictionary.txt`: it is line-delimited JSON with fields such as `character`, `definition`, `pinyin`, `decomposition`, `radical`, and `matches`. Early rows include Kangxi/radical-like components and empty pinyin arrays, so future ingestion must filter ordinary name-eligible Hanzi.
- Task 4 sampled `makemeahanzi-master/svgs`: SVG filenames are numeric ids such as `11904.svg`, `11912.svg`, `11914.svg`, `11916.svg`, and `11917.svg`; future use requires mapping ids back to characters.
- Task 4 confirmed `00_raw_repos/01_char_base/通用规范汉字表.pdf` exists and is 100,606,660 bytes. Treat it as a core reference for standard-character scope, not a direct ingest source until PDF extraction is QA'd.
- Task 4 sampled `pinyin-data-master/pinyin.txt`: it is direct mapping text from Unicode code point to one or more pinyin readings, e.g. `U+3007: líng,yuán,xīng  # 〇`. It is structured enough for direct ingest, but polyphonic readings and tone-mark conversion need downstream rules.
- Task 4 sampled `python-pinyin-master/README.rst`: it is a Python pinyin conversion library/tool (`pypinyin`) with MIT license, phrase-aware matching, polyphonic support, traditional support, zhuyin, Wade-Giles, and multiple styles. It should be documented as a possible tool/reference, not a raw dataset.
- Task 4 sampled `dieghv-master/dictionary.tsv`: it has traditional phonology/dialect columns such as `韻母`, `聲母`, `聲調`, `字頭`, `異體`, `安澄饒揭潮`, and `附加語音特徵`. Sparse rows inherit context, so it needs cleaning and domain-specific interpretation.
- Task 4 sampled `chinese-poetry-master` JSON files: `诗经/shijing.json` uses title/chapter/section/content arrays; `楚辞/chuci.json` includes title/section/author/content; `论语/lunyu.json` uses chapter/paragraphs. This is cultural provenance text, not a name database.
- Task 4 notes a recurring encoding risk: PowerShell display and patch matching can show or preserve mojibake for Chinese paths/examples unless files are read and written explicitly as UTF-8.
- Task 4 notes library-code risk: using `python-pinyin-master` later would add dependency/version behavior, so MVP-0 should only document it unless a future task approves tool integration.
- Task 5 sampled `05_numerology`: immediate children are `bazi-master`, `excavator-master`, `fate-main`, and `pyLunarCalendar-master`.
- Task 5 found `bazi-master` is a Python Bazi/Ganzhi/zodiac/five-elements rule project with scripts such as `bazi.py`, `ganzhi.py`, `shengxiao.py`, and `datas.py`; it is a future optional numerology reference, not MVP-0/MVP-1 core name-quality data.
- Task 5 found `fate-main` is a Go Bazi/five-elements/Sancai/Wuge/I Ching/zodiac/name-scoring algorithm engine with CLI and resource directories; it should remain deferred/reference-only because it is algorithmic and service-rule-dependent.
- Task 5 found `pyLunarCalendar-master` README examples include lunar date, Bazi, solar terms, zodiac clash, five elements, NaYin, lucky-god directions, and daily suitability/taboo fields; use only as optional future calendar explanation reference.
- Task 5 found `excavator-master` is closer to a Hanzi radical/pinyin/stroke extraction tool than a naming corpus; it may later support character metadata but needs cleaning and schema review.
- Task 5 sampled `06_auxiliary`: immediate children are `Chinese-Word-Vectors-master`, `chronos-master`, `hanzi-writer-master`, and `unicode_unihan`.
- Task 5 found `Chinese-Word-Vectors-master` documents pretrained Chinese embeddings and CA8 evaluation data; embeddings are deferred/reference-only because they are opaque NLP artifacts, not explainable core name-quality data.
- Task 5 found `chronos-master` is a Go Chinese calendar library for solar/lunar conversion, solar terms, Gan-Zhi, zodiac, constellations, and Eight Characters/Five Elements; it is deferred/reference-only for future calendar service ideas.
- Task 5 found `hanzi-writer-master` is a JavaScript stroke-order animation/practice library, with data derived from Make Me a Hanzi/Hanzi Writer Data; it is auxiliary/reference-only display support, not a data foundation.
- Task 5 found `unicode_unihan` contains `Unihan.zip`; it is auxiliary Hanzi metadata that requires extraction, license review, and schema filtering.
- Task 5 sampled `07_github_supplement`: children are `johnwu1114-chinese-name`, `NiuTrans-Classical-Modern`, `NiuTrans-Classical-Modern-bilingual`, `rime-wubi`, `rime-wubi-86-single`, `shuowenjiezi-shuowen`, `yht050511-gushiwen`, and `NiuTrans-Classical-Modern-main.zip`.
- Task 5 found `johnwu1114-chinese-name` contains traditional naming-rule JSON such as zodiac files, `EightyOne.json`, `Sancai.json`, and `ChineseCharacters.json`; keep deferred and clean before any optional rule experiment.
- Task 5 found `shuowenjiezi-shuowen` is Shuowen website data with `data/`, `doc/`, and Apache-2.0 license text; it is auxiliary etymology/explanation material requiring schema QA.
- Task 5 found `yht050511-gushiwen` is a crawled Gushiwen poetry database with compressed JSON/SQL and fields such as title, author, dynasty, content, and links; it is auxiliary provenance material with copyright/provenance and extraction risks.
- Task 5 found `rime-wubi` and `rime-wubi-86-single` are Rime Wubi input-method dictionaries/schemas; they may support optional input-code or shape metadata, but are not name-quality sources and need cleaning.
- Task 5 found `NiuTrans-Classical-Modern` has no visible working-tree content beyond `.git`, while `NiuTrans-Classical-Modern-bilingual` has classical text folders such as `中庸`, `大学章句集注`, `孟子`, and `论语`; NiuTrans material remains deferred until archive/directory contents and licenses are verified.

## GitHub Candidate Findings for Missing Sources
- Task 6 wrote `docs/data_sources/gap_backlog.md` and kept all external candidates as research-only notes; no GitHub candidates were downloaded or integrated.
- National full-name database: no stronger GitHub candidate found in the first pass than the local `ChineseNames` and `Chinese-Names-Corpus` sources. Treat this gap as partially covered locally, not solved.
- Duplicate-name/repeated-name data: `babyname/fate` has a document collecting province/national duplicate-name query portals and constraints, useful as a reference catalog rather than a static dataset.
- Duplicate-name scripts: `xu42/china-same-name` and `callmefeifei/baby-names` mention same-name lookup code or scraping ideas, but likely depend on external services and may be stale or unsuitable for automated integration.
- Historical-person database: `cbdb-project/cbdb_sqlite` is the strongest candidate. It provides the latest SQLite release path for the China Biographical Database and points to release metadata/checksums.
- Historical-person alternatives: `SimmerChan/corpus` references CBDB and a MySQL conversion script, useful as secondary context but not preferable to the official CBDB project.
- Name/courtesy-name fields: `weiwei-uvic/sanguo` documents fields such as `NameCN`, `LastName`, and `Zi`, but it is a Three Kingdoms-specific subset rather than a general historical name authority.
- Name/courtesy/posthumous separation remains a real gap: first-pass search did not find a single broad GitHub dataset that cleanly distinguishes 名、字、号、谥号 across Chinese history.
- The prior attempt repository could not be cloned locally during this session due to a GitHub connection timeout. Its detailed contents remain unverified in the local workspace.

## Technical Decisions
| Decision | Rationale |
|----------|-----------|
| Discovery first, implementation later | The user identified planning drift and premature complexity as previous failure modes. |
| Data foundation MVP comes before generator/UI | User selected option C, prioritizing source inventory, parsing, normalization, and queryability. |
| First deliverable is data catalog/spec docs, not a database | User selected documentation first so the raw-source landscape is clear before code. |
| Initial source catalog covers local `00_raw_repos` plus a missing-source candidate backlog | User selected local-only inventory first, then chose to include GitHub candidates for missing sources. |
| Source catalog should reach field-spec granularity | User selected key-file inventory plus normalized field definitions and future ingestion rules. |
| Source catalog should grade both naming value and data quality | User selected a two-dimensional grading scheme to avoid conflating usefulness with cleanliness. |
| GitHub gap search is research-only for MVP-0 | Candidate sources should be listed with rationale and risk, but not downloaded or integrated until separately approved. |

## Issues Encountered
| Issue | Resolution |
|-------|------------|
| Root has no `.git` directory | Log it; later decide whether to initialize a new repo or clone/build app under a subdirectory. |
| Local `git clone` of the prior attempt failed due to GitHub connection timeout | Use GitHub web/raw reads for now; do not repeat the same failed network action. |
| Task 6 subagent hit usage limit | Continued Task 6 inline in the current session without changing scope. |

## Resources
- Local workspace: `G:\AI coding\Codex\babyname`
- Raw data root: `G:\AI coding\Codex\babyname\00_raw_repos`
- Prior attempt reference: `https://github.com/Sherlocksemy/babyname.git`
- Prior attempt raw files still need verification after GitHub access is stable.
- GitHub candidate: `https://github.com/babyname/fate/blob/main/docs/chinese_name_query.md`
- GitHub candidate: `https://github.com/xu42/china-same-name`
- GitHub candidate: `https://github.com/callmefeifei/baby-names`
- GitHub candidate: `https://github.com/cbdb-project/cbdb_sqlite`
- GitHub candidate: `https://github.com/SimmerChan/corpus`
- GitHub candidate: `https://github.com/weiwei-uvic/sanguo/blob/main/README.md`

## Visual/Browser Findings
- None yet.
