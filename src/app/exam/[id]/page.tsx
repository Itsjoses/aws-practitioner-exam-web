import { notFound } from "next/navigation";
import Quiz from "@/components/Quiz";
import { allExams } from "@/lib";

export function generateStaticParams() {
  return allExams.map((e) => ({ id: String(e.id) }));
}

export default async function ExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exam = allExams.find((e) => String(e.id) === id);
  if (!exam) notFound();
  return <Quiz scoreKey={`exam-${exam.id}`} title={exam.title} questions={exam.questions} />;
}
