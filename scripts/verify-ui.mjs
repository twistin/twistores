// scripts/verify-ui.mjs
// Uso: CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node scripts/verify-ui.mjs http://localhost:4173 / /pages/articulos.html /pages/eventos.html /pages/soundscapes.html /pages/laboratorio-sintesis-sc.html /pages/about.html
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { mkdir } from 'node:fs/promises';

const [base = 'http://localhost:4173', ...routes] = process.argv.slice(2);
const paths = routes.length ? routes : ['/'];
const viewports = {
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1280, height: 800 } },
};
const schemes = ['light', 'dark'];
const OUT = 'verify-out';
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}
);
let failures = 0;

for (const [vpName, vpOpts] of Object.entries(viewports)) {
  for (const colorScheme of schemes) {
    const context = await browser.newContext({ ...vpOpts, colorScheme });
    await context.addInitScript((scheme) => {
      localStorage.setItem('twistores-theme', scheme);
    }, colorScheme);
    const page = await context.newPage();
    const problems = [];
    const warnings = [];
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
    page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
    page.on('requestfailed', (r) => {
      const url = r.url();
      if (url.includes('vimeo.com')) return;
      problems.push(`requestfailed: ${url} (${r.failure()?.errorText})`);
    });
    page.on('response', (r) => {
      if (r.status() >= 400 && !r.url().includes('vimeo.com')) {
        problems.push(`http ${r.status()}: ${r.url()}`);
      }
    });

    for (const path of paths) {
      await page.goto(base + path, { waitUntil: 'load' });
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      if (overflow > 0) problems.push(`scroll horizontal de ${overflow}px en ${path}`);

      const clipped = await page.evaluate(() => {
        const hides = (v) => v === 'hidden' || v === 'clip';
        return [...document.querySelectorAll('body *')]
          .filter((el) => {
            if (el.children.length || !el.textContent.trim()) return false;
            if (el.clientWidth <= 2 || el.clientHeight <= 2) return false;
            const cs = getComputedStyle(el);
            return (hides(cs.overflowX) && el.scrollWidth > el.clientWidth + 1)
                || (hides(cs.overflowY) && el.scrollHeight > el.clientHeight + 1);
          })
          .slice(0, 15)
          .map((el) => el.textContent.trim().slice(0, 50));
      });
      for (const t of clipped) warnings.push(`texto posiblemente recortado en ${path}: "${t}"`);

      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
      for (const v of axe.violations) {
        problems.push(`axe ${v.id} (${v.impact}) ×${v.nodes.length} en ${path}: ${v.help}`);
      }

      const slug = path === '/' ? 'root' : path.replace(/\W+/g, '_').replace(/^_|_$/g, '');
      await page.screenshot({ path: `${OUT}/${vpName}-${colorScheme}-${slug}.png`, fullPage: true });
    }

    const label = `${vpName} ${vpOpts.viewport.width}×${vpOpts.viewport.height} · ${colorScheme}`;
    if (problems.length || warnings.length) {
      console.log(`\n✗ ${label}`);
      for (const p of problems) console.log(`  ERROR  ${p}`);
      for (const w of warnings) console.log(`  REVISAR  ${w}`);
    } else {
      console.log(`✓ ${label}`);
    }
    failures += problems.length;
    await context.close();
  }
}

await browser.close();
console.log(`\nCapturas en ${OUT}/`);
process.exitCode = failures ? 1 : 0;
