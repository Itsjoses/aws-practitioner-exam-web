// Usage: node scripts/parse-exams.mjs <dir-with-pe-N.md> -> writes data/exams.json
import fs from "node:fs";
import path from "node:path";
import { classify } from "./domains.mjs";

const srcDir = process.argv[2];
if (!srcDir) throw new Error("usage: parse-exams.mjs <source-dir>");

// Source quirks: the answer key lists two answers but the question never says "choose two".
const CHOOSE_TWO = [[22, 25]];

const exams = [];
const warnings = [];

for (let n = 1; n <= 23; n++) {
  const lines = fs.readFileSync(path.join(srcDir, `pe-${n}.md`), "utf8").split("\n");
  const questions = [];
  let cur = null;
  let inDetails = false;
  let expl = [];
  const flush = () => {
    if (cur && expl.length) cur.explanation = expl.join("\n").replace(/^\s*\n|\n\s*$/g, "").trim() || undefined;
    expl = [];
  };
  for (const raw of lines) {
    const q = raw.match(/^(\d+)\.\s+(.*)$/);
    const opt = raw.match(/^\s+-\s+([A-F])\.\s+(.*)$/);
    const ans = raw.match(/Correct answer:\s*([A-F](?:[\s,]*(?:and\s+)?[A-F])*)(?![A-Za-z])/i);
    if (q) {
      flush();
      inDetails = false;
      cur = { id: questions.length + 1, question: q[2].trim(), options: [], answer: [] };
      questions.push(cur);
    } else if (!cur) {
      continue;
    } else if (/<details/.test(raw)) {
      inDetails = true;
    } else if (/<\/details>/.test(raw)) {
      inDetails = false;
      flush();
    } else if (inDetails) {
      if (ans) cur.answer = ans[1].toUpperCase().match(/[A-F]/g);
      else if (/^\s*Explanation:?\s*$/i.test(raw)) continue;
      else expl.push(raw.replace(/^\s{2,6}/, "").replace(/^Explanation:\s*/i, ""));
    } else if (opt) {
      cur.options.push({ key: opt[1], text: opt[2].trim() });
    } else if (raw.trim() && cur.options.length === 0) {
      cur.question += "\n" + raw.trim();
    }
  }
  flush();
  for (const q of questions) {
    if (q.options.length < 2 || q.answer.length === 0 || q.answer.some((a) => !q.options.find((o) => o.key === a)))
      warnings.push(`exam ${n} q${q.id}: options=${q.options.length} answer=${q.answer}`);
  }
  for (const [en, qn] of CHOOSE_TWO)
    if (en === n) questions[qn - 1].question += " (Choose two.)";
  for (const q of questions) q.domain = classify(q).domain;
  exams.push({ id: n, title: `Practice Exam ${n}`, questions });
}

fs.writeFileSync("data/exams.json", JSON.stringify(exams));
console.log(exams.map((e) => e.questions.length).join(","), "total", exams.reduce((s, e) => s + e.questions.length, 0));
console.log("warnings:", warnings.length, warnings.slice(0, 20));
