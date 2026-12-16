// Dates for the non-blog pages Ahrefs classed as articles.
//
// datePublished is the commit that introduced the page title:
//   size guides — d5efb5a, 2026-08-07
//   artwork guidelines — b96051b, 2026-08-10
// dateModified is that URL's content lastmod in scripts/data/sitemap-lastmod.json.
// prerender.mjs exits if a modified date here drifts from the manifest.
// Nothing in this file is a guessed date.

export const CONTENT_DATES = {
  '/artwork-guidelines': { published: '2026-08-10', modified: '2026-09-04' },
  '/sizes/10x10': { published: '2026-08-07', modified: '2026-09-16' },
  '/sizes/10x15': { published: '2026-08-07', modified: '2026-11-24' },
  '/sizes/10x20': { published: '2026-08-07', modified: '2026-08-20' }
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function formatIsoDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return '';
  return `${MONTHS[Number(m[2]) - 1]} ${Number(m[3])}, ${m[1]}`;
}
