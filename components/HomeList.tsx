'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Lesson } from '../lib/content';
import { getRead, getPassed } from '../lib/progress';

export default function HomeList({ lessons, hasQuiz }: { lessons: Lesson[]; hasQuiz: Record<string, boolean> }) {
  const [read, setRead] = useState<Record<string, boolean>>({});
  const [passed, setPassed] = useState<Record<string, boolean>>({});
  useEffect(() => {
    setRead(getRead());
    setPassed(getPassed());
  }, []);

  const total = lessons.length;
  const done = lessons.filter((l) => read[l.slug]).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <>
      <div className="progress">
        <div className="bar">
          <div className="fill" style={{ width: `${pct}%` }} />
        </div>
        <span>
          {done}/{total} lecciones leídas
        </span>
      </div>

      <Link href="/programa/" className="programa-card">
        🎓 <b>Programa Maestro</b> — la hoja de ruta de cero a gestor
        <span className="chev">›</span>
      </Link>

      <h2 className="section">Lecciones</h2>
      <ul className="lessons">
        {lessons.map((l) => (
          <li key={l.slug}>
            <Link href={`/l/${l.slug}/`}>
              <span className="lt">{l.title}</span>
              <span className="badges">
                {hasQuiz[l.slug] && <em className={`quizdot ${passed[l.slug] ? 'ok' : ''}`}>Q</em>}
                {read[l.slug] && <em className="done">✓</em>}
                <span className="chev">›</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
