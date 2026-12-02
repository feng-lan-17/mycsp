import plan from "./data/plan.json";
import { NOTES } from "./data/notes.js";
import { RESOURCES } from "./data/resources.js";
import { escapeHtml, flattenPlan, problemRow, rich } from "./ui.js";

export const ROWS = flattenPlan(plan);

const ROADMAP = [
  ["第1–2周", "C++ / 数组字符串"],
  ["第3–4周", "STL / 模拟"],
  ["第5–6周", "前缀和·二分·贪心"],
  ["第7–8周", "搜索·图·DP"],
  ["第9–10周", "第三题·整套模拟"],
  ["第11–12周", "近年卷·冲刺"],
];

const PHASES = [
  ["第一阶段 · 打牢编程基础", "第 1～2 周：语法、数组、字符串与早期 CSP-A"],
  ["第二阶段 · STL 与模拟", "第 3～4 周：容器、自定义比较、复杂模拟"],
  ["第三阶段 · 核心算法", "第 5～8 周：前缀和、二分、贪心、搜索、图论、DP"],
  ["第四阶段 · 真题冲刺", "第 9～12 周：第三题专题、整套模拟、保留卷终测"],
];

const PLATFORMS = [
  ["L · 洛谷", "练知识点；提交在洛谷"],
  ["C · CSP 真题", "优先曙梦 OJ 提交；PCS2 看题解"],
  ["复练", "不是新刷量：隔几天脱离旧代码重做"],
  ["自编", "计划内规格题（括号匹配、区间求和等）"],
];

const DAILY = [
  ["学习新知识", "20～40 分钟", "看教程、理解思路与复杂度"],
  ["基础题", "30～45 分钟", "约 2 道，尽量不看提示"],
  ["提升题", "30～50 分钟", "1～2 道洛谷或 CSP 真题"],
  ["复盘", "15～20 分钟", "分析 WA/TLE、整理错题与模板"],
];

const MASTERY = [
  "基础题：独立思考 15～20 分钟仍无进展再看提示",
  "中档题：独立 30～40 分钟，可看思路但先不看完整代码",
  "复杂 CSP 第三题：初次探索最多 60～90 分钟，再复盘题解并独立重写",
  "WA/TLE：保留错误代码，区分逻辑 / 边界 / 复杂度错误",
  "复练题：隔几天重写，不参考旧代码",
];

const REVIEW_ITEMS = [
  "日期 / Day __",
  "今日知识点 2～3 条",
  "题目｜用时｜结果或得分｜错误原因",
  "核心算法 / 复杂度 / STL / 边界",
  "3 天后复练 / 7 天后复练清单",
  "明日重点",
];

export const REVIEW_TEMPLATE = `日期 / Day __
今日知识点 2～3 条：

题目｜用时｜结果或得分｜错误原因：

核心算法 / 复杂度 / STL / 边界：

3 天后复练 / 7 天后复练清单：

明日重点：
`;

function table(columns, rows) {
  const head = columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("");
  const body = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${rich(cell)}</td>`).join("")}</tr>`)
    .join("");
  return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function codeBox(code) {
  return `<div class="codebox"><div class="codebar"><span>C++</span><button type="button" class="copy">复制</button></div><pre><code>${escapeHtml(code)}</code></pre></div>`;
}

export function findWeek(id) {
  return plan.weeks.find((week) => week.id === id) || plan.weeks[0];
}

const NOTE_SHORT = {
  io: "读写和类型",
  array: "数组和字符串",
  stl: "STL 速查",
  sim: "模拟怎么拆",
  prefix: "前缀和与双指针",
  binary: "二分和质数",
  greedy: "贪心反例",
  limits: "数据范围",
  search: "搜索和并查集",
  graph: "图怎么存",
  dp: "动态规划",
  q3: "第三题",
  debug: "样例和对拍",
  exam: "四小时节奏",
};

export function findNote(id) {
  return NOTES.find((note) => note.id === id) || NOTES[0];
}

export function renderOverview() {
  const weeks = plan.weeks
    .map(
      (week) => `<li><a href="#/weeks/${week.id}"><b>第 ${escapeHtml(week.id)} 周</b><span>${escapeHtml(week.goal)}</span></a></li>`,
    )
    .join("");
  return `<p class="kicker">CCF 大学生计算机系统与程序设计认证</p>
  <header class="hero">
    <div class="seal" aria-hidden="true">300</div>
    <div>
      <h1>CSP 300 分 · 84 天备考</h1>
      <p>C++ 零基础起步 · 洛谷 + 曙梦 OJ + PCS2 · 完整每日题单与加练资源</p>
    </div>
  </header>
  <section class="metrics" aria-label="目标">
    <article class="metric"><b>84 天</b><span>学习周期 · 12 周</span></article>
    <article class="metric"><b>2～3 h</b><span>每日投入 · 模拟日另计 4 h</span></article>
    <article class="metric"><b>300</b><span>目标分 · 满分 500</span></article>
    <article class="metric"><b class="long">1–2 稳 · 3 争<br>4–5 部分</b><span>得分策略</span></article>
  </section>
  <h2 id="goals">目标与策略</h2>
  <p>核心策略：第 1、2 题稳定满分，第 3 题争取完整解决，第 4、5 题尽量拿容易的部分分。不同场次难度会变，不要把「前三题一定简单」当成固定规律。</p>
  <p>时间分配建议：基础知识约 30%，常用算法与数据结构约 20%，CSP 真题与复杂模拟约 35%，复盘与限时训练约 15%。</p>
  <div class="bar" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
  <ul class="legend">
    <li><i></i>基础知识 30%</li>
    <li><i></i>算法与数据结构 20%</li>
    <li><i></i>真题与复杂模拟 35%</li>
    <li><i></i>复盘与限时 15%</li>
  </ul>
  <aside class="callout"><strong>先做后看 PCS2</strong><p>PCS2 可能直接展示完整代码。请先独立做题，再看解析；避免把「看懂答案」误当成已经掌握。洛谷上的 CSP-J/S 题不是大学 CSP 认证真题，但基础算法训练价值很高。</p></aside>
  <h2 id="roadmap">12 周路线</h2>
  <ol class="roadmap">${ROADMAP.map(([label, detail]) => `<li><strong>${escapeHtml(label)}</strong><span>${escapeHtml(detail)}</span></li>`).join("")}</ol>
  <ol class="phases">${PHASES.map(([title, detail]) => `<li><strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span></li>`).join("")}</ol>
  <h2 id="platforms">平台与题目标记</h2>
  <dl class="props">${PLATFORMS.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
  <ul class="cards">
    <li><a href="https://www.luogu.com.cn/training/list" target="_blank" rel="noreferrer noopener">洛谷题单广场<small>luogu.com.cn</small></a></li>
    <li><a href="https://pcs2.roj.ac.cn/problem-sets/university-ccf-csp" target="_blank" rel="noreferrer noopener">PCS2 大学 CSP 题单<small>pcs2.roj.ac.cn</small></a></li>
    <li><a href="https://oj.shumeng.tech/" target="_blank" rel="noreferrer noopener">曙梦 OJ（真题提交）<small>oj.shumeng.tech</small></a></li>
    <li><a href="https://www.cspro.org/" target="_blank" rel="noreferrer noopener">CCF CSP 认证官网<small>cspro.org</small></a></li>
  </ul>
  <h2 id="daily">每日标准流程</h2>
  ${table(["环节", "时间", "任务"], DAILY)}
  <p>普通日目标 2～3 小时；完整模拟日需要 4 小时，另加复盘。</p>
  <h2 id="checkpoints">阶段达标线</h2>
  <p>以下是按 300 分目标设定的训练检查线，不是对正式考试成绩的保证。</p>
  ${table(["检查日", "能力检查", "是否达标"], plan.checkpoints)}
  <h2 id="mastery">是否真正掌握？</h2>
  <aside class="callout info"><strong>四项掌握度</strong><p>每题记录四项，而不只看有没有 AC：① 不看题解独立写出 AC；② 能解释核心算法与时间复杂度；③ 知道边界与易错点；④ 间隔 3～7 天后仍能独立重做。</p></aside>
  <ol>${MASTERY.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
  <p>每日复盘可按此清单填写（页内模板，自行复制到笔记）：</p>
  <ul>${REVIEW_ITEMS.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
  <h2 id="scratch-title">复盘草稿</h2>
  <p class="lead">从空白开始。文字只存在这台浏览器里，换一台电脑或清除站点数据就会消失。这里不记录「今天是计划的第几天」。</p>
  <textarea id="scratch-box" aria-labelledby="scratch-title" placeholder="今天想记的内容写在这里。"></textarea>
  <div class="actions"><button type="button" class="text-btn" id="insert-template">填入复盘模板</button></div>
  <h2 id="exam">考试时间预算</h2>
  ${table(["题目", "初始时间预算", "目标"], plan.examBudget)}
  <p>按实际难度动态调整。若第一题遇到陌生考点，不要无限停留，先跳到更有把握的题。路线核心不是刷够题数，而是三种能力：简单题快速准确、中档题独立建模、难题能读数据范围并争取部分分。</p>
  <h2>按周打开</h2>
  <ol class="week-index">${weeks}</ol>`;
}

export function renderWeek(week, done, dayId) {
  const notes = NOTES.filter((note) => note.weeks.includes(week.id));
  const noteLinks = notes
    .map((note) => `<a href="#/notes/${note.id}">${escapeHtml(note.title)}</a>`)
    .join(" · ");
  const prev = plan.weeks.find((item) => Number(item.id) === Number(week.id) - 1);
  const next = plan.weeks.find((item) => Number(item.id) === Number(week.id) + 1);
  const pager = `<p class="pager">${prev ? `<a href="#/weeks/${prev.id}">上一周</a>` : "<span></span>"}${next ? `<a href="#/weeks/${next.id}">下一周</a>` : ""}</p>`;
  const switcher = plan.weeks
    .map((item) => `<a href="#/weeks/${item.id}" class="${item.id === week.id ? "is-on" : ""}">第 ${item.id} 周</a>`)
    .join("");
  const days = week.days
    .map((day) => {
      const test = /测试|最终/.test(day.topic) ? " is-test" : "";
      const problems = day.probs
        .map((problem, index) => problemRow(problem, `w${week.id}:d:${day.day}:${index}`, done))
        .join("");
      return `<article class="day${test}" id="day-${escapeHtml(day.day)}">
        <div class="day-h"><b>${escapeHtml(day.day)}</b><span>${escapeHtml(day.topic)}</span></div>
        ${problems}
      </article>`;
    })
    .join("");
  const extras = week.extras
    .map((extra, extraIndex) => {
      const problems = extra.probs
        .map((problem, index) => problemRow(problem, `w${week.id}:x:${extraIndex}:${index}`, done))
        .join("");
      return `<div><p>${escapeHtml(extra.why)}</p>${problems}</div>`;
    })
    .join("");
  const index = plan.weeks
    .map(
      (item) => `<li><a href="#/weeks/${item.id}"><b>第 ${item.id} 周</b><span>${escapeHtml(item.goal)}</span></a></li>`,
    )
    .join("");
  return `<div class="week-switch" aria-label="选择周次">${switcher}</div>
  <h1>${escapeHtml(week.title)}</h1>
  <p class="goal">${escapeHtml(week.goal)}</p>
  ${week.materials ? `<p class="lead">配套资料：${escapeHtml(week.materials)}</p>` : ""}
  ${week.testNote ? `<aside class="callout"><strong>测试要求</strong><p>${escapeHtml(week.testNote)}</p></aside>` : ""}
  ${noteLinks ? `<p>本周笔记：${noteLinks}</p>` : ""}
  ${pager}
  ${days}
  <h2 id="extras">本周加练 / 替补</h2>
  <p>主线题做完或某题卡太久时，用下列题换练或加练；仍优先独立完成。</p>
  ${extras}
  ${pager}
  <h2>周次速览</h2>
  <ol class="week-index">${index}</ol>
  <span class="sr" data-scroll-day="${dayId ? escapeHtml(dayId) : ""}"></span>`;
}

const TAGS = [
  ["all", "全部"],
  ["L", "洛谷"],
  ["C", "CSP 真题"],
  ["复练", "复练"],
  ["自编", "自编"],
];

const WHERES = [
  ["all", "全部安排"],
  ["每日", "只看每日"],
  ["加练", "只看加练"],
];

export function problemsShell() {
  const tags = TAGS.map(([value, label]) => `<button type="button" data-tag="${value}">${label}</button>`).join("");
  const wheres = WHERES.map(([value, label]) => `<button type="button" data-where="${value}">${label}</button>`).join("");
  const weeks = plan.weeks
    .map((week) => `<option value="${week.id}">第 ${week.id} 周</option>`)
    .join("");
  return `<h1>题单</h1>
  <p class="lead">这里是 84 天里的每一次安排，包括加练和复练。勾选表示「这次安排我做过」，存在本机浏览器，不代表你现在该学哪一天。</p>
  <div class="filters">
    <input id="prob-q" type="search" placeholder="搜题号或题名，如 P1001、买菜" aria-label="搜索题目" />
    <label>周次 <select id="week-filter" aria-label="按周筛选"><option value="all">全部周次</option>${weeks}</select></label>
  </div>
  <div class="chips" id="tag-chips">${tags}</div>
  <div class="chips" id="where-chips" style="margin-top:8px">${wheres}</div>
  <p id="result-meta" aria-live="polite"></p>
  <div id="results"></div>`;
}

function norm(value) {
  return String(value).toLowerCase().replace(/\s+/g, "");
}

export function filterRows(ui) {
  const query = norm(ui.q);
  return ROWS.filter((row) => {
    if (ui.tag !== "all" && row.problem.tag !== ui.tag) return false;
    if (ui.week !== "all" && row.week.id !== ui.week) return false;
    if (ui.where !== "all" && row.where !== ui.where) return false;
    if (!query) return true;
    const hay = norm([
      row.problem.id,
      row.problem.name,
      row.problem.tag,
      row.day?.day,
      row.day?.topic,
      row.extra?.why,
      row.week.title,
      row.where,
    ].filter(Boolean).join(" "));
    return hay.includes(query);
  });
}

export function resultsHtml(rows, done) {
  if (!rows.length) return `<p>没有符合的题目。把筛选清空再试一次。</p>`;
  return rows
    .map((row) => {
      const place = row.day
        ? `<a href="#/weeks/${row.week.id}/${row.day.day}">第 ${row.week.id} 周 · ${escapeHtml(row.day.day)} · ${escapeHtml(row.day.topic)}</a>`
        : `<a href="#/weeks/${row.week.id}/extras">第 ${row.week.id} 周 · 加练</a>`;
      return `<article class="result"><div>${problemRow(row.problem, row.key, done)}</div><div class="meta">${place}<div>${escapeHtml(row.where)}</div></div></article>`;
    })
    .join("");
}

function blocksHtml(blocks) {
  return blocks
    .map((block) => {
      if (block.type === "p") return `<p>${rich(block.text)}</p>`;
      if (block.type === "h") return `<h2>${escapeHtml(block.text)}</h2>`;
      if (block.type === "h3") return `<h3>${escapeHtml(block.text)}</h3>`;
      if (block.type === "ul") return `<ul>${block.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ul>`;
      if (block.type === "ol") return `<ol>${block.items.map((item) => `<li>${rich(item)}</li>`).join("")}</ol>`;
      if (block.type === "callout") {
        const tone = block.tone === "info" ? " info" : "";
        return `<aside class="callout${tone}">${block.title ? `<strong>${escapeHtml(block.title)}</strong>` : ""}${block.text ? `<p>${rich(block.text)}</p>` : ""}</aside>`;
      }
      if (block.type === "code") return codeBox(block.code);
      if (block.type === "table") return table(block.columns, block.rows);
      return "";
    })
    .join("");
}

export function renderNotes(note) {
  const nav = NOTES.map((item) => {
    const nums = item.weeks.map(Number);
    const consecutive = nums.every((num, index) => index === 0 || num === nums[index - 1] + 1);
    const weeks = consecutive && nums.length > 1
      ? `第 ${nums[0]}–${nums[nums.length - 1]} 周`
      : item.weeks.map((week) => `第 ${week} 周`).join("、");
    const label = NOTE_SHORT[item.id] || item.title;
    return `<a href="#/notes/${item.id}" class="${item.id === note.id ? "is-on" : ""}">${escapeHtml(label)}<small>${escapeHtml(weeks)}</small></a>`;
  }).join("");
  const weekLinks = note.weeks
    .map((week) => `<a href="#/weeks/${week}">第 ${week} 周</a>`)
    .join(" · ");
  return `<h1>笔记</h1>
  <p class="lead">先做当天的题。卡住了再看对应周的笔记。模板先自己写，对不上再看代码。这些笔记是为这条 12 周路线写的，不是教材摘抄。</p>
  <div class="note-layout">
    <nav class="note-nav" aria-label="笔记目录">${nav}</nav>
    <article class="note">
      <p class="kicker">${weekLinks}</p>
      <h1>${escapeHtml(note.title)}</h1>
      <p class="lead">${escapeHtml(note.summary)}</p>
      ${blocksHtml(note.blocks)}
    </article>
  </div>`;
}

export function renderResources() {
  const groups = RESOURCES.map((group) => {
    const links = group.links
      .map(
        (link) => `<li><a href="${escapeHtml(link.href)}" target="_blank" rel="noreferrer noopener"><strong>${escapeHtml(link.title)}</strong><small>${escapeHtml(link.site)}</small>${link.note ? `<p>${escapeHtml(link.note)}</p>` : ""}</a></li>`,
      )
      .join("");
    return `<section><h2>${escapeHtml(group.title)}</h2><p>${escapeHtml(group.intro)}</p><ul class="link-grid">${links}</ul></section>`;
  }).join("");
  return `<h1>资源</h1>
  <p class="lead">计划里原有的链接都留着，另外补了和 12 周主题对齐的免费页面。打不开的不放进来。题面仍到洛谷、曙梦和官网看，这里不转载全文。</p>
  ${groups}`;
}

export function tickLabel(done) {
  const count = Object.values(done).filter(Boolean).length;
  if (!count) return "本机还没有勾选";
  return `本机已勾选 ${count} 项`;
}
