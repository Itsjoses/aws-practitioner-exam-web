import exams from "@data/exams.json";

export type Option = { key: string; text: string };
export type Question = { id: number; question: string; options: Option[]; answer: string[]; explanation?: string; domain: Domain };
export type Domain = 1 | 2 | 3 | 4;
export type Exam = { id: number; title: string; questions: Question[] };

export const allExams = exams as Exam[];

export const SCORE_KEY = "clf-scores";
export type Score = { correct: number; total: number; at: number };
export type Scores = Record<string, Score>;

export function readScores(): Scores {
  try {
    return JSON.parse(localStorage.getItem(SCORE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function saveScore(key: string, score: Score) {
  try {
    const all = readScores();
    if (!all[key] || all[key].correct / all[key].total <= score.correct / score.total) all[key] = score;
    localStorage.setItem(SCORE_KEY, JSON.stringify(all));
  } catch {}
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const isCorrect = (q: Question, picked: string[] = []) =>
  picked.length === q.answer.length && q.answer.every((a) => picked.includes(a));

export const DOMAINS: { id: Domain; name: string; weight: string; topics: string }[] = [
  { id: 1, name: "Cloud Concepts", weight: "24%", topics: "Manfaat cloud, Well-Architected, CAF, migrasi, prinsip desain" },
  { id: 2, name: "Security and Compliance", weight: "30%", topics: "Shared responsibility, IAM, enkripsi, Shield/WAF, compliance" },
  { id: 3, name: "Cloud Technology and Services", weight: "34%", topics: "Compute, storage, database, network, global infrastructure" },
  { id: 4, name: "Billing, Pricing, and Support", weight: "12%", topics: "Model harga, cost tools, Organizations, support plan" },
];

// The source repeats many questions across exams; collapse them for domain practice.
export function questionsByDomain(domain: Domain): Question[] {
  const seen = new Set<string>();
  const out: Question[] = [];
  for (const e of allExams)
    for (const q of e.questions) {
      if (q.domain !== domain) continue;
      const key = q.question.toLowerCase().replace(/\W+/g, " ").trim();
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(q);
    }
  return out;
}
