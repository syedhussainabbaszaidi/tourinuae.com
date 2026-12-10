import fs from 'node:fs';
import path from 'node:path';

export type LegacyPageData = {
  slug: string;
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  body: string;
  jsonLd: string[];
};

function getTagValue(html: string, pattern: RegExp): string {
  return html.match(pattern)?.[1]?.replace(/&amp;/g, '&').replace(/&quot;/g, '"') ?? '';
}

export function getLegacyPage(slug: string): LegacyPageData | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(process.cwd(), \`${slug} .html\`.replace(' ', ''));
  if (!fs.existsSync(file)) return null;
  const html = fs.readFileSync(file, 'utf8');
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return null;

  const jsonLd = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
    .map((match) => match[1].trim()).filter(Boolean);
  const body = bodyMatch[1]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/\s+href=(['"])index(?:\.html)?\1/gi, ' href="/"')
    .replace(/(?<![/:])assets\//g, '/assets/')
    .replace(/\bhref=(['"])([a-z0-9-]+)\1/gi, (full, _quote: string, target: string) => {
      if (target === 'index') return 'href="/"';
      return fs.existsSync(path.join(process.cwd(), \`${target} .html\`.replace(' ', ''))) ? \`href="/${target}"\` : full;
    });

  return {
    slug,
    title: getTagValue(html, /<title>([\s\S]*?)<\/title>/i),
    description: getTagValue(html, /<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i),
    canonical: getTagValue(html, /<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i),
    ogImage: getTagValue(html, /<meta\s+property=["']og:image["']\s+content=["']([^"']*)["']/i),
    body,
    jsonLd,
  };
}

export function getLegacySlugs(): string[] {
  return fs.readdirSync(process.cwd())
    .filter((name) => name.endsWith('.html') && name !== 'index.html')
    .map((name) => name.slice(0, -5))
    .filter((slug) => /^[a-z0-9-]+$/.test(slug))
    .sort();
}
