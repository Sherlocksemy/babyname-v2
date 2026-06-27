import assert from "node:assert/strict";
import { generateNames } from "../name-engine.js";

const characters = [
  { char: "茂", pinyin: "mao4", strokes: 11, gender: 0.9, ppm: 100, uniqueness: 4, valence: 4.5, warmth: 3.6, competence: 4.2 },
  { char: "冠", pinyin: "guan1", strokes: 9, gender: 0.9, ppm: 100, uniqueness: 4, valence: 4.4, warmth: 3.4, competence: 4.5 },
  { char: "景", pinyin: "jing3", strokes: 12, gender: 0.5, ppm: 80, uniqueness: 4, valence: 4.3, warmth: 3.7, competence: 4.1 },
  { char: "宸", pinyin: "chen2", strokes: 10, gender: 0.6, ppm: 80, uniqueness: 4, valence: 4.2, warmth: 3.5, competence: 4.1 },
  { char: "朗", pinyin: "lang3", strokes: 11, gender: 0.6, ppm: 80, uniqueness: 4, valence: 4.1, warmth: 3.8, competence: 4.0 },
  { char: "言", pinyin: "yan2", strokes: 7, gender: 0.1, ppm: 80, uniqueness: 4, valence: 4.0, warmth: 3.6, competence: 3.9 },
  { char: "修", pinyin: "xiu1", strokes: 10, gender: 0.7, ppm: 80, uniqueness: 4, valence: 4.0, warmth: 3.5, competence: 4.0 },
  { char: "远", pinyin: "yuan3", strokes: 17, gender: 0.7, ppm: 80, uniqueness: 4, valence: 4.0, warmth: 3.5, competence: 4.0 },
  { char: "财", pinyin: "cai2", strokes: 10, gender: 0.8, ppm: 80, uniqueness: 4, valence: 4.2, warmth: 3.2, competence: 4.2 },
  { char: "宝", pinyin: "bao3", strokes: 20, gender: 0.4, ppm: 80, uniqueness: 4, valence: 4.2, warmth: 3.6, competence: 3.6 },
];

const dataset = {
  characters,
  corpusGivenNames: [],
  strokes: { 蔡: 17, 陈: 16, 茂: 11, 冠: 9, 景: 12, 宸: 10, 朗: 11, 言: 7, 修: 10, 远: 17 },
  citationIndex: {
    exact: {
      茂景: [{ type: "poetry", source: "全唐诗", title: "示例", text: "茂景清和。", matchLevel: "exact", score: 100 }],
      冠朗: [{ type: "poetry", source: "宋词", title: "示例", text: "冠朗风清。", matchLevel: "exact", score: 100 }],
    },
  },
};

const names = generateNames(dataset, {
  surname: "蔡",
  gender: "male",
  style: "balanced",
  source: "any",
  count: 6,
  seed: 1,
});

assert.equal(names.length, 6);
for (const char of ["茂", "冠"]) {
  const uses = names.flatMap((item) => [...item.given]).filter((item) => item === char).length;
  assert.ok(uses <= 2, `${char} repeated ${uses} times`);
}
assert.ok(new Set(names.map((item) => item.given)).size >= 5);
assert.ok(names.some((item) => item.citation?.matchLevel === "exact"));
assert.ok(names.every((item) => item.explanation.includes(item.full)));
assert.ok(names.every((item) => item.given !== "财宝"));

console.log("name engine tests passed");
