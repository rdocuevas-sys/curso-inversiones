import { lessons } from '../lib/content';
import HomeList from '../components/HomeList';
import quizzes from '../data/quizzes.json';

export default function Home() {
  const hasQuiz: Record<string, boolean> = {};
  for (const l of lessons) {
    const q = (quizzes as Record<string, { questions?: unknown[] }>)[l.slug];
    hasQuiz[l.slug] = !!(q && q.questions && q.questions.length);
  }
  return (
    <div className="home">
      <p className="intro">
        El curso completo del sistema, para leer en cualquier momento. El <b>debate</b> (examen oral)
        sigue en Claude Code — acá aprendés la teoría y practicás con quizzes.
      </p>
      <HomeList lessons={lessons} hasQuiz={hasQuiz} />
    </div>
  );
}
