"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { readScores, type Scores } from "@/lib";

export default function ExamList({ exams }: { exams: { id: number; title: string; count: number }[] }) {
  const [scores, setScores] = useState<Scores>({});
  useEffect(() => setScores(readScores()), []);
  return (
    <div className="grid">
      {exams.map((e) => {
        const s = scores[`exam-${e.id}`];
        const pct = s ? Math.round((s.correct / s.total) * 100) : null;
        return (
          <Link key={e.id} href={`/exam/${e.id}`} className="card">
            <strong>{e.title}</strong>
            <span className="muted">{e.count} soal</span>
            {pct !== null && <span className={pct >= 70 ? "pill pass" : "pill fail"}>Best {pct}%</span>}
          </Link>
        );
      })}
    </div>
  );
}
