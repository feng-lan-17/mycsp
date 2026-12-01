import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NOTES } from "../src/data/notes.js";
import { RESOURCES } from "../src/data/resources.js";
import plan from "../src/data/plan.json" with { type: "json" };

const requiredLinks = [
  "https://www.cspro.org/",
  "https://www.luogu.com.cn/training/list",
  "https://pcs2.roj.ac.cn/problem-sets/university-ccf-csp",
  "https://oj.shumeng.tech/",
  "https://www.hello-algo.com/",
  "https://oi-wiki.org/",
  "https://www.bilibili.com/video/BV1BzhgzsExK/",
  "https://www.bilibili.com/video/BV1bv411p7U5/",
  "https://www.ccf.org.cn/Activities/Certification/",
  "https://www.cspro.org/cms/show.action?code=publish_4028807662f1ccee0162f55d6a910035&siteid=100000",
  "https://www.luogu.com.cn/training/100",
  "https://www.luogu.com.cn/training/101",
  "https://www.luogu.com.cn/training/102",
  "https://www.luogu.com.cn/training/103",
  "https://www.luogu.com.cn/training/104",
  "https://www.luogu.com.cn/training/105",
  "https://www.luogu.com.cn/training/106",
  "https://www.luogu.com.cn/training/107",
  "https://www.luogu.com.cn/training/108",
  "https://www.luogu.com.cn/training/110",
  "https://www.luogu.com.cn/training/111",
  "https://www.luogu.com.cn/training/112",
  "https://www.luogu.com.cn/training/9391",
  "https://www.acwing.com/",
  "https://codeforces.com/edu/course/2",
  "https://codeforces.com/blog/entry/81729",
  "https://atcoder.jp/contests/abs",
  "https://atcoder.jp/contests/practice",
  "https://en.cppreference.com/w/cpp/container/vector",
  "https://en.cppreference.com/w/cpp/container/map",
  "https://en.cppreference.com/w/cpp/container/set",
  "https://en.cppreference.com/w/cpp/algorithm/sort",
  "https://en.cppreference.com/w/cpp/algorithm/lower_bound",
  "https://en.cppreference.com/w/cpp/container/stack",
  "https://en.cppreference.com/w/cpp/container/queue",
  "https://en.cppreference.com/w/cpp/container/unordered_map",
  "https://oi-wiki.org/basic/prefix-sum/",
  "https://oi-wiki.org/basic/binary/",
  "https://oi-wiki.org/search/dfs/",
  "https://oi-wiki.org/search/bfs/",
  "https://oi-wiki.org/ds/dsu/",
  "https://www.hello-algo.com/chapter_dynamic_programming/knapsack_problem/",
  "https://www.hello-algo.com/chapter_dynamic_programming/unbounded_knapsack_problem/",
  "https://oi-wiki.org/dp/basic/",
  "https://oj.shumeng.tech/p/CSP202305A",
];

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (plan.weeks.length !== 12) fail(`周数不是 12：${plan.weeks.length}`);
if (plan.checkpoints.length !== 9) fail("阶段达标线不是 9 条");
if (plan.examBudget.length !== 5) fail("考试时间预算不是 5 行");

let expectedDay = 1;
let problems = 0;
for (const week of plan.weeks) {
  if (week.days.length !== 7) fail(`${week.title} 不是 7 天`);
  if (!week.goal || !week.testNote) fail(`${week.id} 缺少目标或测试要求`);
  const groups = [
    ...week.days.map((day) => ({ label: day.day, probs: day.probs })),
    ...week.extras.map((extra, index) => ({ label: `加练${index}`, probs: extra.probs })),
  ];
  for (const day of week.days) {
    if (day.day !== `D${expectedDay}`) fail(`天数不连续：期望 D${expectedDay}，得到 ${day.day}`);
    expectedDay += 1;
    if (!day.topic) fail(`${day.day} 没有主题`);
  }
  for (const group of groups) {
    if (!group.probs.length) fail(`${group.label} 没有题目`);
    for (const problem of group.probs) {
      problems += 1;
      if (!problem.name || !problem.tag) fail("题目缺少名称或标记");
      if (problem.tag === "L") {
        if (!/^P\d+$/.test(problem.id)) fail(`洛谷题号异常 ${problem.id}`);
        if (problem.href !== `https://www.luogu.com.cn/problem/${problem.id}`) fail(`洛谷链接异常 ${problem.id}`);
      } else if (problem.tag === "C") {
        if (!/^CSP\d{6}[A-E]$/.test(problem.id)) fail(`CSP 题号异常 ${problem.id}`);
        if (problem.href !== `https://oj.shumeng.tech/p/${problem.id}`) fail(`曙梦链接异常 ${problem.id}`);
      } else if (problem.tag === "复练") {
        const luogu = problem.href === `https://www.luogu.com.cn/problem/${problem.id}`;
        const csp = problem.href === `https://oj.shumeng.tech/p/${problem.id}`;
        if (!luogu && !csp) fail(`复练链接异常 ${problem.id} ${problem.name}`);
      } else if (problem.tag === "自编") {
        if (problem.id !== "—" || problem.href) fail(`自编题不应有外链：${problem.name}`);
        if (!problem.spec) fail(`自编题缺少规格：${problem.name}`);
      } else fail(`未知标记 ${problem.tag}`);
    }
  }
}
if (expectedDay !== 85) fail(`最后一天不是 D84，停在 D${expectedDay - 1}`);

const hrefs = new Set(RESOURCES.flatMap((group) => group.links.map((link) => link.href)));
for (const href of requiredLinks) {
  if (!hrefs.has(href)) fail(`资源页缺少原计划链接：${href}`);
}
for (const href of hrefs) {
  if (!href.startsWith("https://")) fail(`资源链接不是 https：${href}`);
}
if (NOTES.length < 8) fail("笔记太少");
const covered = new Set(NOTES.flatMap((note) => note.weeks));
for (let week = 1; week <= 12; week += 1) {
  if (!covered.has(String(week))) fail(`第 ${week} 周没有笔记`);
}

let compiled = 0;
let gxx = true;
try {
  execFileSync("g++", ["--version"], { stdio: "ignore" });
} catch {
  gxx = false;
  console.warn("未找到 g++，跳过笔记示例的编译检查。");
}
if (gxx) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "mycsp-"));
  for (const note of NOTES) {
    for (const block of note.blocks) {
      if (block.type !== "code" || block.expect == null) continue;
      const file = path.join(dir, `s${compiled}.cpp`);
      const binary = path.join(dir, `s${compiled}`);
      fs.writeFileSync(file, block.code);
      try {
        execFileSync("g++", ["-std=c++17", "-O2", "-Wall", "-Wextra", "-Werror", "-o", binary, file], {
          stdio: "pipe",
        });
      } catch (error) {
        fail(`笔记 ${note.id} 的示例没有编译通过：\n${error.stderr?.toString() || error}`);
      }
      const output = execFileSync(binary, { encoding: "utf8" });
      if (output !== block.expect) {
        fail(`笔记 ${note.id} 输出不符。\n期望 ${JSON.stringify(block.expect)}\n实际 ${JSON.stringify(output)}`);
      }
      compiled += 1;
    }
  }
}

console.log(`计划检查通过：12 周，84 天，${problems} 项安排，${hrefs.size} 个资源链接，${compiled} 段示例已编译运行。`);
