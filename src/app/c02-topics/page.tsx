import Quiz from "@/components/Quiz";
import extra from "@data/extra.json";
import type { Question } from "@/lib";

export default function C02TopicsPage() {
  return (
    <>
      <p className="muted small">
        Soal original buatan sendiri untuk topik CLF-C02 yang kurang di bank soal lama: AI/ML, generative AI, sustainability, dan layanan baru. Urutan soal dikelompokkan per topik.
      </p>
      <Quiz scoreKey="c02-topics" title="Topik Baru C02" questions={extra as Question[]} />
    </>
  );
}
