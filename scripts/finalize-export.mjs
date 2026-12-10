import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const out = path.join(root, 'out');
const rules = path.join(root, '.htaccess');
if (!fs.existsSync(out)) throw new Error('Next.js export output folder was not created.');
if (fs.existsSync(rules)) fs.copyFileSync(rules, path.join(out, '.htaccess'));
