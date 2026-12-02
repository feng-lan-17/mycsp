export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

export function rich(value) {
  const text = String(value);
  const re = /`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let html = "";
  let last = 0;
  for (const match of text.matchAll(re)) {
    html += escapeHtml(text.slice(last, match.index));
    if (match[1] != null) html += `<code>${escapeHtml(match[1])}</code>`;
    else {
      html += `<a href="${escapeHtml(match[3])}" target="_blank" rel="noreferrer noopener">${escapeHtml(match[2])}</a>`;
    }
    last = match.index + match[0].length;
  }
  html += escapeHtml(text.slice(last));
  return html;
}

export function problemKey(weekId, kind, a, b) {
  return `w${weekId}:${kind}:${a}:${b}`;
}

const TAG_TITLE = {
  L: "洛谷",
  C: "CSP 真题",
  复练: "隔几天脱离旧代码重做",
  自编: "计划内的自编规格",
};

export function problemRow(problem, key, done) {
  const tagClass = problem.tag === "复练" ? "redo" : problem.tag === "自编" ? "self" : problem.tag;
  const idHtml = problem.id && problem.id !== "—"
    ? `<span class="pid">${escapeHtml(problem.id)}</span>`
    : "";
  const label = `${idHtml}${escapeHtml(problem.name)}`;
  const body = problem.href
    ? `<a class="prob-link" href="${escapeHtml(problem.href)}" target="_blank" rel="noreferrer noopener">${label}</a>`
    : `<span class="prob-link is-plain">${label}</span>`;
  const spec = problem.spec ? `<p class="prob-spec">${escapeHtml(problem.spec)}</p>` : "";
  return `<div class="prob">
    <label class="tick">
      <input type="checkbox" data-check="${escapeHtml(key)}" ${done[key] ? "checked" : ""} />
      <span class="sr">标记「${escapeHtml(problem.name)}」已做</span>
    </label>
    <span class="tag tag-${tagClass}" title="${escapeHtml(TAG_TITLE[problem.tag] || problem.tag)}">${escapeHtml(problem.tag)}</span>
    <div class="prob-body">${body}${spec}</div>
  </div>`;
}

export function flattenPlan(plan) {
  const rows = [];
  for (const week of plan.weeks) {
    for (const day of week.days) {
      day.probs.forEach((problem, index) => {
        rows.push({
          problem,
          week,
          day,
          where: "每日",
          key: problemKey(week.id, "d", day.day, index),
        });
      });
    }
    week.extras.forEach((extra, extraIndex) => {
      extra.probs.forEach((problem, index) => {
        rows.push({
          problem,
          week,
          day: null,
          extra,
          where: "加练",
          key: problemKey(week.id, "x", extraIndex, index),
        });
      });
    });
  }
  return rows;
}
