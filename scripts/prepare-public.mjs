import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const publicDir = path.join(root, 'public');
fs.mkdirSync(publicDir, { recursive: true });

// Preserve the existing production asset paths exactly during the Next.js migration.
const assetsSource = path.join(root, 'assets');
if (fs.existsSync(assetsSource)) {
  fs.cpSync(assetsSource, path.join(publicDir, 'assets'), { recursive: true, force: true });
}

for (const name of ['favicon.ico', 'robots.txt', 'sitemap.xml', 'site.webmanifest']) {
  const source = path.join(root, name);
  if (fs.existsSync(source)) fs.copyFileSync(source, path.join(publicDir, name));
}
