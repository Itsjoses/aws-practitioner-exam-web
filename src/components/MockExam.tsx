"use client";
import { useEffect, useState } from "react";
import Quiz from "./Quiz";
import { questionsByDomain, shuffle, type Domain, type Question } from "@/lib";

// CLF-C02 domain split of a 65-question exam (24/30/34/12%).
const SPLIT: [Domain, number][] = [[1, 16], [2, 19], [3, 22], [4, 8]];

export default function MockExam() {
  const [qs, setQs] = useState<Question[] | null>(null);
  useEffect(() => {
    const picked = SPLIT.flatMap(([d, n]) => shuffle(questionsByDomain(d)).slice(0, n));
    setQs(shuffle(picked).map((q, i) => ({ ...q, id: i + 1 })));
  }, []);
  if (!qs) return <p className="muted">Menyiapkan soal…</p>;
  return <Quiz scoreKey="mock" title="Mock Exam" questions={qs} timeLimitMin={90} />;
}
