# Citation Enhancement Design

## Goal
Enhance the quick baby-name app with poetry and idiom citations while keeping name generation grounded in existing name statistics.

## Scope
- Add local cultural sources to the generated JSON dataset:
  - `chinese-poetry-master/诗经/shijing.json`
  - `chinese-poetry-master/楚辞/chuci.json`
  - `chinese-poetry-master/论语/lunyu.json`
  - `Chinese-Names-Corpus-master/Chinese_Dict_Corpus/ChengYu_Corpus（5W）.txt`
- Add source-backed citation matching for generated two-character given names and individual characters.
- Add a source preference control: any, poetry, idiom.
- Show citation type, title/source, excerpt, matched term, and local source path on each result card.

## Non-Scope
- No bazi, mingge, fortune, Sancai, or Wuge in this iteration.
- No external downloads.
- No backend/database.

## Verification
- Dataset contains citation records with source paths.
- A test verifies citation matching can find exact and character-level matches.
- App loads and returns generated names with citation sections when available.
