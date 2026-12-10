import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'out');
const sourcePages = fs.readdirSync(root).filter((name) => name.endsWith('.html'));
const missing = sourcePages.filter((name) => !fs.existsSync(path.join(out, name)));
if (missing.length) throw new Error('Missing exported pages: ' + missing.join(', '));
for (const required of ['assets/css/style.css', 'assets/js/main.js', 'sitemap.xml', 'robots.txt', '.htaccess']) {
  if (!fs.existsSync(path.join(out, required))) throw new Error('Missing export asset: ' + required);
}
for (const name of sourcePages) {
  const html = fs.readFileSync(path.join(out, name), 'utf8');
  if (/\b(?:src|href)=["']assets\//i.test(html)) throw new Error('Relative asset URL remains in ' + name);
  if (name !== 'index.html' && !html.includes('https://tourinuae.com/' + name.slice(0, -5))) {
    throw new Error('Clean canonical URL missing in ' + name);
  }
}
const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
if (/\.html(?:[</?]|$)/i.test(sitemap)) throw new Error('Sitemap still contains .html URLs');
console.log('Verified ' + sourcePages.length + ' exported HTML pages, shared assets, clean canonicals, sitemap and Apache rules.');
