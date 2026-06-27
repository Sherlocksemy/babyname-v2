# Baby Name Data Field Specification

## Principles
- Preserve raw source fields when they are meaningful.
- Use normalized fields to make future ingestion consistent.
- Do not force every source into one universal table.
- Keep license and provenance fields attached to every future record.

## Source Metadata Fields

## Person And Full-Name Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `full_name` | Complete observed or generated Chinese full name. | `Chinese-Names-Corpus-master` full-name corpus; future candidate records. | `王安` |
| `gender_hint` | Source-derived gender tendency or label; use as a hint, not a hard rule. | `ChineseNames-main/data-csv/givenname.csv` `name.gender`; `Chinese-Names-Corpus-master` gender file `sex`. | `male` |

## Surname Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `surname` | Family name portion of a full name. | `ChineseNames-main/data-csv/familyname.csv` `surname`; future parser output from full-name corpora. | `王` |
| `surname_compound` | Whether the surname is compound/multi-character. Store as boolean or source-normalized 0/1. | `ChineseNames-main/data-csv/familyname.csv` `compound`. | `false` |

## Given-Name Character Statistic Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `given_name` | Given-name portion, either a complete given name or a single character statistic depending on table grain. | `ChineseNames-main/data-csv/givenname.csv` `character`; `ChineseNames-main/data-csv/top1000name.prov.csv` `name`; parsed corpus names. | `安` |
| `frequency_ppm` | Frequency per million for a surname, given-name character, or name record at the source grain. | `ppm.1930_2008`, `name.ppm`, cohort ppm fields, or derived regional ppm. | `12.345` |
| `name_uniqueness` | Source uniqueness score for surname or given-name character/name. Higher/lower direction must be documented per source before scoring. | `surname.uniqueness`, `name.uniqueness`, `corpus.uniqueness`. | `5.432` |
| `name_valence` | Positive impression/valence rating from source statistics. | `ChineseNames-main/data-csv/givenname.csv` `name.valence`. | `3.7500` |

## Pronunciation Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `pinyin` | Normalized pinyin syllable without tone number; tone marks may be preserved in source-specific raw fields. | `pinyin-data-master/pinyin.txt`; `ChineseNames-main/data-csv/givenname.csv` `pinyin`; future `pypinyin` output. | `an` |
| `pinyin_tone` | Numeric-tone pinyin form for sorting, matching, and display variants. | Derived from `pinyin-data-master/pinyin.txt` tone-mark readings or future conversion-library output. | `an1` |

## Cultural Provenance Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `source_text_title` | Title or chapter/work name for a cultural provenance snippet. | `chinese-poetry-master/诗经/shijing.json` `title`; `楚辞/chuci.json` `title`; `论语/lunyu.json` `chapter`. | `诗经` |
| `source_text_excerpt` | Short source-text excerpt used to explain a name or character association. | `chinese-poetry-master` `content` or `paragraphs` arrays. | `关关雎鸠，在河之洲。` |
| `source_text_author` | Author attribution when the source provides one; otherwise use an agreed conventional value. | `chinese-poetry-master/楚辞/chuci.json` `author`; inferred/conventional attribution for anonymous classics. | `佚名` |

## Character Dictionary And Shape Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `hanzi` | Single Hanzi character at character-level grain. | `ChineseNames-main/data-csv/givenname.csv` `character`; `makemeahanzi-master/dictionary.txt` `character`; future extracted standard-character list. | `安` |
| `stroke_count` | Stroke count for a Hanzi character when available or derived. | `ChineseNames-main/data-csv/givenname.csv` `bihua`; future character dictionary sources. | `6` |
| `radical` | Radical/component label for explanation or filtering. | `makemeahanzi-master/dictionary.txt` `radical`; future character dictionary sources. | `宀` |

## Calendar And Numerology Fields

| Normalized field | Meaning | Primary source examples | Example |
|------------------|---------|-------------------------|---------|
| `calendar_system` | Calendar system or conversion context used by a source-specific calculation. Keep it source-scoped and optional. | `pyLunarCalendar-master` lunar conversion output; `chronos-master` solar/lunar conversion APIs; `fate-main` birth-time inputs. | `lunar` |
| `wuxing` | Five-elements label or source-derived element association. Store as a reference/explanation field, not a core name-quality score. | `fate-main` five-elements rules; `chronos-master` Eight Characters/Five Elements output; `johnwu1114-chinese-name` rule JSON. | `wood` |
| `zodiac` | Zodiac animal or zodiac-rule context when a source explicitly derives it from a date/year. | `pyLunarCalendar-master` zodiac output; `chronos-master` zodiac APIs; `johnwu1114-chinese-name` zodiac JSON files. | `dragon` |
| `reference_only_reason` | Short reason a calendar, numerology, NLP, or supplemental source should be kept out of direct MVP scoring/ingest. | Numerology libraries, word-vector models, service-dependent scripts, archives, or crawled corpora documented as reference-only. | `service-dependent script` |

## Quality And License Fields
