// Location URLs that no longer exist. Pages that cannot carry enough
// city-specific copy to be >=80% unique are removed instead of being left
// as noindex stubs: they 301 to the closest page that does exist, passing
// their links on, and nothing links to them any more.
//
// One definition for the prerenderer (writes no file), the edge middleware
// (301s), the SPA (client-side redirect) and the link lists (omit the link).
// To bring a page back, give it enough copy: it leaves this set on its own
// (state: add LOCAL_FACTS + STATE_OUTDOOR; category page: cityPagePlan clears
// the uniqueness bar).
import { territories, slugify } from './states.js';
import { INDEXED_STATES, STATES_WITH_PAGES_BEFORE_GONE } from './stateContent.js';
import { isGonePath } from './goneLocations.js';
import { SEO_CITIES, LOCAL_CATEGORIES } from './citySeo.js';
import { CITY_DETAIL } from './cityDetail.js';
import { cityPagePlan } from './cityPagePlan.js';
import { productPageFor } from './cityProductPages.js';

const HUB = LOCAL_CATEGORIES.find((l) => l.slug === 'trade-show-displays');
const planOf = (city, lc) => cityPagePlan(city, lc, CITY_DETAIL[city.slug]);

// INDEXED_STATES already leaves out the state pages in goneLocations.js (410).
export const isStateLive = (stateSlug) => INDEXED_STATES.has(stateSlug);
// Crawl budget (2026-10). Two more cuts so a new domain's few crawls land on
// the pages that matter:
//  - In the cities that have product × city pages, the category × city page
//    targets the same search as the product page (/banner-stands/chicago vs
//    /retractable-banner-stands-chicago). The category page goes; it 301s to
//    the product page.
//  - Backdrop and table-cover city pages elsewhere are the thinnest and have
//    the least demand. They go; they 301 to the city hub.
// None of these had a click or an impression in Search Console over 90 days.
const THIN_CATEGORIES = new Set(['trade-show-backdrops', 'table-covers']);

// Batch 1 (2026-12-23) opens only these Location × Product URLs for the two
// newly added cities. Other Edmonton/Toronto category combinations stay gated
// until a later batch, even if uniqueness would otherwise pass.
const BATCH1_CITY_CATEGORIES = {
  edmonton: new Set(['trade-show-canopies']),
  toronto: new Set(['trade-show-displays'])
};

// Batch 2 opened /banners/calgary and /banners/winnipeg. Batch 3 adds
// /banners/toronto and /banners/vancouver. Every other /banners/<city> stays
// unrouted (404) and is not given a 301.
const BATCH2_BANNER_CITIES = new Set(['calgary', 'winnipeg', 'toronto', 'vancouver']);

// Whether a category x city page existed before the 2026-10-28 removal. Only
// the redirect generator below uses this, so retired URLs keep the 301
// destinations they already had (owner rule: do not change those redirects).
const categoryCityPlanned = (catSlug, citySlug) => {
  if (catSlug === 'banners') return BATCH2_BANNER_CITIES.has(citySlug);
  const city = SEO_CITIES.find((c) => c.slug === citySlug);
  const lc = LOCAL_CATEGORIES.find((l) => l.slug === catSlug);
  if (!(city && lc && city.tier <= 2 && planOf(city, lc).indexable)) return false;
  if (productPageFor(catSlug, citySlug)) return false;
  if (THIN_CATEGORIES.has(catSlug)) return false;
  const batch1 = BATCH1_CITY_CATEGORIES[citySlug];
  if (batch1 && !batch1.has(catSlug)) return false;
  // Batch 1 must not newly expose pages that were already redirected on main.
  if (catSlug === 'trade-show-displays' && citySlug === 'nashville') return false;
  return true;
};

// A live page: planned, and not one of the 410 pages in goneLocations.js.
export const isCategoryCityLive = (catSlug, citySlug) =>
  categoryCityPlanned(catSlug, citySlug) && !isGonePath(`/${catSlug}/${citySlug}`);

let cache = null;
// [{ source, destination }] for every removed location URL (301).
//
// Computed against the pages that existed BEFORE the 2026-10-28 removal, so it
// is byte-identical to what it was: the gone (410) pages are not added here,
// and redirects that point at a page that is now gone keep pointing there
// until the owner decides what they should do (see the PR for the list).
export function removedLocationRedirects() {
  if (cache) return cache;
  const out = [];
  for (const s of territories) {
    const live = STATES_WITH_PAGES_BEFORE_GONE.has(s.slug);
    if (!live) out.push({ source: `/locations/${s.slug}`, destination: '/locations' });
    for (const c of s.cities) {
      const seo = SEO_CITIES.find((x) => x.slug === slugify(c) && x.stateSlug === s.slug);
      const dest = seo
        ? (categoryCityPlanned('trade-show-displays', seo.slug) ? `/trade-show-displays/${seo.slug}` : '/trade-show-displays')
        : (live ? `/locations/${s.slug}` : '/locations');
      out.push({ source: `/locations/${s.slug}/${slugify(c)}`, destination: dest });
    }
  }
  for (const lc of LOCAL_CATEGORIES) {
    // Unapproved /banners/<city> URLs stay 404 rather than gaining a new 301.
    if (lc.slug === 'banners') continue;
    for (const city of SEO_CITIES) {
      if (categoryCityPlanned(lc.slug, city.slug)) continue;
      const hubLive = categoryCityPlanned(HUB.slug, city.slug);
      const product = productPageFor(lc.slug, city.slug);
      out.push({
        source: `/${lc.slug}/${city.slug}`,
        destination: product || (lc.slug !== HUB.slug && hubLive ? `/${HUB.slug}/${city.slug}` : (lc.slug === HUB.slug ? `/${HUB.slug}` : lc.hub || `/${lc.slug}`))
      });
    }
  }
  // Five sources whose previous target now returns 410. Live state pages only.
  const retarget = {
    '/trade-show-canopies/atlanta': '/locations/georgia',
    '/trade-show-canopies/dallas': '/locations/texas',
    '/trade-show-canopies/las-vegas': '/locations/nevada',
    '/trade-show-canopies/orlando': '/locations/florida',
    '/locations/texas/dallas': '/locations/texas'
  };
  for (const row of out) if (retarget[row.source]) row.destination = retarget[row.source];
  // Keep pre-existing legacy destinations unchanged. Batch 1 only restores the
  // two 410 display URLs and adds new Edmonton/Toronto category URLs.
  const preserve = {
    '/locations/alberta/edmonton': '/locations/alberta',
    '/locations/ontario/toronto': '/locations/ontario'
  };
  for (const row of out) if (preserve[row.source]) row.destination = preserve[row.source];
  cache = out;
  return out;
}
export const removedRedirectFor = (path) => removedLocationRedirects().find((r) => r.source === path) || null;
