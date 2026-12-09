#!/usr/bin/env node
// scripts/build-search-index.mjs — Genera assets/search-index.json desde las páginas HTML del sitio
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const BASE_DIR = process.argv[2] || '.';
const IGNORE = new Set(['index.html']);

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&laquo;/g, '«')
    .replace(/&raquo;/g, '»')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  );
}

function inferCategory(relPath) {
  if (relPath.startsWith('pages/ia-')) return 'IA / ML';
  if (relPath.startsWith('pages/sesion-') || relPath.includes('laboratorio') || relPath.includes('supercollider') || relPath.includes('curtis_roads')) return 'Laboratorio SC';
  if (relPath.includes('soundscapes') || relPath.includes('paisaje-sonoro')) return 'Soundscapes';
  if (relPath.includes('eventos')) return 'Live Coding';
  if (relPath.includes('about')) return 'Acerca de';
  return 'Artículos';
}

async function collectHtmlFiles() {
  const rootEntries = await readdir(BASE_DIR);
  const rootHtml = rootEntries
    .filter((f) => f.endsWith('.html') && !IGNORE.has(f))
    .map((f) => f);

  const pageEntries = await readdir(path.join(BASE_DIR, 'pages'));
  const pageHtml = pageEntries
    .filter((f) => f.endsWith('.html'))
    .map((f) => path.posix.join('pages', f));

  return [...rootHtml, ...pageHtml].sort();
}

const files = await collectHtmlFiles();
const index = [];

for (const relPath of files) {
  const html = await readFile(path.join(BASE_DIR, relPath), 'utf-8');
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);

  const rawTitle = titleMatch ? decodeEntities(titleMatch[1]) : relPath;
  const title = rawTitle.replace(/\s*[|—]\s*TWISTORES.*$/i, '').trim() || (h1Match ? stripTags(h1Match[1]) : relPath);
  const description = descMatch ? decodeEntities(descMatch[1]) : '';
  const bodySource = mainMatch ? mainMatch[0] : html;
  const headings = [...bodySource.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
    .map((m) => stripTags(m[1]))
    .filter(Boolean)
    .slice(0, 12);

  // Compact text excerpt for keyword matching (first ~600 chars of main text)
  const text = stripTags(bodySource).slice(0, 600);

  index.push({
    url: `/${relPath}`,
    title,
    category: inferCategory(relPath),
    description,
    headings: headings.join(' · '),
    text
  });
}

const outPath = path.join(BASE_DIR, 'assets/search-index.json');
await writeFile(outPath, JSON.stringify(index), 'utf-8');
console.log(`Generated ${outPath} with ${index.length} pages`);
