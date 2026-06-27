# Quick Baby Name App Design

## Goal
Build a quick usable local single-page baby-name app from existing local data sources.

## Scope
- One local web app.
- Inputs: surname, gender tendency, style, result count.
- Output: candidate names with pinyin, source tags, gender tendency, popularity/uniqueness hints, and character quality hints.
- Data sources:
  - `00_raw_repos/04_name_bigdata/ChineseNames-main/data-csv/givenname.csv`
  - `00_raw_repos/04_name_bigdata/ChineseNames-main/data-csv/familyname.csv`
  - `00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Names_Corpus/Chinese_Names_Corpus_Gender（120W）.txt`

## Non-Scope
- No backend API.
- No database.
- No account system.
- No bazi, Sancai, Wuge, or fortune scoring.
- No external data download.

## Implementation Shape
- Create `quick-app/`.
- Generate a compact local JSON dataset from existing local files.
- Build `quick-app/index.html`, `quick-app/styles.css`, and `quick-app/app.js`.
- Serve with a simple local static server.

## UX Direction
The UI is a refined workbench, not a landing page. First screen is the actual naming tool. Use a restrained editorial aesthetic with high-density but readable controls, visible source tags, and result cards optimized for comparing names.

## Verification
- Generated dataset exists and contains usable characters/name-corpus samples.
- App can run from a local static server.
- Browser loads without console-blocking missing assets.
- Generating names returns varied full names and shows source-backed metadata.
