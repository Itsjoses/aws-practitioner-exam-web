"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { isCorrect, saveScore, type Question } from "@/lib";

type Mode = "practice" | "exam";
type Props = { scoreKey: string; title: string; questions: Question[]; timeLimitMin?: number };

const PASS_PCT = 70; // CLF-C02 passes at 700/1000

function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s<>)]+)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noreferrer">{p}</a>
        ) : (
          <span key={i}>{p.replace(/[<>]/g, "")}</span>
        ),
      )}
    </>
  );
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function Quiz({ scoreKey, title, questions, timeLimitMin }: Props) {
  const [mode, setMode] = useState<Mode | null>(timeLimitMin ? "exam" : null);
  const [started, setStarted] = useState(false);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Record<number, string[]>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [left, setLeft] = useState((timeLimitMin ?? 0) * 60);

  const finish = () => setFinished(true);

  useEffect(() => {
    if (!started || finished || !timeLimitMin) return;
    const t = setInterval(() => setLeft((l) => l - 1), 1000);
    return () => clearInterval(t);
  }, [started, finished, timeLimitMin]);
  useEffect(() => {
    if (timeLimitMin && started && !finished && left <= 0) setFinished(true);
  }, [left, started, finished, timeLimitMin]);

  const correctCount = useMemo(
    () => questions.filter((q) => isCorrect(q, picked[q.id])).length,
    [questions, picked],
  );

  useEffect(() => {
    if (finished) saveScore(scoreKey, { correct: correctCount, total: questions.length, at: Date.now() });
  }, [finished, scoreKey, correctCount, questions.length]);

  const restart = () => {
    setPicked({});
    setChecked({});
    setFlagged({});
    setIdx(0);
    setFinished(false);
    setReviewing(false);
    setStarted(false);
    setLeft((timeLimitMin ?? 0) * 60);
  };

  const flaggedQs = questions.map((q, i) => ({ q, i })).filter(({ q }) => flagged[q.id]);

  if (!started) {
    return (
      <div className="panel">
        <h1>{title}</h1>
        <p className="muted">
          {questions.length} soal{timeLimitMin ? ` · ${timeLimitMin} menit` : ""}. Lulus ≥ {PASS_PCT}%.
        </p>
        {!timeLimitMin && (
          <div className="modes">
            {(["practice", "exam"] as Mode[]).map((m) => (
              <button key={m} className={`mode ${mode === m ? "on" : ""}`} onClick={() => setMode(m)}>
                <strong>{m === "practice" ? "Practice mode" : "Exam mode"}</strong>
                <span>{m === "practice" ? "Cek jawaban & lihat penjelasan per soal." : "Jawaban baru terlihat setelah selesai."}</span>
              </button>
            ))}
          </div>
        )}
        <button className="primary" disabled={!mode} onClick={() => setStarted(true)}>Mulai</button>
        <Link href="/" className="btn">Kembali</Link>
      </div>
    );
  }

  if (finished && !reviewing) {
    const pct = Math.round((correctCount / questions.length) * 100);
    const pass = pct >= PASS_PCT;
    return (
      <div className="panel center">
        <h1>Hasil {title}</h1>
        <div className={`score ${pass ? "pass" : "fail"}`}>{pct}%</div>
        <p>{correctCount} / {questions.length} benar · {pass ? "LULUS 🎉" : "Belum lulus"}</p>
        {flaggedQs.length > 0 && (
          <div className="flaglist">
            <strong>🚩 Soal yang di-flag ({flaggedQs.length})</strong>
            <ul>
              {flaggedQs.map(({ q: fq, i }) => (
                <li key={fq.id}>
                  <button onClick={() => { setReviewing(true); setIdx(i); }}>
                    <span className={isCorrect(fq, picked[fq.id]) ? "tag ok" : "tag no"}>{isCorrect(fq, picked[fq.id]) ? "benar" : "salah"}</span>
                    {i + 1}. {fq.question.replace(/<br\s*\/?>/g, " ")}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button className="primary" onClick={() => { setReviewing(true); setIdx(0); }}>Review jawaban</button>
        <button className="btn" onClick={restart}>Ulangi</button>
        <Link href="/" className="btn">Semua exam</Link>
      </div>
    );
  }

  const q = questions[idx];
  const sel = picked[q.id] ?? [];
  const need = q.answer.length;
  const showAnswer = reviewing || (mode === "practice" && checked[q.id]);
  const locked = showAnswer;

  const toggle = (key: string) => {
    if (locked) return;
    setPicked((p) => {
      const cur = p[q.id] ?? [];
      if (need === 1) return { ...p, [q.id]: [key] };
      if (cur.includes(key)) return { ...p, [q.id]: cur.filter((k) => k !== key) };
      if (cur.length >= need) return p;
      return { ...p, [q.id]: [...cur, key] };
    });
  };

  const answered = Object.values(picked).filter((v) => v.length).length;

  return (
    <div className="panel">
      <div className="bar">
        <span>{reviewing ? "Review" : title} · Soal {idx + 1}/{questions.length}</span>
        {timeLimitMin && !reviewing && <span className={left < 300 ? "timer warn" : "timer"}>⏱ {fmt(Math.max(left, 0))}</span>}
      </div>
      <div className="progress"><div style={{ width: `${((idx + 1) / questions.length) * 100}%` }} /></div>

      <p className="q" style={{ whiteSpace: "pre-wrap" }}>{q.question.replace(/<br\s*\/?>/g, "\n")}</p>
      <button className={`flag ${flagged[q.id] ? "on" : ""}`} onClick={() => setFlagged({ ...flagged, [q.id]: !flagged[q.id] })} aria-pressed={!!flagged[q.id]}>
        🚩 {flagged[q.id] ? "Di-flag" : "Flag soal ini"}
      </button>
      <p className="muted small">{need > 1 ? `Pilih ${need} jawaban` : "Pilih 1 jawaban"}</p>

      <div className="opts">
        {q.options.map((o) => {
          const on = sel.includes(o.key);
          const right = q.answer.includes(o.key);
          const cls = showAnswer ? (right ? "right" : on ? "wrong" : "") : on ? "on" : "";
          return (
            <button key={o.key} className={`opt ${cls}`} onClick={() => toggle(o.key)} aria-pressed={on}>
              <b>{o.key}</b>
              <span>{o.text}</span>
            </button>
          );
        })}
      </div>

      {showAnswer && (
        <div className={`feedback ${isCorrect(q, sel) ? "ok" : "no"}`}>
          <strong>{isCorrect(q, sel) ? "Benar ✓" : `Salah ✗ — jawaban: ${q.answer.join(", ")}`}</strong>
          {q.explanation && <p style={{ whiteSpace: "pre-wrap" }}><Linkify text={q.explanation} /></p>}
        </div>
      )}

      <div className="nav">
        <button className="btn" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>← Sebelumnya</button>
        {mode === "practice" && !reviewing && !checked[q.id] && (
          <button className="primary" disabled={sel.length !== need} onClick={() => setChecked({ ...checked, [q.id]: true })}>Cek jawaban</button>
        )}
        {idx < questions.length - 1 ? (
          <button className="btn" onClick={() => setIdx(idx + 1)}>Berikutnya →</button>
        ) : reviewing ? (
          <button className="primary" onClick={() => setReviewing(false)}>Kembali ke hasil</button>
        ) : (
          <button className="primary" onClick={() => {
            if (answered < questions.length && !confirm(`${questions.length - answered} soal belum dijawab. Selesai sekarang?`)) return;
            finish();
          }}>Selesai</button>
        )}
      </div>

      <div className="dots">
        {questions.map((x, i) => {
          const done = (picked[x.id] ?? []).length > 0;
          const st = finished || reviewing ? (isCorrect(x, picked[x.id]) ? "right" : "wrong") : done ? "done" : "";
          return <button key={x.id} className={`dot ${st} ${i === idx ? "cur" : ""} ${flagged[x.id] ? "flagged" : ""}`} onClick={() => setIdx(i)} aria-label={`Soal ${i + 1}`}>{i + 1}</button>;
        })}
      </div>
    </div>
  );
}
