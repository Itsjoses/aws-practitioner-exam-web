import ExamList from "@/components/ExamList";
import { allExams } from "@/lib";

export default function Home() {
  const total = allExams.reduce((s, e) => s + e.questions.length, 0);
  return (
    <>
      <h1>AWS Certified Cloud Practitioner</h1>
      <p className="muted">
        {allExams.length} practice exam · {total} soal. Pilih satu exam, atau coba <a href="/domains">Latihan per Domain</a> <a href="/c02-topics">Topik Baru C02</a> (AI/ML, generative AI, sustainability), dan <a href="/mock">Mock Exam</a> (65 soal acak, 90 menit seperti ujian asli).
      </p>
      <ExamList exams={allExams.map((e) => ({ id: e.id, title: e.title, count: e.questions.length }))} />
    </>
  );
}
