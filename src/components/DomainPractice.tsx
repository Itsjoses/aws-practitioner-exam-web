"use client";
import { useState } from "react";
import Quiz from "./Quiz";
import { DOMAINS, questionsByDomain, shuffle, type Domain, type Question } from "@/lib";

const COUNTS = [10, 20, 30, 65, "all"] as const;
type Count = (typeof COUNTS)[number];

export default function DomainPractice() {
  const [domain, setDomain] = useState<Domain>(1);
  const [count, setCount] = useState<Count>(20);
  const [run, setRun] = useState<{ qs: Question[]; n: number; d: Domain } | null>(null);

  const pool = questionsByDomain(domain);
  const total = count === "all" ? pool.length : Math.min(count, pool.length);

  if (run) {
    const d = DOMAINS.find((x) => x.id === run.d)!;
    return (
      <>
        <button className="btn" onClick={() => setRun(null)}>← Ganti domain</button>
        <Quiz key={run.n} scoreKey={`domain-${run.d}-${run.qs.length}`} title={`Domain ${d.id}: ${d.name}`} questions={run.qs} />
      </>
    );
  }

  return (
    <>
      <h1>Latihan per Domain</h1>
      <p className="muted">Pilih domain ujian yang mau dipelajari. Soal diambil acak dari semua exam (soal duplikat digabung).</p>

      <div className="modes">
        {DOMAINS.map((d) => (
          <button key={d.id} className={`mode ${domain === d.id ? "on" : ""}`} onClick={() => setDomain(d.id)}>
            <strong>Domain {d.id}: {d.name} · {d.weight} ujian</strong>
            <span>{d.topics} — {questionsByDomain(d.id).length} soal</span>
          </button>
        ))}
      </div>

      <p><strong>Jumlah soal</strong></p>
      <div className="chips">
        {COUNTS.map((c) => (
          <button key={c} className={`chip ${count === c ? "on" : ""}`} onClick={() => setCount(c)}>
            {c === "all" ? `Semua (${pool.length})` : c}
          </button>
        ))}
      </div>
      {typeof count === "number" && count > pool.length && (
        <p className="muted small">Domain ini cuma punya {pool.length} soal, jadi semuanya yang dipakai.</p>
      )}

      <button className="primary" onClick={() => setRun({ qs: shuffle(pool).slice(0, total).map((q, i) => ({ ...q, id: i + 1 })), n: Date.now(), d: domain })}>
        Mulai {total} soal
      </button>
      <p className="muted small">Catatan: pengelompokan soal ke domain dibuat otomatis dengan kata kunci, jadi ada kemungkinan beberapa soal nyasar.</p>
    </>
  );
}
