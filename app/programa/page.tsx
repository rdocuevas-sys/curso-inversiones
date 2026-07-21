import { notFound } from 'next/navigation';
import Link from 'next/link';
import { programa, readMd } from '../../lib/content';
import Markdown from '../../components/Markdown';

export default function ProgramaPage() {
  if (!programa) notFound();
  const md = readMd(programa.file);
  return (
    <article>
      <Link href="/" className="back">
        ← Volver
      </Link>
      <Markdown>{md}</Markdown>
      <Link href="/" className="back bottom">
        ← Volver al índice
      </Link>
    </article>
  );
}
