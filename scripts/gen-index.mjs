// Genera data/lessons.json escaneando content/*.md (título = 1er '# ', slug del nombre).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const CONTENT = path.join(ROOT, 'content');

const slugify = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '')      // quita acentos
    .toLowerCase()
    .replace(/\.md$/, '')
    .replace(/[^a-z0-9]+/g, '-')                           // no-alfanumérico -> guion
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');

const files = fs.readdirSync(CONTENT).filter((f) => f.endsWith('.md'));
const lessons = files.map((file) => {
  const raw = fs.readFileSync(path.join(CONTENT, file), 'utf8');
  const h1 = raw.split('\n').find((l) => l.trim().startsWith('# '));
  const title = (h1 ? h1.replace(/^#\s+/, '') : file.replace(/\.md$/, '')).trim();
  const numMatch = file.match(/^(\d+)/);
  const order = numMatch ? parseInt(numMatch[1], 10) : 99;
  const isPrograma = /programa maestro/i.test(title) || /^00/.test(file);
  return { slug: slugify(file), title, file, order, isPrograma };
});

// desempata el doble "06" por nombre de archivo
lessons.sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));
fs.mkdirSync(path.join(ROOT, 'data'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'data', 'lessons.json'), JSON.stringify(lessons, null, 2));
console.log(`lessons.json: ${lessons.length} archivos (${lessons.filter((l) => l.isPrograma).length} programa)`);
