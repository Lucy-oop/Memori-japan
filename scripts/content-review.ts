// Burmese review round-trip for the built-in content.
//
//   npm run content:export -- N3 1-2      → content-review/N3-w1-2.csv
//   npm run content:apply -- content-review/N3-w1-2.csv
//
// The reviewer fills the `my_corrected` column (leave it empty when the
// Burmese is fine). `apply` replaces each corrected string in the content
// source files, everywhere that exact Burmese string appears.
//
// Runs on Node 24 (built-in TypeScript type stripping).

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { GoiCard, GrammarPattern, KanjiCard } from "../src/content/types.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "src", "content");

type Row = { id: string; field: string; ja: string; en: string; my: string; my_corrected: string };

async function loadLevelFiles(level: string) {
  const dir = join(contentDir, level.toLowerCase());
  const mod = async <T>(file: string, name: string): Promise<T[]> => {
    try {
      return (await import(join(dir, file)))[name] as T[];
    } catch {
      return [];
    }
  };
  const L = level.toUpperCase();
  return {
    kanji: await mod<KanjiCard>("kanji.ts", `${L}_KANJI`),
    goi: await mod<GoiCard>("goi.ts", `${L}_GOI`),
    grammar: await mod<GrammarPattern>("grammar.ts", `${L}_GRAMMAR`),
  };
}

function rowsFor(content: Awaited<ReturnType<typeof loadLevelFiles>>, weeks: [number, number]): Row[] {
  const inRange = (w: number) => w >= weeks[0] && w <= weeks[1];
  const rows: Row[] = [];
  const push = (id: string, field: string, ja: string, en: string, my: string) =>
    rows.push({ id, field, ja, en, my, my_corrected: "" });

  for (const k of content.kanji.filter((k) => inRange(k.week))) {
    push(k.id, "meaningMy", k.compound, k.meaningEn, k.meaningMy);
    k.parts.forEach((p, i) => push(k.id, `parts[${i}].meaningMy`, p.char, p.meaningEn, p.meaningMy));
  }
  for (const g of content.goi.filter((g) => inRange(g.week))) {
    push(g.id, "meaningMy", g.kanji ?? g.kana, g.meaningEn, g.meaningMy);
    push(g.id, "example.my", g.example.ja, g.example.en, g.example.my);
  }
  for (const p of content.grammar.filter((p) => inRange(p.week))) {
    push(p.id, "meaningMy", p.pattern, p.meaningEn, p.meaningMy);
    push(p.id, "explanationMy", p.pattern, p.explanationEn, p.explanationMy);
    for (const q of p.questions) push(q.id, "translationMy", q.full, q.translationEn, q.translationMy);
    for (const s of p.sakubun) push(s.id, "my", s.answer, s.en, s.my);
  }
  return rows;
}

const COLUMNS: (keyof Row)[] = ["id", "field", "ja", "en", "my", "my_corrected"];

function toCsv(rows: Row[]): string {
  const cell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  // BOM so spreadsheet apps open the Burmese as UTF-8.
  return "﻿" + [COLUMNS.join(","), ...rows.map((r) => COLUMNS.map((c) => cell(r[c])).join(","))].join("\n") + "\n";
}

function parseCsv(text: string): Row[] {
  const src = text.replace(/^﻿/, "");
  const records: string[][] = [];
  let field = "";
  let record: string[] = [];
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"' && src[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      record.push(field);
      field = "";
    }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      record.push(field);
      if (record.some((f) => f !== "")) records.push(record);
      record = [];
      field = "";
    } else field += c;
  }
  if (field !== "" || record.length) records.push([...record, field]);
  const [header, ...body] = records;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h.trim(), r[i] ?? ""])) as Row);
}

async function exportBatch(level: string, range: string) {
  const [a, b] = range.split("-").map(Number);
  const weeks: [number, number] = [a || 1, b || a || 6];
  const rows = rowsFor(await loadLevelFiles(level), weeks);
  const outDir = join(root, "content-review");
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, `${level.toUpperCase()}-w${weeks[0]}-${weeks[1]}.csv`);
  writeFileSync(file, toCsv(rows));
  console.log(`Wrote ${rows.length} rows → ${file}`);
}

function applyCorrections(csvPath: string) {
  const rows = parseCsv(readFileSync(csvPath, "utf8")).filter((r) => r.my_corrected?.trim() && r.my_corrected.trim() !== r.my);
  if (rows.length === 0) return console.log("No corrections found.");
  const files = readdirSync(contentDir, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts") && f !== "types.ts" && f !== "index.ts")
    .map((f) => join(contentDir, f));
  const sources = new Map(files.map((f) => [f, readFileSync(f, "utf8")]));
  const literal = (s: string) => JSON.stringify(s);
  for (const r of rows) {
    const from = literal(r.my);
    const to = literal(r.my_corrected.trim());
    let hits = 0;
    for (const [f, src] of sources) {
      const n = src.split(from).length - 1;
      if (n > 0) {
        sources.set(f, src.split(from).join(to));
        hits += n;
      }
    }
    console.log(`${hits > 0 ? "✓" : "✗ not found"}  ${r.id} ${r.field}${hits > 1 ? ` (${hits} places)` : ""}`);
  }
  for (const [f, src] of sources) writeFileSync(f, src);
  console.log("Done. Run `npm test` to re-validate the content.");
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === "export" && args[0]) await exportBatch(args[0], args[1] ?? "1-6");
else if (cmd === "apply" && args[0]) applyCorrections(args[0]);
else {
  console.log("Usage:\n  npm run content:export -- N3 1-2\n  npm run content:apply -- content-review/N3-w1-2.csv");
  process.exitCode = 1;
}
