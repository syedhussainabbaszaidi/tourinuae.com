import type { Metadata } from 'next';
import { getLegacyPage } from '../lib/legacy';

export function generateMetadata(): Metadata {
  const page = getLegacyPage('index');
  if (!page) return { title: 'TourInUAE | Dubai Tours' };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.canonical || '/' },
    openGraph: { title: page.title, description: page.description, url: page.canonical || '/', images: page.ogImage ? [page.ogImage] : [] },
  };
}

export default function HomePage() {
  const page = getLegacyPage('index');
  if (!page) throw new Error('The existing homepage source index.html was not found.');
  return (
    <>
      {page.jsonLd.map((json, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />)}
      <div id="legacy-page" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.body }} />
    </>
  );
}
