'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Markdown from './Markdown';
import Quiz, { QuizData } from './Quiz';
import { isRead, markRead } from '../lib/progress';

export default function LessonReader({
  slug,
  md,
  quiz,
}: {
  slug: string;
  md: string;
  quiz: QuizData | null;
}) {
  const [read, setRead] = useState(false);
  useEffect(() => setRead(isRead(slug)), [slug]);

  function toggle() {
    const next = !read;
    setRead(next);
    markRead(slug, next);
  }

  return (
    <article>
      <Link href="/" className="back">
        ← Volver
      </Link>
      <Markdown>{md}</Markdown>

      <button className={`markbtn ${read ? 'done' : ''}`} onClick={toggle}>
        {read ? '✓ Leída (marcar pendiente)' : 'Marcar como leída'}
      </button>

      {quiz && quiz.questions?.length > 0 && <Quiz slug={slug} quiz={quiz} />}

      <Link href="/" className="back bottom">
        ← Volver al índice
      </Link>
    </article>
  );
}
