'use client';
import { useState } from 'react';
import { markPassed } from '../lib/progress';

export type QuizData = {
  questions: { q: string; options: string[]; answer: number; explain?: string }[];
};

export default function Quiz({ slug, quiz }: { slug: string; quiz: QuizData }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [sent, setSent] = useState(false);
  const total = quiz.questions.length;
  const correct = quiz.questions.filter((q, i) => picked[i] === q.answer).length;
  const passed = sent && correct >= Math.ceil(total * 0.6);

  function submit() {
    setSent(true);
    if (correct >= Math.ceil(total * 0.6)) markPassed(slug);
  }

  return (
    <section className="quiz">
      <h2>🧠 Quiz — fija los conceptos</h2>
      {quiz.questions.map((q, i) => (
        <div key={i} className="q">
          <p className="qtext">
            {i + 1}. {q.q}
          </p>
          {q.options.map((opt, j) => {
            const chosen = picked[i] === j;
            const showRight = sent && j === q.answer;
            const showWrong = sent && chosen && j !== q.answer;
            return (
              <button
                key={j}
                className={`opt${chosen ? ' chosen' : ''}${showRight ? ' right' : ''}${showWrong ? ' wrong' : ''}`}
                onClick={() => !sent && setPicked((p) => ({ ...p, [i]: j }))}
                disabled={sent}
              >
                {opt}
              </button>
            );
          })}
          {sent && q.explain && <p className="explain">💡 {q.explain}</p>}
        </div>
      ))}
      {!sent ? (
        <button className="primary" onClick={submit} disabled={Object.keys(picked).length < total}>
          Corregir
        </button>
      ) : (
        <div className={`result ${passed ? 'ok' : 'no'}`}>
          {passed ? '✅ ' : '🔁 '}
          {correct}/{total} correctas. {passed ? '¡Módulo aprobado!' : 'Repasá y volvé a intentar.'}
          <button
            className="ghost"
            onClick={() => {
              setSent(false);
              setPicked({});
            }}
          >
            Reintentar
          </button>
        </div>
      )}
    </section>
  );
}
