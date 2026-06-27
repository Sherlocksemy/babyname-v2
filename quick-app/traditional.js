const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const ZODIACS = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
const BRANCH_ELEMENT = { 子: "水", 丑: "土", 寅: "木", 卯: "木", 辰: "土", 巳: "火", 午: "火", 未: "土", 申: "金", 酉: "金", 戌: "土", 亥: "水" };
const MONTH_BRANCHES = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"];
const HOUR_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const GRID_ELEMENT = { 1: "木", 2: "木", 3: "火", 4: "火", 5: "土", 6: "土", 7: "金", 8: "金", 9: "水", 0: "水" };
const MONTH_NAMES = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "腊月"];
const DAY_NAMES = [
  "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
  "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
  "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十",
];

const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5d0, 0x14573, 0x052d0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b5a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x05ac0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0,
  0x14b63, 0x09370, 0x049f8, 0x04970, 0x064b0, 0x168a6, 0x0ea50, 0x06b20, 0x1a6c4, 0x0aae0,
  0x0a2e0, 0x0d2e3, 0x0c960, 0x0d557, 0x0d4a0, 0x0da50, 0x05d55, 0x056a0, 0x0a6d0, 0x055d4,
  0x052d0, 0x0a9b8, 0x0a950, 0x0b4a0, 0x0b6a6, 0x0ad50, 0x055a0, 0x0aba4, 0x0a5b0, 0x052b0,
  0x0b273, 0x06930, 0x07337, 0x06aa0, 0x0ad50, 0x14b55, 0x04b60, 0x0a570, 0x054e4, 0x0d160,
  0x0e968, 0x0d520, 0x0daa0, 0x16aa6, 0x056d0, 0x04ae0, 0x0a9d4, 0x0a2d0, 0x0d150, 0x0f252,
  0x0d520,
];

export const CITY_LONGITUDES = {
  北京: 116.4, 上海: 121.47, 广州: 113.26, 深圳: 114.06, 成都: 104.07, 重庆: 106.55,
  西安: 108.94, 武汉: 114.31, 南京: 118.8, 杭州: 120.16, 天津: 117.2, 苏州: 120.58,
  郑州: 113.62, 长沙: 112.94, 青岛: 120.38, 厦门: 118.08,
};

function mod(n, size) {
  return ((n % size) + size) % size;
}

function ganzhi(index) {
  return `${STEMS[mod(index, 10)]}${BRANCHES[mod(index, 12)]}`;
}

function lunarYearDays(year) {
  let sum = 348;
  const info = LUNAR_INFO[year - 1900];
  for (let bit = 0x8000; bit > 0x8; bit >>= 1) if (info & bit) sum += 1;
  return sum + leapDays(year);
}

function leapMonth(year) {
  return LUNAR_INFO[year - 1900] & 0xf;
}

function leapDays(year) {
  const leap = leapMonth(year);
  if (!leap) return 0;
  return LUNAR_INFO[year - 1900] & 0x10000 ? 30 : 29;
}

function monthDays(year, month) {
  return LUNAR_INFO[year - 1900] & (0x10000 >> month) ? 30 : 29;
}

export function solarToLunar(date) {
  const base = Date.UTC(1900, 0, 31);
  let offset = Math.floor((Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) - base) / 86400000);
  let year = 1900;
  while (year < 2101 && offset >= lunarYearDays(year)) {
    offset -= lunarYearDays(year);
    year += 1;
  }

  const leap = leapMonth(year);
  let isLeap = false;
  let month = 1;
  while (month <= 12) {
    let days = isLeap ? leapDays(year) : monthDays(year, month);
    if (offset < days) break;
    offset -= days;
    if (leap === month && !isLeap) {
      isLeap = true;
    } else {
      if (isLeap) isLeap = false;
      month += 1;
    }
  }

  const day = offset + 1;
  const label = `农历${STEMS[(year - 4) % 10]}${BRANCHES[(year - 4) % 12]}年${isLeap ? "闰" : ""}${MONTH_NAMES[month - 1]}${DAY_NAMES[day - 1]}`;
  return { year, month, day, isLeap, label };
}

function parseBirth({ birthDate, birthTime, birthPlace }) {
  if (!birthDate) return null;
  const [year, month, day] = birthDate.split("-").map(Number);
  const [hour = 0, minute = 0] = (birthTime || "00:00").split(":").map(Number);
  if (!year || !month || !day) return null;
  const longitude = CITY_LONGITUDES[birthPlace] || 120;
  const correctionMinutes = Math.round((longitude - 120) * 4);
  const date = new Date(Date.UTC(year, month - 1, day, hour - 8, minute + correctionMinutes, 0));
  return { date, year, month, day, hour, minute, longitude, correctionMinutes };
}

function dayGanzhiIndex(date) {
  const base = Date.UTC(1900, 0, 31);
  const days = Math.floor((date.getTime() - base) / 86400000);
  return mod(days + 40, 60);
}

function monthPillar(yearStem, month) {
  const branch = MONTH_BRANCHES[mod(month - 2, 12)];
  const monthOrder = mod(month - 2, 12);
  const firstStemByYearStem = { 甲: 2, 己: 2, 乙: 4, 庚: 4, 丙: 6, 辛: 6, 丁: 8, 壬: 8, 戊: 0, 癸: 0 };
  return `${STEMS[mod(firstStemByYearStem[yearStem] + monthOrder, 10)]}${branch}`;
}

function hourPillar(dayStem, hour) {
  const branchIndex = hour === 23 ? 0 : Math.floor((hour + 1) / 2) % 12;
  const firstStemByDayStem = { 甲: 0, 己: 0, 乙: 2, 庚: 2, 丙: 4, 辛: 4, 丁: 6, 壬: 6, 戊: 8, 癸: 8 };
  return `${STEMS[mod(firstStemByDayStem[dayStem] + branchIndex, 10)]}${HOUR_BRANCHES[branchIndex]}`;
}

function countElements(pillars) {
  const elements = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const pillar of Object.values(pillars)) {
    elements[STEM_ELEMENT[pillar[0]]] += 1;
    elements[BRANCH_ELEMENT[pillar[1]]] += 1;
  }
  return elements;
}

function strengthHint(elements) {
  const values = Object.entries(elements).sort((a, b) => b[1] - a[1]);
  const strongest = values[0];
  const weakest = values.filter(([, count]) => count === 0).map(([name]) => name);
  if (strongest[1] >= 4) return `${strongest[0]}偏旺，取名宜留意平衡`;
  if (weakest.length) return `${weakest.join("、")}偏弱，可关注相关字义与五行补充`;
  return "五行分布相对均衡";
}

export function calculateBazi(input) {
  const parsed = parseBirth(input);
  if (!parsed) return null;
  const yearIndex = mod(parsed.year - 4, 60);
  const year = ganzhi(yearIndex);
  const month = monthPillar(year[0], parsed.month);
  const day = ganzhi(dayGanzhiIndex(parsed.date));
  const hour = hourPillar(day[0], parsed.date.getUTCHours() + 8);
  const pillars = { year, month, day, hour };
  const elements = countElements(pillars);
  const lunar = solarToLunar(parsed.date);

  return {
    pillars,
    elements,
    lunar,
    zodiac: ZODIACS[mod(lunar.year - 4, 12)],
    strengthHint: strengthHint(elements),
    solarTimeNote:
      parsed.correctionMinutes === 0
        ? "按东八区标准时间计算"
        : `已按${input.birthPlace}经度约${parsed.longitude}度修正真太阳时${parsed.correctionMinutes}分钟`,
    sources: [
      "00_raw_repos/05_numerology/pyLunarCalendar-master/lunar.py",
      "00_raw_repos/06_auxiliary/chronos-master/lunar.go",
      "00_raw_repos/06_auxiliary/chronos-master/zodiac.go",
      "00_raw_repos/05_numerology/fate-main/internal/bazi/bazi.go",
    ],
  };
}

function gridElement(value) {
  return GRID_ELEMENT[value % 10];
}

function shortEightyOne(value) {
  const good = new Set([1, 3, 5, 6, 7, 8, 11, 13, 15, 16, 17, 18, 21, 23, 24, 25, 29, 31, 32, 33, 35, 37, 39, 41, 45, 47, 48, 52, 57, 61, 63, 65, 67, 68, 81]);
  const mixed = new Set([26, 27, 30, 38, 42, 43, 50, 51, 55, 58, 71, 73, 75, 77, 78, 80]);
  if (good.has(value)) return "吉";
  if (mixed.has(value)) return "半吉";
  return "民俗上需谨慎";
}

export function calculateWuGe(surname, given, strokes) {
  const s = [...surname];
  const g = [...given];
  const l1 = strokes[s[0]] || 0;
  const l2 = s.length > 1 ? strokes[s[1]] || 0 : 0;
  const f1 = strokes[g[0]] || 0;
  const f2 = g.length > 1 ? strokes[g[1]] || 0 : 0;
  if (!l1 || !f1) return null;

  const tian = l2 === 0 ? l1 + 1 : l1 + l2;
  const ren = l2 === 0 ? l1 + f1 : l2 + f1;
  const di = f2 === 0 ? f1 + 1 : f1 + f2;
  const wai = l2 === 0 && f2 === 0 ? 2 : l2 === 0 ? 1 + f2 : f2 === 0 ? l1 + 1 : l1 + f2;
  const total = ((l1 + l2 + f1 + f2 - 1) % 81) + 1;
  const wrap = (label, value) => ({ label, value, element: gridElement(value), text: shortEightyOne(value) });
  const result = {
    tian: wrap("天格", tian),
    ren: wrap("人格", ren),
    di: wrap("地格", di),
    wai: wrap("外格", wai),
    total: wrap("总格", total),
    sources: [
      "00_raw_repos/05_numerology/fate-main/internal/wuge/wuge.go",
      "00_raw_repos/07_github_supplement/johnwu1114-chinese-name/EightyOne.json",
    ],
  };
  result.sancai = `${result.tian.element}${result.ren.element}${result.di.element}`;
  result.hint = `三才为${result.sancai}，五格用于传统民俗参考，不作为决定性依据`;
  return result;
}

export function describeFullName({ surname, given, citation, chars }) {
  const full = `${surname}${given}`;
  const warmth = chars.reduce((sum, char) => sum + (char.warmth || 0), 0) / Math.max(chars.length, 1);
  const competence = chars.reduce((sum, char) => sum + (char.competence || 0), 0) / Math.max(chars.length, 1);
  const temperament = warmth >= competence ? "温润、舒展" : "明朗、清健";
  const source = citation ? `取意可参考${citation.source || "典籍"}“${citation.text}”。` : "未强配出处，主要依据字义、读音和姓名语料。";
  return `${full}读来顺口自然，${given}与${surname}姓相接，气质偏${temperament}。${source}整体寓意可理解为品性端正、心境安稳、成长开阔。`;
}
