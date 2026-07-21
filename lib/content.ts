import fs from 'node:fs';
import path from 'node:path';
import lessonsData from '../data/lessons.json';

export type Lesson = {
  slug: string;
  title: string;
  file: string;
  order: number;
  isPrograma?: boolean;
};

const CONTENT = path.join(process.cwd(), 'content');
const all = lessonsData as Lesson[];

export const lessons: Lesson[] = all
  .filter((l) => !l.isPrograma)
  .sort((a, b) => a.order - b.order);

export const programa: Lesson | undefined = all.find((l) => l.isPrograma);

export function getLesson(slug: string): Lesson | undefined {
  return all.find((l) => l.slug === slug);
}

export function readMd(file: string): string {
  return fs.readFileSync(path.join(CONTENT, file), 'utf8');
}
