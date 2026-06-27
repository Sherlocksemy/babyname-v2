import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildCitationIndex } from "../citation.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../..");

const paths = {
  family: path.join(root, "00_raw_repos/04_name_bigdata/ChineseNames-main/data-csv/familyname.csv"),
  given: path.join(root, "00_raw_repos/04_name_bigdata/ChineseNames-main/data-csv/givenname.csv"),
  corpusGender: path.join(
    root,
    "00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Names_Corpus/Chinese_Names_Corpus_Gender（120W）.txt",
  ),
  cultureRoot: path.join(root, "00_raw_repos/03_culture/chinese-poetry-master"),
  chengyu: path.join(
    root,
    "00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Dict_Corpus/ChengYu_Corpus（5W）.txt",
  ),
  cbdb: path.join(root, "data/raw_backup/04_name_bigdata/cbdb_extracted.json"),
  output: path.join(root, "quick-app/data/names.json"),
};

const sourcePaths = {
  shijing: "00_raw_repos/03_culture/chinese-poetry-master/诗经/shijing.json",
  chuci: "00_raw_repos/03_culture/chinese-poetry-master/楚辞/chuci.json",
  lunyu: "00_raw_repos/03_culture/chinese-poetry-master/论语/lunyu.json",
  yuanqu: "00_raw_repos/03_culture/chinese-poetry-master/元曲/yuanqu.json",
  chengyu: "00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Dict_Corpus/ChengYu_Corpus（5W）.txt",
};

function parseCsvLine(line) {
  const out = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const c = line[i];
    if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) {
      out.push(current);
      current = "";
    } else current += c;
  }
  out.push(current);
  return out;
}

function readCsv(file) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean);
  const headers = parseCsvLine(lines[0].replace(/^\uFEFF/, ""));
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    return Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""]));
  });
}

function number(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function cleanText(text) {
  return String(text || "").replace(/\s+/g, "").trim();
}

function loadFamilies() {
  return readCsv(paths.family)
    .filter((row) => row.surname && row.surname.length <= 2)
    .slice(0, 500)
    .map((row) => ({
      surname: row.surname,
      compound: row.compound === "1",
      ppm: number(row["ppm.1930_2008"]),
      uniqueness: number(row["surname.uniqueness"]),
    }));
}

function loadCharacters() {
  return readCsv(paths.given)
    .filter((row) => row.character && row.character.length === 1)
    .filter((row) => number(row["name.valence"]) >= 3.1)
    .filter((row) => number(row["name.ppm"]) >= 0.2)
    .map((row) => ({
      char: row.character,
      pinyin: row.pinyin,
      strokes: number(row.bihua),
      gender: number(row["name.gender"]),
      ppm: number(row["name.ppm"]),
      uniqueness: number(row["name.uniqueness"]),
      valence: number(row["name.valence"]),
      warmth: number(row["name.warmth"]),
      competence: number(row["name.competence"]),
    }))
    .sort((a, b) => b.valence - a.valence || b.ppm - a.ppm)
    .slice(0, 1200);
}

function loadStrokeMap(characters) {
  const strokes = Object.fromEntries(characters.map((char) => [char.char, char.strokes]));
  Object.assign(strokes, {
    王: 4,
    李: 7,
    张: 11,
    刘: 15,
    陈: 16,
    杨: 13,
    黄: 12,
    赵: 14,
    吴: 7,
    周: 8,
    徐: 10,
    孙: 10,
    马: 10,
    朱: 6,
    胡: 11,
    林: 8,
    郭: 15,
    何: 7,
    高: 10,
    罗: 20,
  });
  return strokes;
}

function loadCorpusGivenNames(limit = 25000) {
  const text = fs.readFileSync(paths.corpusGender, "utf8");
  const names = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("By@") || /^\d{4}/.test(line) || line === "dict,sex") continue;
    const [name, sexRaw = "未知"] = line.split(",");
    if (!name || name.length < 1 || name.length > 2) continue;
    if (!/^[\u4e00-\u9fff]+$/.test(name)) continue;
    names.push({ name, sex: sexRaw });
    if (names.length >= limit) break;
  }
  return names;
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8").replace(/^\uFEFF/, ""));
}

function pushCultureRecords(records, items, source, sourcePath, limit = 4000) {
  let added = 0;
  for (const item of items) {
    const lines = item.content || item.paragraphs || [];
    const title = [source, item.chapter, item.section, item.rhythmic, item.title].filter(Boolean).join(" / ");
    for (const line of lines) {
      const text = cleanText(line);
      if (text.length < 8) continue;
      records.push({
        type: "poetry",
        source,
        title,
        author: item.author || "佚名",
        text,
        sourcePath,
      });
      added += 1;
      if (added >= limit) return;
    }
  }
}

function listJsonFiles(dir, prefix, limit) {
  return fs
    .readdirSync(dir)
    .filter((file) => file.startsWith(prefix) && file.endsWith(".json"))
    .sort((a, b) => number(a.match(/\d+/)?.[0]) - number(b.match(/\d+/)?.[0]))
    .slice(0, limit)
    .map((file) => path.join(dir, file));
}

function pushJsonFileRecords(records, file, source, relativePath, limit) {
  pushCultureRecords(records, JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "")), source, relativePath, limit);
}

function loadCitations() {
  const records = [];
  pushCultureRecords(records, readJson(sourcePaths.shijing), "诗经", sourcePaths.shijing, 2000);
  pushCultureRecords(records, readJson(sourcePaths.chuci), "楚辞", sourcePaths.chuci, 2000);
  pushCultureRecords(records, readJson(sourcePaths.lunyu), "论语", sourcePaths.lunyu, 2000);
  pushCultureRecords(records, readJson(sourcePaths.yuanqu), "元曲", sourcePaths.yuanqu, 5000);

  for (const file of listJsonFiles(path.join(paths.cultureRoot, "全唐诗"), "poet.tang.", 30)) {
    pushJsonFileRecords(records, file, "全唐诗", path.relative(root, file).replaceAll("\\", "/"), 500);
  }
  for (const file of listJsonFiles(path.join(paths.cultureRoot, "宋词"), "ci.song.", 25)) {
    pushJsonFileRecords(records, file, "宋词", path.relative(root, file).replaceAll("\\", "/"), 500);
  }

  let idioms = 0;
  for (const raw of fs.readFileSync(paths.chengyu, "utf8").split(/\r?\n/)) {
    const text = cleanText(raw);
    if (!text || text.startsWith("By@") || /^\d{4}/.test(text)) continue;
    if (!/^[\u4e00-\u9fff]{4,8}$/.test(text)) continue;
    records.push({
      type: "idiom",
      source: "成语语料",
      title: text,
      author: "",
      text,
      sourcePath: sourcePaths.chengyu,
    });
    idioms += 1;
    if (idioms >= 12000) break;
  }
  return records;
}

function loadHistoricalNames() {
  const cbdb = JSON.parse(fs.readFileSync(paths.cbdb, "utf8"));
  const records = [];
  const seen = new Set();
  for (const entry of cbdb.top_names_2char) {
    const given = entry.name;
    const full = entry.surname + given;
    if (seen.has(given)) continue;
    seen.add(given);

    let dynasty = "";
    if (entry.birth && entry.birth > 0) {
      if (entry.birth < 221) dynasty = "秦汉前";
      else if (entry.birth < 589) dynasty = "魏晋南北朝";
      else if (entry.birth < 907) dynasty = "隋唐";
      else if (entry.birth < 960) dynasty = "五代";
      else if (entry.birth < 1279) dynasty = "宋";
      else if (entry.birth < 1368) dynasty = "元";
      else if (entry.birth < 1644) dynasty = "明";
      else if (entry.birth < 1912) dynasty = "清";
      else dynasty = "近现代";
    }

    records.push({
      type: "historical",
      source: dynasty ? `CBDB（${dynasty}）` : "CBDB历史人物",
      title: full,
      author: "",
      text: `${full}（${dynasty ? dynasty + "\u00b7" : ""}${given}）`,
    });
  }
  return { cbdb, historicalRecords: records };
}

const characters = loadCharacters();
const citations = loadCitations();
const data = {
  meta: {
    builtAt: new Date().toISOString(),
    sources: [
      "00_raw_repos/04_name_bigdata/ChineseNames-main/data-csv/familyname.csv",
      "00_raw_repos/04_name_bigdata/ChineseNames-main/data-csv/givenname.csv",
      "00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Names_Corpus_Gender（120W）.txt",
      "00_raw_repos/03_culture/chinese-poetry-master/诗经",
      "00_raw_repos/03_culture/chinese-poetry-master/楚辞",
      "00_raw_repos/03_culture/chinese-poetry-master/论语",
      "00_raw_repos/03_culture/chinese-poetry-master/全唐诗",
      "00_raw_repos/03_culture/chinese-poetry-master/宋词",
      "00_raw_repos/03_culture/chinese-poetry-master/元曲",
      "00_raw_repos/05_numerology/fate-main/internal/wuge/wuge.go",
      "00_raw_repos/06_auxiliary/chronos-master",
      "00_raw_repos/04_name_bigdata/cbdb_sqlite-master/cbdb_20260620.sqlite3",
    ],
    note: "本地演示数据；八字、三才五格属于传统民俗参考，不构成医学、法律或人生决策建议。",
  },
  families: loadFamilies(),
  characters,
  strokes: loadStrokeMap(characters),
  corpusGivenNames: loadCorpusGivenNames(),
  citations,
};
// ---- CBDB historical name integration ----
const { cbdb, historicalRecords } = loadHistoricalNames();
data.citations.push(...historicalRecords);

// Merge historical character stats into character pool
const histStats = cbdb.char_stats || {};
for (const char of data.characters) {
  const h = histStats[char.char];
  if (h) {
    char.historicalFreq = h.freq;
    char.historicalGenderBias = h.gender_bias;
  } else {
    char.historicalFreq = 0;
    char.historicalGenderBias = 0;
  }
}

// Store historical notable pairs for detail display
data.historicalNotablePairs = cbdb.notable_pairs || [];
data.historicalSourceNote = "CBDB（中国历代人物传记资料库·Harvard University）";

data.citationIndex = buildCitationIndex(data.citations);

fs.mkdirSync(path.dirname(paths.output), { recursive: true });
fs.writeFileSync(paths.output, JSON.stringify(data, null, 2), "utf8");
console.log(`Wrote ${paths.output}`);
console.log(`${data.families.length} surnames, ${data.characters.length} characters, ${data.corpusGivenNames.length} corpus names, ${data.citations.length} citations`);
