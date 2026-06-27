import assert from "node:assert/strict";
import { findCitation, buildCitationIndex } from "../citation.js";

const citations = [
  {
    type: "poetry",
    source: "诗经",
    title: "诗经 / 周南 / 关雎",
    text: "关关雎鸠，在河之洲。窈窕淑女，君子好逑。",
    sourcePath: "00_raw_repos/03_culture/chinese-poetry-master/诗经/shijing.json",
  },
  {
    type: "poetry",
    source: "宋词",
    title: "宋词 / 清平乐",
    text: "清风明月无人管，并作南楼一味凉。",
    sourcePath: "00_raw_repos/03_culture/chinese-poetry-master/宋词/ci.song.0.json",
  },
  {
    type: "idiom",
    source: "成语语料",
    title: "安之若素",
    text: "安之若素",
    sourcePath: "00_raw_repos/04_name_bigdata/Chinese-Names-Corpus-master/Chinese_Dict_Corpus/ChengYu_Corpus（5W）.txt",
  },
];

const exact = findCitation("清风", citations, "poetry");
assert.equal(exact?.match, "清风");
assert.equal(exact?.matchLevel, "exact");
assert.equal(exact?.source, "宋词");

const bothChars = findCitation("清明", citations, "poetry");
assert.equal(bothChars, null);

const loose = findCitation("清明", citations, "poetry", { allowLoose: true });
assert.equal(loose?.match, "清明");
assert.equal(loose?.matchLevel, "both-chars");

const singleCharOnly = findCitation("洲安", citations, "poetry");
assert.equal(singleCharOnly, null);

const preferredIdiom = findCitation("安之", citations, "idiom");
assert.equal(preferredIdiom?.type, "idiom");
assert.match(preferredIdiom?.sourcePath, /ChengYu_Corpus/);

const index = buildCitationIndex(citations);
const indexed = findCitation("清风", index, "poetry");
assert.equal(indexed?.matchLevel, "exact");
assert.equal(indexed?.source, "宋词");
assert.equal(findCitation("清明", index, "poetry"), null);

console.log("citation matcher tests passed");
