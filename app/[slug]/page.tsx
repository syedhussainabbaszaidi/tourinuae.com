import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLegacyPage, getLegacySlugs } from '../../lib/legacy';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getLegacySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegacyPage(slug);
  if (!page) return { title: 'Page not found | TourInUAE' };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.canonical || '/' + slug },
    openGraph: { title: page.title, description: page.description, url: page.canonical || '/' + slug, images: page.ogImage ? [page.ogImage] : [] },
  };
}

export default async function LegacyRoute({ params }: Props) {
  const { slug } = await params;
  const page = getLegacyPage(slug);
  if (!page) notFound();
  return (
    <>
      {page.jsonLd.map((json, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />)}
      <div id="legacy-page" style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.body }} />
    </>
  );
}
