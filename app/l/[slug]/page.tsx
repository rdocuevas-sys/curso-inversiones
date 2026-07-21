import { notFound } from 'next/navigation';
import { lessons, getLesson, readMd } from '../../../lib/content';
import LessonReader from '../../../components/LessonReader';
import quizzes from '../../../data/quizzes.json';
import type { QuizData } from '../../../components/Quiz';

export function generateStaticParams() {
  return lessons.map((l) => ({ slug: l.slug }));
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const lesson = getLesson(params.slug);
  if (!lesson) notFound();
  const md = readMd(lesson.file);
  const quiz = (quizzes as Record<string, QuizData>)[params.slug] || null;
  return <LessonReader slug={lesson.slug} md={md} quiz={quiz} />;
}
