import fs from 'node:fs';
import path from 'node:path';

export default function (eleventyConfig) {
  // Passthrough static assets & root files
  eleventyConfig.addPassthroughCopy('assets');
  eleventyConfig.addPassthroughCopy('style.css');
  eleventyConfig.addPassthroughCopy('robots.txt');
  eleventyConfig.addPassthroughCopy('sitemap.xml');
  eleventyConfig.addPassthroughCopy('curtis_roads_capitulos.html');
  eleventyConfig.addPassthroughCopy('espectros-formas-onda-supercollider.html');
  eleventyConfig.addPassthroughCopy('registro-artistas-kairos.html');

  // Passthrough legacy pages/*.html that have NOT yet been migrated to src/pages/
  const migratedPages = new Set(
    fs.existsSync('src/pages')
      ? fs.readdirSync('src/pages').map((f) => path.parse(f).name + '.html')
      : []
  );
  if (fs.existsSync('pages')) {
    for (const file of fs.readdirSync('pages')) {
      if (file.endsWith('.html') && !migratedPages.has(file)) {
        eleventyConfig.addPassthroughCopy({ [`pages/${file}`]: `pages/${file}` });
      }
    }
  }

  // Collection: ML / IA projects ordered newest first
  eleventyConfig.addCollection('mlProjects', (collectionApi) => {
    return collectionApi
      .getFilteredByTag('mlProject')
      .sort((a, b) => new Date(b.data.dateISO || b.date) - new Date(a.data.dateISO || a.date));
  });

  // RFC 822 date filter for RSS feed.xml
  eleventyConfig.addFilter('rfc822', (iso) => new Date(iso).toUTCString());

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      data: '_data',
      output: '_site'
    },
    templateFormats: ['njk', 'md', 'html'],
    htmlTemplateEngine: false,
    markdownTemplateEngine: 'njk'
  };
}
