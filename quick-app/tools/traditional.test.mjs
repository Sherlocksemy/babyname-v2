import assert from "node:assert/strict";
import { calculateBazi, calculateWuGe, describeFullName } from "../traditional.js";

const bazi = calculateBazi({
  birthDate: "2024-05-02",
  birthTime: "09:30",
  birthPlace: "北京",
});

assert.equal(bazi.zodiac, "龙");
assert.equal(bazi.lunar.year, 2024);
assert.match(bazi.lunar.label, /农历/);
assert.equal(bazi.pillars.year, "甲辰");
assert.match(bazi.pillars.hour, /^[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]$/);
assert.equal(Object.values(bazi.elements).reduce((sum, n) => sum + n, 0), 8);
assert.ok(bazi.sources.some((item) => item.includes("chronos-master")));

const wuge = calculateWuGe("陈", "清安", { 陈: 16, 清: 11, 安: 6 });
assert.deepEqual(
  {
    tian: wuge.tian.value,
    ren: wuge.ren.value,
    di: wuge.di.value,
    wai: wuge.wai.value,
    total: wuge.total.value,
  },
  { tian: 17, ren: 27, di: 17, wai: 7, total: 33 },
);
assert.equal(wuge.sancai, "金金金");
assert.ok(wuge.sources.some((item) => item.includes("wuge.go")));

const explanation = describeFullName({
  surname: "陈",
  given: "清安",
  citation: { source: "宋词", title: "清平乐", text: "清风明月无人管，并作南楼一味凉。" },
  chars: [
    { char: "清", valence: 4.2, warmth: 3.8, competence: 3.7 },
    { char: "安", valence: 4.5, warmth: 4.1, competence: 3.2 },
  ],
});
assert.match(explanation, /陈清安/);
assert.match(explanation, /宋词/);
assert.match(explanation, /清风明月/);

console.log("traditional analysis tests passed");
