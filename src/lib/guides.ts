import type { CollectionEntry } from 'astro:content';
import { site, DRAFT } from '../config/site';

export const areaLabel = { 'real-estate': 'Real Estate', 'estate-planning': 'Estate Planning' } as const;

export const guideUrl = (g: CollectionEntry<'guides'>) =>
  g.data.kind === 'practice' ? `/${g.data.area}/${g.id}/` : `/guides/${g.id}/`;

export const byOrder = (a: CollectionEntry<'guides'>, b: CollectionEntry<'guides'>) => a.data.order - b.data.order;

const todoSpan = /\s*<span class="todo">.*?<\/span>/g;

/**
 * FAQ answers as they should appear: with their "To confirm" notes while DRAFT is on,
 * without them once the site is live. A question whose answer is only a note is dropped.
 */
export const shownFaqs = (faqs: { q: string; a: string }[]) =>
  DRAFT ? faqs : faqs.map((f) => ({ ...f, a: f.a.replace(todoSpan, '').trim() })).filter((f) => f.a);

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '').trim();

export function faqSchema(faqs: { q: string; a: string }[]) {
  // Answers that are still placeholders are left out of the data Google reads.
  const ready = shownFaqs(faqs).filter((f) => !f.a.includes('class="todo"'));
  if (!ready.length) return [];
  return [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ready.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  }];
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
