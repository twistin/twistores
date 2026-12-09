#!/usr/bin/env node
// scripts/build-feed.mjs — Genera feed.xml (RSS 2.0) para TWISTORES
import { writeFile } from 'node:fs/promises';

const ORIGIN = 'https://twistores.vercel.app';

const ITEMS = [
  {
    title: 'Clasificador de paisaje sonoro: biofonía, antropofonía y geofonía',
    link: '/pages/ia-esc50-paisajes-sonoros.html',
    date: '2026-12-08T12:00:00Z',
    category: 'IA / Machine Learning',
    description: 'Clasificación de espectrogramas Mel en tres categorías de ecología acústica (ESC-50) con fastai y validación por folds.'
  },
  {
    title: 'Órbita sonora — TouchDesigner y SuperCollider (Vimeo)',
    link: '/pages/eventos.html#session-orbita-sonora',
    date: '2026-10-15T12:00:00Z',
    category: 'Audiovisual',
    description: 'Primer experimento audiovisual en tiempo real conectando TouchDesigner y SuperCollider.'
  },
  {
    title: 'Sesión 07: Banco de parciales y retorno espacial',
    link: '/pages/sesion-07-live-coding-banco-parciales.html',
    date: '2026-10-04T12:00:00Z',
    category: 'SuperCollider',
    description: 'Sesión de live coding con SuperCollider: fondo aditivo, eventos agudos y memoria espacial con ProxySpace, CombL y GVerb.'
  },
  {
    title: 'Venezolanos en Galicia: la Virgen de la Chinita en Ourense',
    link: '/pages/venezolanos-galicia-chinita-ourense.html',
    date: '2026-04-01T12:00:00Z',
    category: 'Investigación',
    description: 'Etnografía musical y documentación sobre la celebración de la Virgen de la Chinita en Ourense y la diáspora venezolana en Galicia.'
  },
  {
    title: 'Escenas musicales locales hoy en día: ¿una herramienta válida?',
    link: '/pages/escenas-locales.html',
    date: '2026-03-20T12:00:00Z',
    category: 'Investigación',
    description: 'Revisión crítica sobre el concepto de escena musical local, su productividad histórica y su reformulación en la era de las plataformas digitales.'
  },
  {
    title: 'El Estado del Arte Digital',
    link: '/pages/estado-del-arte-digital.html',
    date: '2026-03-05T12:00:00Z',
    category: 'Música & Tecnología',
    description: 'Historia, escenas, pedagogía y futuros de la inteligencia artificial en el arte digital.'
  },
  {
    title: 'MusicBERT: PLN e comprensión da música simbólica',
    link: '/pages/musicbert-musica-simbolica.html',
    date: '2022-04-06T12:00:00Z',
    category: 'Música & Tecnoloxía',
    description: 'MusicBERT é un modelo preentrenado a gran escala para a comprensión da música simbólica, desenvolvido por Microsoft Asia.'
  },
  {
    title: 'A música, o son e a Intelixencia Artificial',
    link: '/pages/musica-son-intelixencia-artificial.html',
    date: '2022-03-14T12:00:00Z',
    category: 'Música & Tecnoloxía',
    description: 'Da música algorítmica de Mozart ás redes neuronais de hoxe: un percorrido polo estado da Intelixencia Artificial no campo da música.'
  },
  {
    title: 'Cacofonía dun buraco negro supermasivo',
    link: '/pages/cacofonia-buraco-negro.html',
    date: '2022-03-04T12:00:00Z',
    category: 'Música & Tecnoloxía',
    description: 'Un xigantesco estampido sónico e unha profunda cacofonía periódica emanaron do buraco negro supermasivo Powehi, no centro da galaxia M87.'
  },
  {
    title: 'Music21: método computacional aplicado á musicoloxía',
    link: '/pages/music21-musicoloxia-computacional.html',
    date: '2022-02-17T12:00:00Z',
    category: 'Investigación',
    description: 'Music21 é un conxunto de ferramentas de Python para a musicoloxía computacional, desenvolvido no MIT.'
  }
];

const esc = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const lastBuildDate = new Date(ITEMS[0].date).toUTCString();
const itemsXml = ITEMS.map((item) => `    <item>
      <title>${esc(item.title)}</title>
      <link>${ORIGIN}${item.link}</link>
      <guid isPermaLink="true">${ORIGIN}${item.link}</guid>
      <pubDate>${new Date(item.date).toUTCString()}</pubDate>
      <category>${esc(item.category)}</category>
      <description>${esc(item.description)}</description>
    </item>`).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>TWISTORES — Silvino Díaz Carreras</title>
    <link>${ORIGIN}/</link>
    <atom:link href="${ORIGIN}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Música, investigación, live coding, soundscapes y proyectos de IA / Machine Learning desde Vigo.</description>
    <language>es</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

await writeFile('feed.xml', xml, 'utf-8');
console.log(`Generated feed.xml with ${ITEMS.length} items`);
