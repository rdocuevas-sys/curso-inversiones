'use client';
// Progreso local (localStorage) — un solo usuario, sin backend, funciona offline.
const READ = 'curso:leidas';
const PASS = 'curso:quiz';

function load(key: string): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(window.localStorage.getItem(key) || '{}');
  } catch {
    return {};
  }
}
function save(key: string, v: Record<string, boolean>) {
  window.localStorage.setItem(key, JSON.stringify(v));
}

export const getRead = () => load(READ);
export const getPassed = () => load(PASS);

export function markRead(slug: string, val = true) {
  const r = load(READ);
  if (val) r[slug] = true;
  else delete r[slug];
  save(READ, r);
}
export function markPassed(slug: string) {
  const p = load(PASS);
  p[slug] = true;
  save(PASS, p);
}
export function isRead(slug: string) {
  return !!load(READ)[slug];
}
export function isPassed(slug: string) {
  return !!load(PASS)[slug];
}
