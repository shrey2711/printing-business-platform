// Tests for the edge middleware's routing decisions.
//
// Written after finding that every URL carrying a file extension answered HTTP
// 200 with the full homepage. The matcher excluded `.*\.[a-zA-Z0-9]+$` so real
// assets would skip the middleware, but that also meant an unknown /page.html
// never reached the 404 branch and fell through to the SPA rewrite.
//
// That is a soft 404, and it mattered on this domain specifically: it had a
// previous life as an affiliate site whose URLs ended in .html, so every one of
// those old spam URLs was answering 200 with Apex's homepage instead of telling
// Google they were gone.
//
// WHAT THIS CAN AND CANNOT PROVE. The bug was in `config.matcher`, not in the
// function — the function's 404 branch was always correct, it just never ran for
// these paths. Vercel applies the matcher, so only a live request can prove that
// half; `npm run check:404s` does it against the deploy.
//
// What this file guards is the dangerous side of the fix. Widening the matcher
// means real files now reach the middleware, and a gap in STATIC_FILES would
// 404 a sitemap or robots.txt — far worse than the soft 404 being fixed. It
// caught exactly that during development: the manifest was generated before the
// sitemaps were written, so all six of them plus feed.xml were missing from it.
//
// The middleware is a pure function of the Request, so this calls it directly —
// no network, and it runs in `npm test`.
//
// Run: node scripts/test-middleware.mjs

import middleware from '../middleware.js';
import { STATIC_FILES, KNOWN_ROUTES } from '../src/generated/routes.js';
import { GONE_LOCATION_PATHS } from '../src/data/goneLocations.js';
import { CATEGORY_QUERY_REDIRECTS } from '../src/lib/categoryQueryRedirects.js';

const ORIGIN = 'https://www.apextradeshow.com';
const fails = [];
let ran = 0;

const call = (path, origin = ORIGIN) => middleware(new Request(origin + path));

const check = (name, fn) => {
  ran++;
  try {
    const problem = fn();
    if (problem) fails.push(`${name}: ${problem}`);
  } catch (e) {
    fails.push(`${name}: threw ${e.message}`);
  }
};

const expect404 = (path) => {
  const res = call(path);
  if (res === undefined) return `${path} passed through — the SPA rewrite would answer 200 with the homepage`;
  if (res.status !== 404) return `${path} returned ${res.status}, expected 404`;
  if (!/noindex/i.test(res.headers.get('x-robots-tag') || '')) return `${path} 404s without x-robots-tag: noindex`;
  return null;
};
const expectServed = (path) => {
  const res = call(path);
  if (res !== undefined) return `${path} was intercepted with ${res.status} — it is a real file and must be served`;
  return null;
};

// --- the defect this file exists for ----------------------------------------
check('an unapproved banner city URL 404s', () => expect404('/banners/edmonton'));
check('an unknown .html path 404s', () => expect404('/spam-page.html'));
check('an unknown .php path 404s', () => expect404('/nonexistent.php'));
check('an old affiliate URL 404s', () => expect404('/ejaculation-trainer-alpha-package.html'));
check('an unknown .xml path 404s', () => expect404('/not-a-real-sitemap.xml'));
check('a fake verification file 404s', () => expect404('/google1234567890abcdef.html'));
check('a made-up asset path 404s', () => expect404('/logo.png'));
check('an unknown font file 404s', () => expect404('/fonts/not-a-real-font.woff2'));
check('the display font is in the static manifest and is served', () => {
  const path = '/fonts/plus-jakarta-sans-latin-500-800.woff2';
  if (!STATIC_FILES.has(path)) return `${path} is missing from STATIC_FILES — production middleware would 404 the preloaded font`;
  return expectServed(path);
});

// --- and the things that must keep working ----------------------------------
check('every real root file is served', () => {
  const broken = [...STATIC_FILES].map(expectServed).filter(Boolean);
  return broken.length ? broken.join('; ') : null;
});
check('robots.txt is served', () => expectServed('/robots.txt'));
check('the sitemap index is served', () => expectServed('/sitemap.xml'));
check('the locations sitemap is served', () => expectServed('/sitemap-locations.xml'));
check('the merchant feed is served', () => expectServed('/feed.xml'));

check('the manifest is not empty', () => {
  if (STATIC_FILES.size === 0) return 'STATIC_FILES is empty — every root file would 404';
  for (const f of ['/robots.txt', '/sitemap.xml', '/favicon.png']) {
    if (!STATIC_FILES.has(f)) return `${f} is missing from STATIC_FILES`;
  }
  return null;
});

// --- unchanged behaviour ----------------------------------------------------
check('a known page is passed through', () => expectServed('/custom-canopy-tents-los-angeles'));
check('the homepage is passed through', () => expectServed('/'));
check('an unknown extensionless route still 404s', () => expect404('/no-such-route'));

check('a sample of real routes all pass through', () => {
  const sample = [...KNOWN_ROUTES].filter((r) => r !== '/').slice(0, 40);
  const broken = sample.map(expectServed).filter(Boolean);
  return broken.length ? `${broken.length} known route(s) intercepted, e.g. ${broken[0]}` : null;
});

check('redirects still win over the 404', () => {
  const res = call('/design');
  if (res === undefined) return '/design was not redirected';
  if (res.status !== 301) return `/design returned ${res.status}, expected 301`;
  const to = res.headers.get('location') || '';
  if (!to.endsWith('/artwork-guidelines')) return `/design redirected to ${to}`;
  return null;
});

check('non-www still redirects to www', () => {
  const res = call('/products', 'https://apextradeshow.com');
  if (res === undefined) return 'the apex domain was not redirected';
  if (res.status !== 301) return `returned ${res.status}, expected 301`;
  if (!(res.headers.get('location') || '').startsWith('https://www.apextradeshow.com/products')) {
    return `redirected to ${res.headers.get('location')}`;
  }
  return null;
});

check('uppercase path redirects 301 to lowercase', () => {
  const res = call('/PRODUCTS/canopy-tent-10x10');
  if (res === undefined) return '/PRODUCTS/canopy-tent-10x10 was not intercepted';
  if (res.status !== 301) return `returned ${res.status}, expected 301`;
  if (!res.headers.get('location')?.endsWith('/products/canopy-tent-10x10')) {
    return `redirected to ${res.headers.get('location')}, expected /products/canopy-tent-10x10`;
  }
  return null;
});

check('a trailing slash resolves to the same decision', () => {
  const a = call('/custom-canopy-tents-los-angeles');
  const b = call('/custom-canopy-tents-los-angeles/');
  if ((a === undefined) !== (b === undefined)) return 'the trailing-slash form is treated differently';
  return null;
});

// --- location pages removed for good: 410 Gone (src/data/goneLocations.js) --
const expect410 = (path) => {
  const res = call(path);
  if (res === undefined) return `${path} passed through — it would be served (200)`;
  if (res.status !== 410) return `${path} returned ${res.status}, expected 410`;
  if (res.headers.get('location')) return `${path} carries a Location header — a 410 is not a redirect`;
  return null;
};
check('the gone list holds the 64 removed location URLs', () =>
  GONE_LOCATION_PATHS.length === 64 && new Set(GONE_LOCATION_PATHS).size === 64 ? null : `${GONE_LOCATION_PATHS.length} entries`);
check('every gone location URL answers 410', () => {
  const broken = GONE_LOCATION_PATHS.map(expect410).filter(Boolean);
  return broken.length ? `${broken.length} wrong, e.g. ${broken[0]}` : null;
});
check('a gone URL with a trailing slash answers 410', () => expect410('/trade-show-displays/boston/'));
check('a gone URL with a query string answers 410', () => expect410('/locations/arizona?utm_source=x'));
check('the 410 body is HTML with no robots noindex', () => {
  const res = call('/custom-banners-atlanta');
  if (!/text\/html/.test(res.headers.get('content-type') || '')) return `content-type ${res.headers.get('content-type')}`;
  if (res.headers.get('x-robots-tag')) return `x-robots-tag ${res.headers.get('x-robots-tag')}`;
  return null;
});
check('no gone URL is a known route (it would have a prerendered file)', () => {
  const hit = GONE_LOCATION_PATHS.filter((p) => KNOWN_ROUTES.has(p));
  return hit.length ? hit.join(', ') : null;
});
check('the kept location pages are still served', () => {
  const kept = ['/locations', '/step-and-repeat-backdrop-chicago', '/custom-canopy-tents-chicago', '/custom-banners-los-angeles',
    '/locations/colorado', '/locations/indiana', '/locations/louisiana', '/locations/massachusetts', '/locations/tennessee',
    '/trade-show-displays/chicago', '/trade-show-displays/los-angeles', '/trade-show-displays/vancouver', '/trade-show-displays/las-vegas',
    '/trade-show-displays/toronto', '/trade-show-canopies/edmonton', '/trade-show-canopies/seattle', '/locations/california',
    '/trade-show-canopies/miami', '/trade-show-displays/orlando', '/trade-show-displays/new-york', '/banners/calgary', '/banners/winnipeg',
    '/trade-show-displays/dallas', '/trade-show-canopies/houston', '/banners/toronto', '/banners/vancouver'];
  const broken = kept.map(expectServed).filter(Boolean);
  return broken.length ? broken.join('; ') : null;
});
check('retired location URLs still 301 (unchanged by the removal)', () => {
  const res = call('/locations/arizona/phoenix');
  if (res === undefined || res.status !== 301) return `/locations/arizona/phoenix returned ${res && res.status}`;
  return null;
});

// DEV-15: these five used to 301 onto a URL that answers 410. Each is now one
// hop to a live state page, and that state page is served (not redirected).
check('canopy city URLs 301 once to the live state page', () => {
  const hops = [
    ['/trade-show-canopies/atlanta', '/locations/georgia'],
    ['/trade-show-canopies/dallas', '/locations/texas'],
    ['/trade-show-canopies/las-vegas', '/locations/nevada'],
    ['/trade-show-canopies/orlando', '/locations/florida'],
    ['/locations/texas/dallas', '/locations/texas']
  ];
  const problems = [];
  for (const [source, dest] of hops) {
    const res = call(source);
    if (!res || res.status !== 301) {
      problems.push(`${source} returned ${res && res.status}`);
      continue;
    }
    let loc;
    try { loc = new URL(res.headers.get('location') || ''); } catch { problems.push(`${source} bad Location`); continue; }
    if (loc.pathname !== dest) problems.push(`${source} -> ${loc.pathname}, expected ${dest}`);
    const next = call(dest);
    if (next !== undefined) problems.push(`${dest} answered ${next.status} after the 301`);
  }
  return problems.length ? problems.join('; ') : null;
});

// --- /products?category=<id> → the category's landing page -----------------
// Only the exact path with that single parameter. Everything else still
// serves /products (canonical stays /products; robots rules are unchanged).
const expectCategoryRedirect = (search, destPath) => {
  const res = call(`/products?${search}`);
  if (res === undefined) return `/products?${search} was not redirected`;
  if (res.status !== 301) return `/products?${search} returned ${res.status}, expected 301`;
  let loc;
  try { loc = new URL(res.headers.get('location') || ''); } catch { return `bad Location ${res.headers.get('location')}`; }
  if (loc.origin !== ORIGIN) return `origin ${loc.origin}`;
  if (loc.pathname !== destPath) return `path ${loc.pathname}, expected ${destPath}`;
  if (loc.search) return `query was kept: ${loc.search}`;
  return null;
};
check('each catalog category with a landing page 301s to that page', () => {
  const broken = Object.entries(CATEGORY_QUERY_REDIRECTS)
    .map(([id, dest]) => expectCategoryRedirect(`category=${encodeURIComponent(id)}`, dest))
    .filter(Boolean);
  return broken.length ? broken.join('; ') : null;
});
check('category redirect targets are served, not redirected again', () => {
  const broken = [...new Set(Object.values(CATEGORY_QUERY_REDIRECTS))].map(expectServed).filter(Boolean);
  return broken.length ? broken.join('; ') : null;
});
check('a category query redirect drops the query string', () =>
  expectCategoryRedirect('category=tents', '/custom-canopies'));
check('a trailing slash on /products still 301s the category query', () => {
  const res = call('/products/?category=backdrops');
  if (!res || res.status !== 301) return `returned ${res && res.status}`;
  if (!res.headers.get('location')?.endsWith('/backdrops')) return `location ${res.headers.get('location')}`;
  return null;
});
check('the bare /products catalog is still served', () => expectServed('/products'));
check('a category with no landing page is still served', () => expectServed('/products?category=accessories'));
check('an unknown category value is still served', () => expectServed('/products?category=not-a-category'));
check('an empty category value is still served', () => expectServed('/products?category='));
check('a category query plus another parameter is still served', () =>
  expectServed('/products?category=tents&utm_source=google'));
check('a repeated category parameter is still served', () =>
  expectServed('/products?category=tents&category=backdrops'));
check('a category query on another path is not rewritten to a landing page', () => {
  const res = call('/products/canopy-tent-10x10?category=tents');
  if (res !== undefined) return `product URL intercepted with ${res.status}`;
  return null;
});
check('category query matching is case-sensitive', () => expectServed('/products?category=Tents'));

if (fails.length) {
  console.error(`\n✗ MIDDLEWARE FAILED — ${fails.length}/${ran}:`);
  fails.forEach((f) => console.error(`  ✗ ${f}`));
  process.exit(1);
}
console.log(
  `✓ MIDDLEWARE OK — ${ran} assertions: unknown paths 404 whether or not they carry a file extension, ` +
  `all ${STATIC_FILES.size} real root files are still served, redirects still take precedence, ` +
  `and all ${GONE_LOCATION_PATHS.length} removed location pages answer 410.`
);
