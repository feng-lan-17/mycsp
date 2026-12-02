import "./style.css";
import {
  REVIEW_TEMPLATE,
  filterRows,
  findNote,
  findWeek,
  problemsShell,
  renderNotes,
  renderOverview,
  renderResources,
  renderWeek,
  resultsHtml,
  tickLabel,
} from "./render.js";

const STORAGE_KEY = "mycsp.v1";

const ui = { q: "", tag: "all", week: "all", where: "all" };

function blankStore() {
  return { done: {}, scratch: "" };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return blankStore();
    const data = JSON.parse(raw);
    const done = data && typeof data.done === "object" && data.done ? data.done : {};
    const scratch = data && typeof data.scratch === "string" ? data.scratch : "";
    return { done, scratch };
  } catch {
    return blankStore();
  }
}

let store = loadStore();

function saveStore() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function parseHash() {
  const raw = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  const parts = raw.split("/").filter(Boolean);
  const route = parts[0] || "overview";
  if (!["overview", "weeks", "problems", "notes", "resources"].includes(route)) {
    return { route: "overview", parts: [] };
  }
  return { route, parts };
}

const ornament = (paths) => `<svg viewBox="0 0 120 120" aria-hidden="true">${paths}</svg>`;

const app = document.querySelector("#app");
app.innerHTML = `<a class="skip" href="#view">跳到正文</a>
<div class="app">
  <aside class="side">
    <div class="brand">
      <span class="brand-mark" aria-hidden="true">笺</span>
      <div><strong>300 分备考</strong><em>84 天<br>只在本机打开</em></div>
    </div>
    <nav aria-label="页面">
      <a href="#/overview" data-route="overview">总览</a>
      <a href="#/weeks" data-route="weeks">周计划</a>
      <a href="#/problems" data-route="problems">题单</a>
      <a href="#/notes" data-route="notes">笔记</a>
      <a href="#/resources" data-route="resources">资源</a>
    </nav>
    <div class="side-foot">
      <p id="tick-count" aria-live="polite"></p>
      <button type="button" id="clear-local">清除本机记录</button>
    </div>
  </aside>
  <div class="sheet">
    <div class="ornaments" aria-hidden="true">
      <span class="ornament plum">${ornament('<path d="M18 96 C40 70 28 40 62 28"/><path d="M62 28 C70 46 58 58 46 62"/><circle cx="78" cy="36" r="7"/><circle cx="92" cy="24" r="5"/><circle cx="86" cy="48" r="4"/>')}</span>
      <span class="ornament orchid">${ornament('<path d="M70 100 C68 60 40 48 34 22"/><path d="M70 100 C74 62 96 50 104 24"/><path d="M70 78 C52 70 48 50 58 40"/><path d="M72 78 C90 68 96 48 84 36"/>')}</span>
      <span class="ornament bamboo">${ornament('<path d="M36 18 V102"/><path d="M36 40 H48"/><path d="M36 68 H26"/><path d="M58 18 V102"/><path d="M58 52 H72"/><path d="M58 82 H48"/>')}</span>
      <span class="ornament mum">${ornament('<circle cx="60" cy="60" r="6"/><path d="M60 28 C68 40 68 48 60 54 C52 48 52 40 60 28"/><path d="M92 60 C80 68 72 68 66 60 C72 52 80 52 92 60"/><path d="M60 92 C52 80 52 72 60 66 C68 72 68 80 60 92"/><path d="M28 60 C40 52 48 52 54 60 C48 68 40 68 28 60"/>')}</span>
    </div>
    <div class="main">
      <div id="view" tabindex="-1"></div>
      <p class="colophon">题面和题解以洛谷、曙梦 OJ、官方页面为准。本站不收录完整题面。勾选和草稿只留在这台浏览器里。</p>
    </div>
  </div>
</div>`;

const view = document.querySelector("#view");

function syncSideHeight() {
  const side = document.querySelector(".side");
  const stacked = window.matchMedia("(max-width: 860px)").matches;
  document.documentElement.style.setProperty("--side-h", stacked ? `${side.offsetHeight}px` : "0px");
}

function updateCount() {
  document.querySelector("#tick-count").textContent = tickLabel(store.done);
  syncSideHeight();
}

function markNav(route) {
  document.querySelectorAll("[data-route]").forEach((link) => {
    const on = link.dataset.route === route;
    link.classList.toggle("is-on", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function fillResults() {
  const rows = filterRows(ui);
  const meta = document.querySelector("#result-meta");
  const box = document.querySelector("#results");
  if (!meta || !box) return;
  meta.textContent = `显示 ${rows.length} / ${filterRows({ q: "", tag: "all", week: "all", where: "all" }).length} 项安排`;
  box.innerHTML = resultsHtml(rows, store.done);
  document.querySelectorAll("[data-tag]").forEach((button) => {
    const on = button.dataset.tag === ui.tag;
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll("[data-where]").forEach((button) => {
    const on = button.dataset.where === ui.where;
    button.classList.toggle("is-on", on);
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const select = document.querySelector("#week-filter");
  if (select) select.value = ui.week;
}

function bindOverview() {
  const box = document.querySelector("#scratch-box");
  if (!box) return;
  box.value = store.scratch;
}

function render() {
  const { route, parts } = parseHash();
  markNav(route);
  const titles = {
    overview: "总览",
    weeks: "周计划",
    problems: "题单",
    notes: "笔记",
    resources: "资源",
  };
  document.title = `${titles[route]} · CSP 300 分备考`;

  if (route === "overview") view.innerHTML = renderOverview();
  else if (route === "weeks") {
    const week = findWeek(parts[1] || "1");
    const day = parts[2] && week.days.some((item) => item.day === parts[2]) ? parts[2] : parts[2] === "extras" ? "extras" : "";
    view.innerHTML = renderWeek(week, store.done, day && day !== "extras" ? day : "");
    updateCount();
    const target = day === "extras" ? document.querySelector("#extras") : day ? document.querySelector(`#day-${day}`) : null;
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo(0, 0);
    return;
  } else if (route === "problems") {
    view.innerHTML = problemsShell();
    const search = document.querySelector("#prob-q");
    search.value = ui.q;
    search.addEventListener("input", () => {
      ui.q = search.value;
      fillResults();
    });
    fillResults();
  } else if (route === "notes") view.innerHTML = renderNotes(findNote(parts[1]));
  else view.innerHTML = renderResources();

  if (route === "overview") bindOverview();
  window.scrollTo(0, 0);
  updateCount();
}

document.addEventListener("click", async (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.id === "clear-local") {
    const ok = confirm("清除这台浏览器里的勾选和复盘草稿？只影响本机，不能恢复。");
    if (!ok) return;
    store = blankStore();
    localStorage.removeItem(STORAGE_KEY);
    updateCount();
    render();
    return;
  }
  if (target.id === "insert-template") {
    const box = document.querySelector("#scratch-box");
    if (!box) return;
    if (box.value.trim() && !confirm("草稿里已经有字。要用模板换掉现有内容吗？")) return;
    box.value = REVIEW_TEMPLATE;
    store.scratch = box.value;
    saveStore();
    return;
  }
  if (target.dataset.tag) {
    ui.tag = target.dataset.tag;
    fillResults();
    return;
  }
  if (target.dataset.where) {
    ui.where = target.dataset.where;
    fillResults();
    return;
  }
  const copy = target.closest(".copy");
  if (copy) {
    const code = copy.closest(".codebox").querySelector("code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      copy.textContent = "已复制";
    } catch {
      copy.textContent = "请手动选择";
    }
    setTimeout(() => {
      copy.textContent = "复制";
    }, 1200);
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.id === "week-filter") {
    ui.week = target.value;
    fillResults();
    return;
  }
  if (target instanceof HTMLInputElement && target.dataset.check) {
    if (target.checked) store.done[target.dataset.check] = true;
    else delete store.done[target.dataset.check];
    saveStore();
    updateCount();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "scratch-box") return;
  store.scratch = event.target.value;
  saveStore();
});

window.addEventListener("resize", syncSideHeight);
window.addEventListener("hashchange", render);
if (!location.hash) location.hash = "#/overview";
else render();
updateCount();
