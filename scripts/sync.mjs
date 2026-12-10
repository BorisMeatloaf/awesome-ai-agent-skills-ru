import fs from "node:fs";
import path from "node:path";

const API_URL = "https://neyro.pro/api/public/skills";
const ROOT = path.resolve(import.meta.dirname, "..");

function escapeMd(text = "") {
  return String(text)
    .replace(/\|/g, "\\|")
    .replace(/\r?\n+/g, " ")
    .trim();
}

function slugAnchor(title) {
  return title
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

function formatDateRu(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/Moscow",
  });
}

async function main() {
  const res = await fetch(API_URL, {
    headers: { "User-Agent": "awesome-ai-agent-skills-ru-sync/1.0" },
    signal: AbortSignal.timeout(20000),
  });

  if (!res.ok) {
    throw new Error(`API returned ${res.status} ${res.statusText}`);
  }

  const payload = await res.json();
  if (!Array.isArray(payload.items) || payload.items.length === 0) {
    throw new Error("API returned empty skills list, aborting sync");
  }

  const items = payload.items;
  const updatedDate = formatDateRu(payload.generatedAt || new Date().toISOString());

  // Save clean JSON dataset
  const dataDir = path.join(ROOT, "data");
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(
    path.join(dataDir, "skills.json"),
    JSON.stringify(
      {
        source: payload.source,
        catalogUrl: payload.catalogUrl,
        total: items.length,
        items,
      },
      null,
      2
    ) + "\n",
    "utf8"
  );

  // Group by category
  const byCategory = new Map();
  for (const item of items) {
    const cat = item.category || "Другое";
    if (!byCategory.has(cat)) byCategory.set(cat, []);
    byCategory.get(cat).push(item);
  }

  const categories = [...byCategory.entries()].sort((a, b) => b[1].length - a[1].length);

  const lines = [];
  lines.push("# Awesome AI Agent Skills (RU)");
  lines.push("");
  lines.push(
    `![Скиллов в базе](https://img.shields.io/badge/скиллов-${items.length}-2563eb) ` +
      `![Категорий](https://img.shields.io/badge/категорий-${categories.length}-0f766e) ` +
      `![Обновлено](https://img.shields.io/badge/обновлено-${encodeURIComponent(updatedDate)}-4b5563)`
  );
  lines.push("");
  lines.push(
    "Открытый русскоязычный каталог проверенных навыков (`SKILL.md`) для ИИ-агентов: **Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, **Antigravity** и **Gemini CLI**."
  );
  lines.push("");
  lines.push(
    "> Интерактивный поиск, фильтры по агентам и подробные русскоязычные разборы сценариев доступны в каталоге [Нейро.PRO — Скиллы для ИИ-агентов](https://neyro.pro/skills). Готовый датасет лежит в [`data/skills.json`](./data/skills.json)."
  );
  lines.push("");
  lines.push("## Как установить любой скилл");
  lines.push("");
  lines.push("```bash");
  lines.push("npx skills add <owner/repo> --skill <skill-name>");
  lines.push("```");
  lines.push("");
  lines.push("## Категории");
  lines.push("");
  for (const [cat, list] of categories) {
    lines.push(`- [${cat}](#${slugAnchor(cat)}) (${list.length})`);
  }
  lines.push("");

  // Top 10 most installed
  const top10 = [...items]
    .sort((a, b) => (b.installsCount || 0) - (a.installsCount || 0))
    .slice(0, 10);

  lines.push("## Топ-10 по установкам");
  lines.push("");
  lines.push("| Скилл | Категория | Установки | Команда установки | Что делает |");
  lines.push("|---|---|---:|---|---|");
  for (const s of top10) {
    const nameLink = `[**${escapeMd(s.name)}**](${s.url})`;
    const repoLink = s.githubUrl ? ` ([repo](${s.githubUrl}))` : "";
    const installs = escapeMd(s.installsLabel || String(s.installsCount || "—"));
    const cmd = s.installCommand ? `\`${escapeMd(s.installCommand)}\`` : "—";
    const desc = escapeMd(s.shortDescription).slice(0, 140);
    lines.push(`| ${nameLink}${repoLink} | ${escapeMd(s.category)} | ${installs} | ${cmd} | ${desc} |`);
  }
  lines.push("");

  // Sections by category
  for (const [cat, list] of categories) {
    lines.push(`## ${cat}`);
    lines.push("");
    lines.push("| Скилл | Агенты | Установки | Команда установки | Описание |");
    lines.push("|---|---|---:|---|---|");
    for (const s of list) {
      const nameLink = `[**${escapeMd(s.name)}**](${s.url})`;
      const agents = Array.isArray(s.supportedAgents) && s.supportedAgents.length > 0
        ? escapeMd(s.supportedAgents.slice(0, 3).join(", "))
        : "Claude Code, Codex, Cursor";
      const installs = escapeMd(s.installsLabel || String(s.installsCount || "—"));
      const cmd = s.installCommand ? `\`${escapeMd(s.installCommand)}\`` : "—";
      const desc = escapeMd(s.shortDescription).slice(0, 160);
      lines.push(`| ${nameLink} | ${agents} | ${installs} | ${cmd} | ${desc} |`);
    }
    lines.push("");
  }

  lines.push("---");
  lines.push("");
  lines.push(
    `Список синхронизируется автоматически раз в неделю из открытого API каталога [Нейро.PRO](https://neyro.pro/skills). Предложить новый скилл можно через [Issue](./CONTRIBUTING.md).`
  );
  lines.push("");

  fs.writeFileSync(path.join(ROOT, "README.md"), lines.join("\n"), "utf8");
  console.log(`Synced ${items.length} skills across ${categories.length} categories.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
