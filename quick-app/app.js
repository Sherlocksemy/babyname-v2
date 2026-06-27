import { generateNames } from "./name-engine.js";
import { calculateBazi } from "./traditional.js";

let dataset;
let lastOptions = null;
let lastItems = [];

const $ = (id) => document.getElementById(id);
const results = $("results");
const summary = $("summary");
const birthChart = $("birthChart");
const detailLayer = $("detailLayer");

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function metricLabel(value, type) {
  if (type === "popularity") {
    if (value > 6000) return "常见";
    if (value > 800) return "适中";
    return "少见";
  }
  if (value >= 4.2) return "高";
  if (value >= 3.5) return "中高";
  return "中";
}

function renderBirthChart(options) {
  const chart = calculateBazi(options);
  if (!chart) {
    birthChart.innerHTML = "";
    return;
  }

  birthChart.innerHTML = `
    <div class="profile-strip">
      <div><span>姓氏</span><strong>${escapeHtml(options.surname)}</strong></div>
      <div><span>性别</span><strong>${options.gender === "female" ? "女" : options.gender === "male" ? "男" : "中性"}</strong></div>
      <div><span>出生地</span><strong>${escapeHtml(options.birthPlace || "未填")}</strong></div>
      <div><span>公历</span><strong>${escapeHtml(options.birthDate)} ${escapeHtml(options.birthTime)}</strong></div>
      <div><span>农历</span><strong>${escapeHtml(chart.lunar.label)}</strong></div>
    </div>
    <div class="analysis-block">
      <h3>生辰八字基础盘</h3>
      <div class="pillar-grid">
        ${Object.entries(chart.pillars)
          .map(([key, value]) => `<div><span>${{ year: "年柱", month: "月柱", day: "日柱", hour: "时柱" }[key]}</span><strong>${value}</strong></div>`)
          .join("")}
      </div>
      <div class="element-row">
        ${Object.entries(chart.elements).map(([key, value]) => `<span>${key} ${value}</span>`).join("")}
      </div>
      <p class="chart-note">${escapeHtml(chart.zodiac)}年生肖。${escapeHtml(chart.strengthHint)}。${escapeHtml(chart.solarTimeNote)}。</p>
    </div>
  `;
}

function render(items, options) {
  summary.textContent = `${options.surname}姓 / ${items.length} 个候选名`;
  results.innerHTML = "";
  renderBirthChart(options);

  if (!items.length) {
    results.innerHTML = `<div class="empty">没有生成结果。换一个姓氏或风格再试。</div>`;
    return;
  }

  for (const [index, item] of items.entries()) {
    const node = document.createElement("article");
    node.className = "card";
    node.innerHTML = `
      <button class="card-button" type="button" data-index="${index}">
        <div class="name-row">
          <div class="name">${escapeHtml(item.full)}</div>
          <div class="pinyin">${escapeHtml(item.pinyin)}</div>
        </div>
        <p class="name-brief">${escapeHtml(item.explanation)}</p>
        <div class="metrics">
          <div class="metric"><span>常见度</span><strong>${metricLabel(item.popularity, "popularity")}</strong></div>
          <div class="metric"><span>积极字义</span><strong>${metricLabel(item.valence)}</strong></div>
          <div class="metric"><span>读感</span><strong>${metricLabel((item.warmth + item.competence) / 2)}</strong></div>
        </div>
        <div class="tags">${item.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
      </button>
    `;
    results.appendChild(node);
  }
}

function renderDetail(item, options) {
  const chart = calculateBazi(options);
  detailLayer.innerHTML = `
    <div class="detail-backdrop" data-close="1"></div>
    <article class="detail-panel">
      <button class="detail-close" type="button" data-close="1">关闭</button>
      <header class="detail-head">
        <div>
          <p class="eyebrow">名字详解</p>
          <h2>${escapeHtml(item.full)}</h2>
          <span>${escapeHtml(item.pinyin)}</span>
        </div>
      </header>
      <section class="detail-section">
        <h3>姓名含义</h3>
        <p>${escapeHtml(item.explanation)}</p>
      </section>
      <section class="detail-section">
        <h3>出处典故</h3>
        ${
          item.citation
            ? `<p>${escapeHtml(item.citation.source)}《${escapeHtml(item.citation.title)}》</p><blockquote>${escapeHtml(item.citation.text)}</blockquote><p>命中方式：${item.citation.matchLevel === "exact" ? "连续双字命中" : "同句双字参考"}。</p>`
            : `<p>未命中自然连续的双字出处，因此不强行引用。</p>`
        }
      </section>
      <section class="detail-section">
        <h3>八字农历</h3>
        <p>公历：${escapeHtml(options.birthDate)} ${escapeHtml(options.birthTime)}；农历：${escapeHtml(chart?.lunar.label || "")}。</p>
        <p>四柱：${escapeHtml(Object.values(chart?.pillars || {}).join(" "))}；五行：${Object.entries(chart?.elements || {}).map(([k, v]) => `${k}${v}`).join("、")}。</p>
        <p>${escapeHtml(chart?.strengthHint || "")}</p>
      </section>
      <section class="detail-section">
        <h3>三才五格</h3>
        ${
          item.wuge
            ? `<p>三才：${escapeHtml(item.wuge.sancai)}。天格${item.wuge.tian.value}，人格${item.wuge.ren.value}，地格${item.wuge.di.value}，外格${item.wuge.wai.value}，总格${item.wuge.total.value}。</p><p>${escapeHtml(item.wuge.hint)}</p>`
            : `<p>当前笔画数据不足，暂不计算五格。</p>`
        }
      </section>
      <section class="detail-section">
        <h3>生肖用字</h3>
        <p>${escapeHtml(chart?.zodiac || "")}年宝宝取名宜重视字义、读音和家庭偏好；生肖用字只作民俗参考，不作硬性筛选。</p>
      </section>
    </article>
  `;
  detailLayer.hidden = false;
}

function readOptions() {
  return {
    surname: $("surname").value.trim() || "陈",
    gender: $("gender").value,
    style: $("style").value,
    source: $("source").value,
    count: clamp(Number($("count").value) || 30, 10, 80),
    birthDate: $("birthDate").value,
    birthTime: $("birthTime").value,
    birthPlace: $("birthPlace").value.trim(),
  };
}

function runGenerate() {
  lastOptions = readOptions();
  lastItems = generateNames(dataset, { ...lastOptions, seed: Math.random() });
  render(lastItems, lastOptions);
}

async function main() {
  dataset = await fetch("./data/names.json").then((res) => res.json());
  results.innerHTML = `<div class="empty">数据已加载。输入条件后生成候选名。</div>`;

  $("nameForm").addEventListener("submit", (event) => {
    event.preventDefault();
    runGenerate();
  });

  $("shuffle").addEventListener("click", runGenerate);

  results.addEventListener("click", (event) => {
    const button = event.target.closest("[data-index]");
    if (!button) return;
    const item = lastItems[Number(button.dataset.index)];
    if (item) renderDetail(item, lastOptions || readOptions());
  });

  detailLayer.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) {
      detailLayer.hidden = true;
      detailLayer.innerHTML = "";
    }
  });
}

main().catch((error) => {
  results.innerHTML = `<div class="empty">数据加载失败：${escapeHtml(error.message)}</div>`;
});
