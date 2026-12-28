// Post-build prerender: writes a static HTML file per public route so crawlers
// get real content (H1, description, price, internal links) + unique meta +
// JSON-LD in the initial HTML — without a full SSR framework. React still
// hydrates on top for the interactive app.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { ogVariantPath } from './lib/og-image.mjs';
import { createLastmodResolver } from './lib/sitemap-lastmod.mjs';
import { fileURLToPath } from 'url';

import { listProducts, getProduct, startingPriceFor, priceDisplayFor } from '../backend/data/products.js';
import { getProductFaqs } from '../backend/data/faqs.js';
import { productComparison, joinNames } from '../backend/lib/productCompare.js';
import { STATIC_ARTICLES } from '../backend/data/staticArticles.js';
import { territories, slugify } from '../src/data/states.js';
import { brand } from '../src/config/brand.js';
// Size / use-case landing pages target the winnable long tail (size x use case
// x location) — head terms belong to 15-20 year old domains.
import { SIZES } from '../src/data/canopy.js';
import { SOLUTIONS, splitRich } from '../src/data/solutions.js';
import { applyMeta } from './lib/seo-meta.mjs';
import { PAGES } from '../src/data/pages.js';
import { CATEGORY_PAGES, SUBCATEGORIES } from '../src/data/categoryPages.js';
import {
  BOOTH_PACKAGES_META, BOOTH_PACKAGES, SHOP_INDIVIDUALLY,
  BOOTH_USE_CASES, BOOTH_FAQS, BOOTH_COMPONENT_SLUGS
} from '../src/data/boothPackages.js';
import { LOCAL_CATEGORIES, SEO_CITIES, cityDisplaysTitle, cityCatTitle, cityCatDescription, cityBreadcrumb, cityWithAbbr, cityVenueName, cityVenueWithAbbr } from '../src/data/citySeo.js';
import { PRODUCTS_GUIDE, QUOTED_DISPLAY_CARDS } from '../src/data/productsGuide.js';
import { cityPagePlan } from '../src/data/cityPagePlan.js';
import {
  isBatch1Page, BATCH1_VENUES, DEFAULT_KIT, CALCULATOR_DISCLAIMER, PROOF_POINTS, proofPointsFor
} from '../src/data/batch1LocationPages.js';
import {
  isBatch2Page, batch2PageFor, BATCH2_VENUES, richHtml as batch2RichHtml
} from '../src/data/batch2LocationPages.js';
import {
  isBatch3Page, batch3PageFor, batch3PageForPath, batch3CityProductPage, BANNER_PAGE_CITIES,
  defaultBatch3Kit, venuesForPath
} from '../src/data/batch3LocationPages.js';
import { removedLocationRedirects, isStateLive, isCategoryCityLive } from '../src/data/removedLocations.js';
import { GONE_LOCATION_PATHS, isGonePath } from '../src/data/goneLocations.js';
import { CITY_PRODUCT_PAGES, nationalCategoryFor } from '../src/data/cityProductPages.js';
import { LANDING_PAGES } from '../src/data/landingPages.js';
import {
  PRIORITY_STATES, INDEXED_STATES, stateContent, ORDERING_STEPS, LOCAL_FACTS, BUYING_GUIDE_NOTE, STATE_OUTDOOR, STATE_LOCAL_BUYING, distinctIntro,
  SIZE_COMPARISON, OUTDOOR_CONSIDERATIONS, ARTWORK_NOTES, STATE_FAQS
} from '../src/data/stateContent.js';
import { cityDetailFor } from '../src/data/cityDetail.js';
import { cityCategoryRobots, indexableLocationPaths, isStateIndexable } from '../src/data/indexability.js';
import { RESOURCES_META, RESOURCE_CATEGORIES } from '../src/data/resources.js';
import {
  TENT_RULES_PATH, TENT_RULES_META, TENT_RULES_FINDINGS, TENT_RULES_BANDS,
  TENT_RULES, TENT_CHECKLIST, TENT_RULES_FAQ
} from '../src/data/tentRules.js';
import { guidesForCategory, productsForGuide, CITY_BOOTH_GUIDES } from '../src/data/internalLinks.js';
import { relatedPostsFor } from '../src/lib/relatedPosts.js';
import { contextLinksFor } from '../src/data/contextualLinks.js';
import { productPolicyNote } from '../src/data/warranty.js';
import { offerMerchantPolicy } from './lib/offerPolicy.mjs';
import { CONTENT_DATES, formatIsoDate } from '../src/data/contentDates.js';
import { STATE_REGION_LINKS } from '../src/data/stateRegionLinks.js';
import { loadPublishedPosts, loadContentMap, loadSeoMap, loadRedirects, loadPricingOverrides, loadApprovedReviews, cmsLoad } from './buildData.mjs';
import {
  postsForBlogIndex,
  blogPageCount,
  sliceBlogPage,
  blogCanonicalPath,
  blogListingTitle,
  blogListingDescription,
  blogListingLead,
  blogListingDigest,
  paginationLinks,
  blogRelLinks,
  blogListingJsonLd
} from '../src/lib/blogPagination.js';
import { ratingSummary } from '../backend/lib/reviews.js';
import { resolveContent, resolveList } from '../src/data/content.js';
import { wrapPaintShell, shouldPaintPrerender } from './lib/prerender-paint.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PUBLIC_DIR = join(__dirname, '..', 'public');
const ORIGIN = brand.origin;
const BRAND = brand.name;

// Article dates must stay the sitemap's content lastmod, not a hand-typed copy
// that drifts the next time sitemap-lastmod.json is regenerated.
{
  const manifest = JSON.parse(readFileSync(join(__dirname, 'data', 'sitemap-lastmod.json'), 'utf8'));
  for (const [path, dates] of Object.entries(CONTENT_DATES)) {
    const lm = manifest.urls?.[path]?.lastmod;
    if (lm !== dates.modified || !dates.published || dates.published > dates.modified) {
      console.error(`contentDates ${path}: published ${dates.published}, modified ${dates.modified}, sitemap lastmod ${lm}`);
      process.exit(1);
    }
  }
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8');

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Article JSON-LD for the informational pages Ahrefs classed as articles
// (artwork guidelines and the three canopy size guides). Dates come from
// CONTENT_DATES. The author is the brand, which is the name on the page.
function articleJsonLd({ path, headline, description, image }) {
  const dates = CONTENT_DATES[path];
  if (!dates) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    ...(image ? { image } : {}),
    datePublished: dates.published,
    dateModified: dates.modified,
    author: { '@type': 'Organization', name: BRAND },
    publisher: {
      '@type': 'Organization',
      name: BRAND,
      logo: { '@type': 'ImageObject', url: `${ORIGIN}/images/logo.png` }
    },
    mainEntityOfPage: `${ORIGIN}${path}`
  };
}

function articleMetaHtml(path) {
  const dates = CONTENT_DATES[path];
  if (!dates) return '';
  return `<p class="article-meta">Published <time datetime="${dates.published}">${esc(formatIsoDate(dates.published))}</time>. Updated <time datetime="${dates.modified}">${esc(formatIsoDate(dates.modified))}</time>.</p>`;
}

function regionNavHtml(slug) {
  const parts = STATE_REGION_LINKS[slug];
  if (!parts) return '';
  const inner = parts.map((part) => (
    typeof part === 'string' ? esc(part) : `<a href="${part.to}">${esc(part.label)}</a>`
  )).join('');
  return `<nav aria-label="Other regions"><p>${inner}</p></nav>`;
}

// A guide paragraph is either a plain string or a list of strings and
// { to, label } links, so a sentence can point at a related page without
// putting raw HTML in the data. Strings stay escaped.
function inlineHtml(value) {
  const parts = Array.isArray(value) ? value : [value];
  return parts.map((part) => {
    if (part == null) return '';
    if (typeof part === 'string') return esc(part);
    if (part.to && part.label) return `<a href="${esc(part.to)}">${esc(part.label)}</a>`;
    return '';
  }).join('');
}

// [[/path|label]] in solution copy. Same splitter the React page uses.
const richHtml = (text) => splitRich(text).map((part) =>
  part.to ? `<a href="${esc(part.to)}">${esc(part.label)}</a>` : esc(part.text)
).join('');

// Keep SEO titles within ~60 chars. Source strings hold raw "&", so .length
// equals the rendered length. Drop the optional tail first, then the brand
// suffix, so a long name (e.g. a long province) never overflows the title.
// Fit to 60: Google cuts the SERP title around 600px / ~60 characters, so a
// 62-char title reliably loses its last word.
const fitTitle = (main, tail = '') => {
  const withAll = `${main}${tail} | ${BRAND}`;
  if (withAll.length <= 60) return withAll;
  const withBrand = `${main} | ${BRAND}`;
  return withBrand.length <= 60 ? withBrand : main;
};

// Shared crawlable navigation, on every prerendered page.
const NAV = `<nav aria-label="Primary">
  <a href="/">Home</a>
  <a href="/products">All Products</a>
  <a href="/trade-show-displays">Trade Show Displays</a>
  <a href="/seg-displays">SEG Displays</a>
  <a href="/tension-fabric-displays">Tension Fabric Displays</a>
  <a href="/pop-up-displays">Pop-Up Displays</a>
  <a href="/custom-canopies">Custom Canopies</a>
  <a href="/banner-stands">Banner Stands</a>
  <a href="/backdrops">Backdrops</a>
  <a href="/table-covers">Table Covers</a>
  <a href="/rigid-signs">Rigid Signs</a>
  <a href="/marketing-essentials">Marketing Essentials</a>
  <a href="/channel-letters">Channel Letters</a>
  <a href="/trade-show-booth-packages">Booth Packages</a>
  <a href="/locations">Locations</a>
  <a href="/resources">Learning Center</a>
  <a href="/blog">Blog</a>
  <a href="/quote">Get a Quote</a>
  <a href="/contact">Contact</a>
</nav>`;

// Crawlable trust/company links on every prerendered page — mirrors the site
// footer so search engines see identifiable business information everywhere.
const FOOTER = `<nav aria-label="Company">
  <a href="/trade-show-displays">Trade Show Displays</a>
  <a href="/seg-displays">SEG Displays</a>
  <a href="/tension-fabric-displays">Tension Fabric Displays</a>
  <a href="/pop-up-displays">Pop-Up Displays</a>
  <a href="/about">About Apex Trade Show</a>
  <a href="/artwork-guidelines">Artwork Guidelines</a>
  <a href="/shipping">Shipping</a>
  <a href="/returns">Returns</a>
  <a href="/warranty">Warranty</a>
  <a href="/privacy">Privacy</a>
  <a href="/terms">Terms</a>
  <a href="/contact">Contact</a>
</nav>`;

// Contextual in-body links (src/data/contextualLinks.js), same text as ContextLinks.jsx.
const contextLinksHtml = (path) => contextLinksFor(path)
  .map((segs) => `<p>${segs.map((s) => (typeof s === 'string' ? esc(s) : `<a href="${esc(s.to)}">${esc(s.label)}</a>`)).join('')}</p>`)
  .join('');

// Populated by top-level await before the render loop runs.
let seoMap = {};
let contentMap = {};

// Editable copy, resolved against the same defaults the React app uses, so the
// prerendered HTML a crawler sees matches what a visitor sees. Routes run after
// contentMap is loaded, so these are safe to call inside a route builder.
const cms = (key) => resolveContent(contentMap, key);
const cmsList = (key) => resolveList(contentMap, key);

// The template is dist/index.html, which vite build regenerates. Running this
// script twice without a rebuild in between reads an ALREADY prerendered page as
// the template: the <div id="root"></div> placeholder is gone, so every route
// silently keeps the previous run's body while still applying its own title.
// That produces pages that look built and are wrong, so refuse instead.
if (!template.includes('<div id="root"></div>')) {
  console.error('prerender: dist/index.html has already been prerendered.');
  console.error('  Run "npm run build" (vite build regenerates the template) rather than this script alone.');
  process.exit(1);
}

// Serialise structured data for embedding in a <script> element.
//
// JSON.stringify does NOT escape "</script>": the HTML parser ends the element
// at that byte sequence regardless of JSON syntax, so a value containing it
// would close the block and let whatever follows be parsed as markup. Editors
// supply FAQ answers, breadcrumb titles and whole JSON-LD blocks through the
// CMS, which makes this reachable by anyone with author access.
//
// Escaping < > & as unicode escapes keeps the JSON equivalent while removing
// every way out of the element. U+2028/U+2029 are legal in JSON strings but
// terminate a line in JavaScript, which breaks the parse.
function jsonLdSafe(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function render({ path, publicPath, title, description, body, jsonLd, jsonLdId, robots, canonical: canonicalArg, image, imageAlt, preloadImage, seed, extraHead }) {
  // Per-route SEO overrides from the dashboard win over the page's own values.
  // Lookup is the write path, not publicPath, so a /blog override cannot leak
  // onto /blog?page=2 (whose file is written at /blog/page/2).
  const o = seoMap[path];
  if (o) {
    if (o.title) title = o.title;
    if (o.description) description = o.description;
    if (o.robots) robots = o.robots;
    if (o.jsonld) jsonLd = o.jsonld;
    if (o.og_image_path) image = o.og_image_path;

    // Replace the page's visible H1. Only the FIRST h1 is touched: a page has
    // exactly one, and the audit gates fail the build if that stops being true.
    if (o.h1) {
      body = body.replace(/<h1([^>]*)>[\s\S]*?<\/h1>/, (_m, attrs) => `<h1${attrs}>${esc(o.h1)}</h1>`);
    }

    // schema_type re-labels the page's main entity without discarding the rest
    // of the structured data the route already built.
    if (o.schema_type && jsonLd && typeof jsonLd === 'object') {
      // Routes emit either one node or an array of them. Relabel the page's own
      // entity and leave the site-level and navigational nodes alone, or a page
      // would claim to be a WebSite.
      const SITE_LEVEL = ['WebSite', 'OnlineStore', 'Organization', 'BreadcrumbList'];
      if (Array.isArray(jsonLd)) {
        const i = jsonLd.findIndex((n) => n && !SITE_LEVEL.includes(n['@type']));
        if (i !== -1) jsonLd = jsonLd.map((n, k) => (k === i ? { ...n, '@type': o.schema_type } : n));
      } else {
        jsonLd = { ...jsonLd, '@type': o.schema_type };
      }
    }

    // An editor-supplied FAQ replaces the route's own rather than sitting beside
    // it: two FAQPage blocks on one page is worse than either alone.
    if (Array.isArray(o.faq_schema) && o.faq_schema.length && jsonLd) {
      if (Array.isArray(jsonLd)) jsonLd = jsonLd.filter((n) => !n || n['@type'] !== 'FAQPage');
      else if (jsonLd['@type'] === 'FAQPage') jsonLd = null;
    }

    // A page's own label in its breadcrumb trail, for when the H1 is too long
    // to read well as a crumb. Only the last crumb — the ancestors belong to
    // the pages they point at.
    if (o.breadcrumb_title && jsonLd) {
      const lists = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(
        (n) => n && n['@type'] === 'BreadcrumbList' && Array.isArray(n.itemListElement)
      );
      for (const list of lists) {
        const last = list.itemListElement[list.itemListElement.length - 1];
        if (last) last.name = o.breadcrumb_title;
      }
    }
  }
  // Priority: dashboard override > per-route canonicalArg (e.g. a blog post that
  // canonicalises to another article) > the page itself.
  // publicPath is the URL visitors and crawlers see when it differs from the
  // file path (blog listing page 2+ is written under /blog/page/N and served
  // at /blog?page=N). og:url follows that public URL.
  const locPath = publicPath || path;
  const url = ORIGIN + locPath;
  const canonical = o?.canonical || canonicalArg || url;
  // Function-replacer based tag rewriting (see scripts/lib/seo-meta.mjs) — never
  // `$1…$2` strings, so a "$140" in a value can't be read as a capture-group ref.
  let html = applyMeta(template, {
    title,
    description,
    canonical,
    url,
    socialTitle: title.replace(new RegExp(`\\s*\\|\\s*${BRAND.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`), '')
  });
  // Social titles default to the SEO title and description (applyMeta already
  // set them). These override only when the editor wants the share card to read
  // differently from the search result.
  if (o?.og_title) {
    html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, (_m, a, b) => a + esc(o.og_title) + b);
    html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, (_m, a, b) => a + esc(o.og_title) + b);
  }
  if (o?.og_description) {
    html = html.replace(/(<meta property="og:description" content=")[^"]*(")/, (_m, a, b) => a + esc(o.og_description) + b);
    html = html.replace(/(<meta name="twitter:description" content=")[^"]*(")/, (_m, a, b) => a + esc(o.og_description) + b);
  }

  // Route-specific raster OG image (reuse real product/gallery photos). The
  // template ships a generic 1200×630 raster as the fallback; when a page
  // supplies its own we swap og:image + twitter:image. The hardcoded 1200×630
  // dimensions are kept only when the image really is that size — i.e. when a
  // social variant was used — and dropped otherwise.
  if (image) {
    // Prefer the 1200x630 social variant when one has been generated (see
    // scripts/gen-og-images.mjs). Product photos are square, and a square image
    // in a summary_large_image card gets centre-cropped to 1.91:1 — the variant
    // letterboxes the whole photo instead. Falls back to the original when no
    // variant exists, so a new image is never broken by this.
    // Callers pass either a site-relative path or an already-absolute URL on
    // our own origin (e.g. CANOPY_OG), so normalise before looking for a variant.
    const localPath = image.startsWith(`${ORIGIN}/`)
      ? image.slice(ORIGIN.length)
      : (/^https?:/.test(image) ? null : image);
    const variant = localPath && localPath.startsWith('/images/') && !localPath.startsWith('/images/og')
      ? ogVariantPath(localPath)
      : null;
    const usedVariant = Boolean(variant && existsSync(join(PUBLIC_DIR, variant.replace(/^\//, ''))));
    if (usedVariant) image = variant;
    const absImg = /^https?:/.test(image) ? image : ORIGIN + image;
    html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, (_m, a, b) => a + esc(absImg) + b);
    html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, (_m, a, b) => a + esc(absImg) + b);
    if (imageAlt) html = html.replace(/(<meta property="og:image:alt" content=")[^"]*(")/, (_m, a, b) => a + esc(imageAlt) + b);
    // A social variant is exactly 1200×630, so the template's dimensions still
    // hold and are worth keeping — they let a scraper lay the card out before
    // it has fetched the image. Any other image may be a different size, so the
    // honest move is to drop them rather than ship a wrong number.
    if (!usedVariant) {
      html = html.replace(/\s*<meta property="og:image:width"[^>]*>/, '').replace(/\s*<meta property="og:image:height"[^>]*>/, '');
    }
  }
  // LCP preload: start fetching the above-the-fold hero image before the JS
  // bundle parses, so it isn't discovered late (only where a page sets it).
  // A string preloads one URL; an object preloads a responsive set
  // ({ srcset, sizes, type }) so phones fetch the small file.
  if (preloadImage && typeof preloadImage === 'object') {
    // href is the fallback for browsers without imagesrcset support.
    html = html.replace('</head>', `<link rel="preload" as="image" href="${esc(preloadImage.href)}" type="${esc(preloadImage.type)}" imagesrcset="${esc(preloadImage.srcset)}" imagesizes="${esc(preloadImage.sizes)}" fetchpriority="high">\n</head>`);
  } else if (preloadImage) {
    html = html.replace('</head>', `<link rel="preload" as="image" href="${esc(preloadImage)}" fetchpriority="high">\n</head>`);
  }
  if (robots) {
    html = html.replace('</head>', `<meta name="robots" content="${robots}">\n</head>`);
  }
  if (jsonLd) {
    const idAttr = jsonLdId ? ` id="${esc(jsonLdId)}"` : '';
    const script = `<script type="application/ld+json"${idAttr}>${jsonLdSafe(jsonLd)}</script>`;
    html = html.replace('</head>', `${script}\n</head>`);
  }
  if (extraHead) {
    html = html.replace('</head>', `${extraHead}\n</head>`);
  }
  // Editor-authored FAQ entries become FAQPage schema. Added as its own block
  // rather than merged, so it cannot damage the structured data a route built,
  // and skipped when the route already emits its own FAQPage.
  if (o?.faq_schema) {
    const rows = (Array.isArray(o.faq_schema) ? o.faq_schema : [])
      .filter((f) => f && (f.question || f.q) && (f.answer || f.a));
    if (rows.length) {
      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: rows.map((f) => ({
          '@type': 'Question',
          name: f.question || f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.answer || f.a }
        }))
      };
      html = html.replace('</head>', `<script type="application/ld+json">${jsonLdSafe(faqLd)}</script>\n</head>`);
    }
  }
  // Prerendered content lives inside #root. Inner pages paint the real header,
  // hero and footer so first layout matches the hydrated page; React then
  // replaces the shell once the route chunk has rendered.
  const painted = wrapPaintShell({ path, body, nav: NAV, crawlFooter: FOOTER, cms, cmsList });
  html = html.replace('<div id="root"></div>', `<div id="root"><div id="seo-prerender">${painted}</div></div>`);
  if (shouldPaintPrerender(path)) {
    html = html.replace('<html lang="en">', '<html lang="en" class="paint-prerender">');
  }
  // First-paint data for the client (see src/lib/seed.js). `<` is escaped so the
  // JSON can never close the script element early.
  if (seed) {
    const json = JSON.stringify({ ...seed, path }).replace(/</g, '\\u003c').replace(/\u2028|\u2029/g, '');
    html = html.replace('</body>', `<script type="application/json" id="seo-seed">${json}</script>\n</body>`);
  }
  // Prepend an explicit write-path marker so a custom canonical override can't
  // confuse where the file is written. Stripped before writing.
  return `<!--PP:${path}-->${html}`;
}

function write(path, html) {
  // A gone page (410, src/data/goneLocations.js) must never get a static file:
  // it would sit in dist as a 200 behind the middleware's 410. Fail the build.
  if (isGonePath(path)) {
    console.error(`✗ prerender tried to write ${path}, which is in src/data/goneLocations.js (410). Remove the page from its data source.`);
    process.exit(1);
  }
  const out = path === '/' ? join(DIST, 'index.html') : join(DIST, path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const productList = listProducts();
// "from $X" for priced products, "Request a quote" for quote/competitive ones.
const priceFrom = (p) => (p.startingPrice != null ? `from $${p.startingPrice}` : 'Request a quote');
// Absolute URL of a product's representative RASTER photo, for og:image (and
// reused by Product schema). Prefers the real gallery hero (guaranteed to exist
// by verify-media), then the size/category fallbacks that the schema also uses.
function productPhoto(product) {
  const gallery = (Array.isArray(product.gallery) ? product.gallery : [])
    .map((g) => (typeof g === 'string' ? g : g && g.src))
    .filter(Boolean)
    .filter((s) => !/\.svg$/i.test(s));
  const first = (s) => (/^https?:/.test(s) ? s : ORIGIN + s);
  if (gallery.length) return first(gallery[0]);
  const sizeM = product.slug.match(/(\d+x\d+)/);
  if (sizeM) return `${ORIGIN}/images/tents/${sizeM[1]}-1wall.webp`;
  if (product.category === 'table-covers') return `${ORIGIN}/images/table-covers/${product.slug.includes('stretch') ? 'stretch' : 'pleated'}.webp`;
  if (['standard-', 'deluxe-'].some((x) => product.slug.startsWith(x)) || ['x-stand-banner', 'step-and-repeat-backdrop', 'table-top-banner-stand'].includes(product.slug)) {
    return `${ORIGIN}/images/displays/${product.slug}.webp`;
  }
  return null;
}
// Canopy photo reused as the OG image for canopy-topic pages (locations, solutions).
const CANOPY_OG = `${ORIGIN}/images/tents/10x10-1wall.webp`;
// Canopy-focused pages (home, locations) list only the core retail products.
const coreProducts = productList.filter((p) => p.category === 'tents' || p.category === 'table-covers');
const displayProducts = productList.filter((p) => p.category === 'banner-stands' || p.category === 'backdrops');
const bannerProducts = productList.filter((p) => p.category === 'banners');
const flagProductsList = productList.filter((p) => p.category === 'flags');
const segProductsList = productList.filter((p) => p.category === 'seg-kits');
const rigidSignsList = productList.filter((p) => p.category === 'rigid-signs');
const marketingList = productList.filter((p) => p.category === 'marketing-essentials');
const channelLettersList = productList.filter((p) => p.category === 'channel-letters');
// Render a heading + crawlable product link list (used across hub pages).
const productSection = (heading, list) =>
  list.length
    ? `<h2>${esc(heading)}</h2><ul>${list
        .map((p) => `<li><a href="/products/${p.slug}">${esc(p.name)}</a> — ${priceFrom(p)}. ${esc(p.tagline)}</li>`)
        .join('')}</ul>`
    : '';
// Product category id -> its category landing page (for breadcrumb up-links).
const CAT_BY_PRODUCT = Object.fromEntries(CATEGORY_PAGES.filter((c) => c.category).map((c) => [c.category, c]));
let count = 0;
const routes = [];

// Homepage buying guides, popular cities and FAQ — mirrored in HomePage.jsx so
// the crawlable SSR content matches the hydrated page (and the FAQPage schema).
const HOME_GUIDES = [
  { title: 'What a custom trade show display costs', to: '/blog/trade-show-display-cost' },
  { title: '10x10 vs 10x15 vs 10x20 canopy tents', to: '/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents' },
  { title: 'Feather angled vs convex vs teardrop flags', to: '/blog/feather-angled-vs-convex-vs-teardrop-flags' },
  { title: 'SEG modular kit A vs B vs C', to: '/blog/seg-modular-kit-a-vs-b-vs-c' },
  { title: 'Standard vs deluxe retractable banner', to: '/blog/standard-vs-deluxe-retractable-banner' },
  { title: 'Pleated vs stretch table covers', to: '/blog/pleated-vs-stretch-table-cover' },
  { title: 'Table runner size guide (6ft and 8ft)', to: '/blog/table-runner-size-guide' },
  { title: 'Business card size, bleed and paper', to: '/blog/business-card-size-guide' },
  { title: 'Yard sign size guide', to: '/blog/yard-sign-size-guide' }
];
const HOME_CITIES = [
  // The other ten city pages were removed on 2026-10-28 and answer 410
  // (src/data/goneLocations.js); test:links fails on any link to one.
  ['Chicago', 'chicago'], ['Los Angeles', 'los-angeles']
];
const HOME_FAQS = [
  { q: 'What does Apex Trade Show print?', a: 'Custom trade show displays and event branding — canopy tents, retractable and X-stand banner stands, step & repeat backdrops, table covers, vinyl/mesh/fabric banners and feather flags — all printed to order in your brand.' },
  { q: 'How does pricing work?', a: 'Canopy tents, banner stands, backdrops, table covers, banners and flags configure for instant online pricing. Larger custom displays — SEG modular kits, tension-fabric and pop-up displays — are quoted per order.' },
  { q: 'How fast can I get my order?', a: 'Standard production is 6–8 business days after you approve your free artwork proof, with an optional 2–3 business day rush. Shipping and transit time are added and vary by destination.' },
  { q: 'Do you ship nationwide?', a: 'Yes. Apex is an online supplier and ships custom displays across the United States and Canada.' },
  { q: 'Do I see my artwork before it prints?', a: 'Yes — every order includes a free digital artwork proof, and nothing goes to production until you approve it in writing.' },
  { q: 'Can I order a whole booth from one place?', a: 'Yes. You can order every branded piece of your booth from Apex so it all matches — request a quote and we coordinate the set.' }
];

// Wrap the first case-insensitive occurrence of `phrase` in an already-escaped
// string with a link. The copy is editable in the CMS, so when an editor drops
// the phrase the text renders unlinked rather than gaining an invented anchor.
function linkFirstPhrase(escapedText, phrase, href) {
  const i = escapedText.toLowerCase().indexOf(phrase.toLowerCase());
  if (i === -1) return escapedText;
  const hit = escapedText.slice(i, i + phrase.length);
  return `${escapedText.slice(0, i)}<a href="${href}">${hit}</a>${escapedText.slice(i + phrase.length)}`;
}

// ---- Home ----
routes.push(() => {
  const body = `
    <h1>${esc(cms('home.hero.title'))}</h1>
    <p>${linkFirstPhrase(esc(cms('home.hero.subtitle')), 'trade show displays', '/trade-show-displays')}</p>
    ${cms('home.promo.message') ? `<p><strong>${esc(cms('home.promo.message'))}</strong>${
      cms('home.promo.href') && cms('home.promo.cta')
        ? ` <a href="${esc(cms('home.promo.href'))}">${esc(cms('home.promo.cta'))}</a>` : ''}</p>` : ''}
    <h2>${esc(cms('home.featured.title'))}</h2>
    <ul>${cmsList('home.featured.items').map((cat) =>
      `<li><a href="${esc(cat.to || cat.href || '/products')}">${esc(cat.title || cat.label || '')}</a>${
        cat.copy || cat.blurb ? ` — ${esc(cat.copy || cat.blurb)}` : ''}</li>`).join('')}${
      cmsList('home.featured.items').some((cat) => (cat.to || cat.href) === '/products')
        ? '' : '<li><a href="/products">All products</a> — the complete range</li>'}</ul>
    <h2>Custom canopy tents</h2>
    <ul>${coreProducts.map(productLi).join('')}</ul>
    ${displayProducts.length ? `<h2>Banner stands &amp; backdrops</h2>
    <ul>${displayProducts.map((p) => `<li><a href="/products/${p.slug}">${esc(p.name)}</a> — ${priceFrom(p)}. ${esc(p.tagline)}</li>`).join('')}</ul>` : ''}
    ${contextLinksHtml('/')}
    <h2>Canopy tent size guides</h2>
    <ul>${SIZES.map((s) => `<li><a href="/sizes/${s.slug}">${esc(s.slug)} canopy tent size guide</a> — ${esc(s.blurb)}</li>`).join('')}</ul>
    <h2>What people use them for</h2>
    <ul>${SOLUTIONS.map((s) => `<li><a href="/solutions/${s.slug}">${esc(s.title)}</a> — ${esc(s.blurb)}</li>`).join('')}</ul>
    <h2>Order in four steps</h2>
    <ol><li>Configure size, frame, print coverage and walls — the price updates as you go.</li>
    <li>Upload your artwork or logo — we send a free proof for your approval before production.</li>
    <li>Approve the artwork proof we send you.</li>
    <li>We print and ship it.</li></ol>
    <h2>Trade show buying guides</h2>
    <ul>${HOME_GUIDES.map((g) => `<li><a href="${g.to}">${esc(g.title)}</a></li>`).join('')}</ul>
    <h2>Trade show displays by city</h2>
    <ul>${HOME_CITIES.map(([l, s]) => `<li><a href="/trade-show-displays/${s}">Trade show displays in ${esc(l)}</a></li>`).join('')}</ul>
    ${cmsList('home.why.items').length ? `<h2>${esc(cms('home.why.title'))}</h2>
    ${cmsList('home.why.items').map((w) => `<h3>${esc(w.title)}</h3><p>${esc(w.description)}</p>`).join('')}` : ''}
    ${cmsList('home.reviews.items').length ? `<h2>${esc(cms('home.reviews.title'))}</h2>
    ${cmsList('home.reviews.items').map((r) => `<blockquote><p>${esc(r.review)}</p><cite>${esc(r.name)}${
      r.company ? `, ${esc(r.company)}` : ''}</cite></blockquote>`).join('')}` : ''}
    <h2>Frequently asked questions</h2>
    ${HOME_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`;
  return render({
    path: '/',
    // Leads with "custom" and "booths": the homepage's top Search Console queries
    // are "custom trade show builds", "trade show booth builders" and
    // "custom exhibit displays".
    title: `Custom Trade Show Displays & Booths | ${BRAND}`,
    // Concise <meta> description (the long brand.description still feeds schema).
    description:
      'Custom trade show displays and booths from one supplier: canopy tents, banner stands, backdrops, table covers, flags. Instant pricing, free proof, US & Canada.',
    body,
    // Preload the home hero LCP image (matches the eager/fetchpriority tile in HomePage.jsx).
    // Preload the LCP image: the CMS hero image when one is set, otherwise the
    // eager collage tile that HomePage.jsx renders.
    // Preload the same URL the browser will request, preset included — preloading
    // the unsized original would download a second, larger file for nothing.
    preloadImage: cms('home.hero.image')
      ? `${cms('home.hero.image')}${cms('home.hero.image').includes('?') ? '&' : '?'}key=hero`
      : {
          // The default hero: BoothScene "booth-stage" (sizes must match HomePage.jsx).
          type: 'image/avif',
          href: '/images/booth/booth-stage-1600.avif',
          srcset: '/images/booth/booth-stage-960.avif 960w, /images/booth/booth-stage-1600.avif 1600w',
          sizes: '(max-width: 1240px) 100vw, 1180px'
        },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  });
});

// ---- Learning Center hub (/resources) ----
routes.push(() => {
  const bySlug = new Map(posts.map((p) => [p.slug, p]));
  const cats = RESOURCE_CATEGORIES.map((cat) => `
    <h2>${esc(cat.title)}</h2>
    <p>${esc(cat.blurb)}</p>
    <ul>${cat.slugs
      .map((slug) => {
        const p = bySlug.get(slug);
        const title = p ? p.title : slug.replace(/-/g, ' ');
        const ex = p && p.excerpt ? ` — ${esc(p.excerpt)}` : '';
        return `<li><a href="/blog/${slug}">${esc(title)}</a>${ex}</li>`;
      })
      .join('')}</ul>`).join('');
  return render({
    path: '/resources',
    title: `${RESOURCES_META.title} | ${BRAND}`,
    description: RESOURCES_META.description,
    image: CANOPY_OG,
    imageAlt: `${RESOURCES_META.h1} — ${BRAND}`,
    body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Learning Center</span></nav>
      <h1>${esc(RESOURCES_META.h1)}</h1>
      <p>${esc(RESOURCES_META.intro)}</p>
      <h2>Featured guide</h2>
      <ul><li><a href="${TENT_RULES_PATH}">${esc(TENT_RULES_META.h1)}</a> — ${esc(TENT_RULES_META.description)}</li></ul>
      ${cats}
      <p>Every order includes a free artwork proof, and nothing prints until you approve it in writing. <a href="/free-artwork-proof">How the free artwork proof works</a>.</p>
      <p><a href="/products">Shop all trade show displays</a> · <a href="/quote">Request a quote</a></p>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Learning Center', item: `${ORIGIN}/resources` }
      ]
    }
  });
});

// ---- Canopy tent weight rules guide (/resources/tent-weight-rules) ----
// Mirrors TentRulesPage.jsx (minus the interactive planner) so crawlers and
// organizers who link to it see the full cited rule table.
routes.push(() => {
  const bands = TENT_RULES_BANDS.map((b) =>
    `<tr><td>${esc(b.type)}</td><td>${esc(b.perLeg)}</td><td>${esc(b.note)}</td></tr>`).join('');
  const rules = TENT_RULES.map((r) =>
    `<tr><td><a href="${esc(r.url)}" rel="noopener">${esc(r.event)}</a> (${esc(r.place)})</td><td>${esc(r.type)}</td><td>${esc(r.season)}</td><td>${esc(r.rule)}</td></tr>`).join('');
  return render({
    path: TENT_RULES_PATH,
    title: `${TENT_RULES_META.title} | ${BRAND}`,
    description: TENT_RULES_META.description,
    image: CANOPY_OG,
    imageAlt: TENT_RULES_META.h1,
    body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/resources">Learning Center</a> / <span>Tent weight rules</span></nav>
      <article>
      <h1>${esc(TENT_RULES_META.h1)}</h1>
      <p>Updated ${esc(TENT_RULES_META.updated)}</p>
      <p>${esc(TENT_RULES_META.intro)}</p>
      <h2>Key findings</h2>
      <ul>${TENT_RULES_FINDINGS.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <h2>Typical weight per leg by event type</h2>
      <table><thead><tr><th>Event type</th><th>Weight per leg</th><th>Notes</th></tr></thead><tbody>${bands}</tbody></table>
      <h2>Tent weight planner</h2>
      <p>Pick your event type and tent size to estimate weight per leg, total weight and sandbags. Your event’s published rule always comes first.</p>
      <h2>The rules, event by event</h2>
      <p>Rules as published by each organizer for the season shown. Check the source before your event, because rules change.</p>
      <table><thead><tr><th>Event</th><th>Type</th><th>Season</th><th>Tent rule</th></tr></thead><tbody>${rules}</tbody></table>
      <h2>Vendor tent checklist</h2>
      <ul>${TENT_CHECKLIST.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <h2>Frequently asked questions</h2>
      ${TENT_RULES_FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}
      <h2>Organizers: use or correct this guide</h2>
      <p>You’re welcome to link to this page or the checklist from your vendor information. If your event is listed and a rule has changed, email marketing@apextradeshow.com and we’ll update it.</p>
      <p>Need a tent that meets your event’s rules? See our <a href="/custom-canopies">custom canopy tents</a>, side walls and weight bags. The frame, fabric and ballast choices are in the <a href="/blog/custom-canopy-tent-buying-guide">canopy buying guide</a>. A lakefront pitch is <a href="/custom-canopy-tents-chicago">custom canopy tents in Chicago</a>.</p>
      </article>`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: TENT_RULES_META.h1,
        description: TENT_RULES_META.description,
        dateModified: TENT_RULES_META.updated,
        author: { '@type': 'Organization', name: BRAND },
        publisher: { '@type': 'Organization', name: BRAND },
        mainEntityOfPage: `${ORIGIN}${TENT_RULES_PATH}`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: TENT_RULES_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Learning Center', item: `${ORIGIN}/resources` },
          { '@type': 'ListItem', position: 3, name: 'Tent weight rules', item: `${ORIGIN}${TENT_RULES_PATH}` }
        ]
      }
    ]
  });
});

// ---- Products listing (flat "all products" catalog) ----
// The keyword-primary "trade show displays" landing is /trade-show-displays;
// this page is the browse-everything catalog, so it does not compete for the
// same head term.
routes.push(() => {
  // Product lines are link-only (name and price inside the anchor). The product
  // descriptions live on the category and product pages; repeating them here
  // made /products a near copy of /trade-show-displays.
  const linkList = (list) => `<ul>${list.map((p) => `<li><a href="/products/${p.slug}">${esc(p.name)} — ${priceFrom(p)}</a></li>`).join('')}</ul>`;
  const section = (heading, list) => (list.length ? `<h2>${esc(heading)}</h2>${linkList(list)}` : '');
  const body = `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>All products</span></nav>
    <h1>Shop All Apex Products</h1>
    <p>Browse every Apex trade show display and event-branding product — or jump straight to a
    category.</p>
    <h2>Which range do you need?</h2>
    ${PRODUCTS_GUIDE.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}
    <ul>${QUOTED_DISPLAY_CARDS.map((card) => `<li><a href="${esc(card.to)}">${esc(card.title)}</a> — ${esc(card.text)}</li>`).join('')}</ul>
    ${contextLinksHtml('/products')}
    <h2>Shop by category</h2>
    <ul>${CATEGORY_PAGES.map((cp) => `<li><a href="/${cp.slug}">${esc(cp.h1)}</a></li>`).join('')}</ul>
    ${section('Custom canopy tents', coreProducts)}
    <p>Not sure which size? Read the <a href="/sizes/10x10">10x10</a>, <a href="/sizes/10x15">10x15</a>
    and <a href="/sizes/10x20">10x20</a> size guides.</p>
    ${section('Banner stands & backdrops', displayProducts)}
    ${section('Banners', bannerProducts)}
    ${section('Flags', flagProductsList)}
    ${section('SEG modular kits', segProductsList)}
    ${section('Rigid signs', rigidSignsList)}
    ${section('Marketing essentials', marketingList)}
    ${section('Channel letters', channelLettersList)}`;
  return render({
    path: '/products',
    title: `Shop All Products | ${BRAND}`,
    description: 'Browse all Apex trade show displays and event branding — canopy tents, banner stands, backdrops and table covers. Free artwork proof, ships US & Canada.',
    body,
    // ItemList of the catalog — every entry links a real, crawlable product page.
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Apex Trade Show products',
      itemListElement: productList.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${ORIGIN}/products/${p.slug}`,
        name: p.name
      }))
    }
  });
});

// ---- Category / collection landing pages (indexable) ----
for (const cp of CATEGORY_PAGES) {
  routes.push(() => {
    const catProducts = cp.category ? productList.filter((p) => p.category === cp.category) : productList;
    const subTiles = cp.hub
      ? `<h2>Shop by category</h2><ul>${SUBCATEGORIES.map((sc) => `<li><a href="/${sc.slug}">${esc(sc.h1)}</a></li>`).join('')}<li><a href="/trade-show-booth-packages">Trade Show Booth Packages</a> — build a complete booth</li>${LANDING_PAGES.map((lp) => `<li><a href="/${lp.slug}">${esc(lp.nav)}</a></li>`).join('')}</ul>`
      : '';
    const guides = cp.guideLinks
      ? `<h2>Canopy size guides</h2><ul>${cp.guideLinks.map((g) => `<li><a href="${g.to}">${esc(g.label)}</a></li>`).join('')}</ul>`
      : '';
    const included = `<h2>What's included</h2><ul>${cp.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>`;
    const answer = cp.answer ? `<p class="answer-block">${esc(cp.answer)}</p>` : '';
    // Comparison table — live "from" price by product slug (never hardcoded, so it
    // can't drift from the pricing engine). Static cells hold only stable attributes.
    const bySlug = Object.fromEntries(productList.map((p) => [p.slug, p]));
    const priceCol = Array.isArray(cp.compareCols) && cp.compareCols.includes('From');
    const compareTable = Array.isArray(cp.compare) && cp.compare.length
      ? `<h2>Compare ${esc(cp.nav.toLowerCase())}</h2><table><thead><tr><th>${cp.hub ? 'Category' : 'Product'}</th>${cp.compareCols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${cp.compare.map((row) => {
          const sp = row.slug && bySlug[row.slug] ? bySlug[row.slug].startingPrice : undefined;
          const priceTd = priceCol ? `<td>${sp != null ? `from $${sp}` : 'Quote'}</td>` : '';
          return `<tr><td><a href="${row.to}">${esc(row.name)}</a></td>${row.cells.map((c) => `<td>${esc(c)}</td>`).join('')}${priceTd}</tr>`;
        }).join('')}</tbody></table>`
      : '';
    const faqHtml = Array.isArray(cp.faqs) && cp.faqs.length
      ? `<h2>Frequently asked questions</h2>${cp.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
      : '';
    // Link the hub to its Tier-1 city landing pages so they sit in the crawl graph.
    const localForHub = { 'custom-canopies': 'canopies', 'trade-show-displays': 'displays', 'banner-stands': 'banner-stands', 'backdrops': 'backdrops', 'table-covers': 'table-covers', banners: 'banners' }[cp.slug];
    const lc = localForHub && LOCAL_CATEGORIES.find((l) => l.key === localForHub);
    const hubCities = lc ? [...SEO_CITIES, ...BANNER_PAGE_CITIES].filter((c, i, arr) => isCategoryCityLive(lc.slug, c.slug) && arr.findIndex((x) => x.slug === c.slug) === i) : [];
    const cities = lc
      ? `<h2>${esc(lc.label)} by city</h2><ul>${hubCities.map((c) => `<li><a href="/${lc.slug}/${c.slug}">${esc(lc.label)} in ${esc(c.city)}, ${esc(c.abbr)}</a></li>`).join('')}</ul>`
      : '';
    // Buying-decision sections: how to choose within the category, sized and
    // specified from the product records rather than restating the intro.
    const guideHtml = Array.isArray(cp.guide)
      ? cp.guide.map((g) => `<h2>${esc(g.h2)}</h2><p>${inlineHtml(g.p)}</p>`).join('')
      : '';
    // Product + city pages for this category. Gives each pilot page a
    // contextual inbound link from the page most topically related to it, and
    // gives the category page a route into the local buying intent.
    const cityBuy = CITY_PRODUCT_PAGES.filter((x) =>
      x.products.some((sl) => (productList.find((pp) => pp.slug === sl) || {}).category === cp.category));
    const cityBuyHtml = cityBuy.length
      ? `<h2>Buy locally</h2><ul>${cityBuy.map((x) => `<li><a href="/${x.slug}">${esc(x.h1)}</a></li>`).join('')}</ul>`
      : '';
    const body = `
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${esc(cp.nav)}</span></nav>
      <h1>${esc(cp.h1)}</h1>
      <p>${esc(cp.intro)}</p>
      ${answer}
      ${contextLinksHtml(`/${cp.slug}`)}
      ${subTiles}
      <h2>${cp.hub ? 'Featured products' : cp.h1}</h2>
      ${catProducts.length
        ? `<ul>${catProducts.map(productLi).join('')}</ul>`
        : `<p>Products in this category are being added. <a href="/quote">Request a quote</a> and we
          will price your job in the meantime.</p>`}
      ${compareTable}
      ${cityBuyHtml}
      ${guideHtml}
      ${included}
      ${cities}
      ${guides}
      ${faqHtml}`;
    // Representative raster OG: a real photo of a product in this category (the
    // hub falls back to a canopy). Never a misleading render.
    const catPhoto = (catProducts.map(productPhoto).find(Boolean)) || productPhoto(coreProducts[0]);
    return render({
      path: `/${cp.slug}`,
      title: `${cp.title} | ${BRAND}`,
      description: cp.description,
      image: catPhoto,
      imageAlt: `${cp.h1} — ${BRAND}`,
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: cp.h1, item: `${ORIGIN}/${cp.slug}` }
          ]
        },
        ...(catProducts.length
          ? [{
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: catProducts.map((p, i) => ({
                '@type': 'ListItem', position: i + 1, url: `${ORIGIN}/products/${p.slug}`, name: p.name
              }))
            }]
          : []),
        ...(Array.isArray(cp.faqs) && cp.faqs.length
          ? [{
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: cp.faqs.map((f) => ({
                '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }]
          : [])
      ]
    });
  });
}

// ---- Product + city landing pages (transactional) ----
// A separate layer from the generic /{category}/{city} pages: those answer
// "what is exhibiting here like", these answer "I want to buy this, here".
// Every one carries real products with live prices, so the crawled HTML has to
// contain the same products and prices the app renders.
for (const cp of CITY_PRODUCT_PAGES) {
  routes.push(() => {
    const city = SEO_CITIES.find((c) => c.slug === cp.citySlug);
    const items = cp.products.map((sl) => productList.find((p) => p.slug === sl)).filter(Boolean);
    const lane = LOCAL_CATEGORIES.find((l) => (l.productCats || []).some((c) => items.some((p) => p.category === c)));
    // The single national category link (see nationalCategoryFor).
    const national = nationalCategoryFor(cp.group);
    const siblings = city ? CITY_PRODUCT_PAGES.filter((p) => p.citySlug === city.slug && p.slug !== cp.slug) : [];
    // Breadcrumb: the site's existing city taxonomy (Home / Locations / State /
    // city hub) with this page appended beneath its hub, so the trail states the
    // same hierarchy the links do rather than inventing a second one.
    const batch3 = batch3CityProductPage(cp.slug);
    const h1 = batch3 ? batch3.h1 : cp.h1;
    const faqs = batch3 ? batch3.faqs : cp.faqs;
    const cpCrumbs = city
      ? [...cityBreadcrumb('Trade Show Displays', 'trade-show-displays', city), { name: h1, url: `/${cp.slug}` }]
      : [{ name: 'Home', url: '/' }, { name: h1, url: `/${cp.slug}` }];
    const cpCrumbNav = cpCrumbs.map((c, i) => i === cpCrumbs.length - 1
      ? `<span>${esc(c.name)}</span>`
      : `<a href="${c.url}">${esc(c.name)}</a>`).join(' / ');
    const batch3SectionHtml = (sec) => `<h2>${esc(sec.h2)}</h2>`
      + (sec.paras || []).map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('')
      + (sec.blocks || []).map((b) => `<h3>${esc(b.h3)}</h3>${(b.paras || []).map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('')}`).join('')
      + (sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${batch2RichHtml(b, esc)}</li>`).join('')}</ul>` : '');
    const kit = batch3 ? defaultBatch3Kit(batch3) : [];
    const venueData = batch3 ? batch3.venues : null;
    const q = batch3 ? `city=${encodeURIComponent(batch3.citySlug)}&category=${encodeURIComponent(batch3.proof.categorySlug)}` : '';
    const batch3Html = batch3
      ? `${batch3.intro.map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('')}
      <h2>${esc(h1)} — configure and buy</h2>
      <ul>${items.map(productLi).join('')}</ul>
      <aside class="loc-proof-bar">
        <p>Planning ${esc(batch3.proof.categoryLabel.toLowerCase())} for ${esc(city.city)}? Start with a free artwork proof, then request a quote if you need a delivery estimate.</p>
        <ul>${batch3.proof.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        <p><a href="/free-artwork-proof?${q}">Free artwork proof for ${esc(city.city)}</a> · <a href="/quote?${q}">Request a quote for ${esc(city.city)}</a></p>
      </aside>
      ${batch3.sections.map(batch3SectionHtml).join('')}
      <p><strong>Show-date and artwork-proof deadline planner</strong></p>
      <p>Choose an in-hands date to estimate a written artwork-proof approval deadline. <a href="/shipping">Shipping &amp; Delivery Times</a> explains production versus transit.</p>
      <ul>${batch3.calculator.products.map((p) => `<li>${esc(p.name)}: ${esc(p.standard || p.note || '')}${p.rush ? `; rush ${esc(p.rush)}` : ''}${p.note && p.standard ? ` ${esc(p.note)}` : ''}</li>`).join('')}</ul>
      ${batch3.calculator.timeZoneNote ? `<p>${esc(batch3.calculator.timeZoneNote)}</p>` : ''}
      <p>${esc(batch3.calculator.disclaimer)}</p>
      <p><strong>${batch3.kind === 'banner-stands' ? 'Banner stand kit recommender' : 'Backdrop kit recommender'}</strong></p>
      <p>Default recommended kit for this page:</p>
      <ul>${kit.map((item) => `<li><a href="${item.url || `/products/${item.slug}`}">${esc(item.name)}</a> — ${esc(item.why)}</li>`).join('')}</ul>
      <p><strong>Local venue explorer</strong></p>
      <p>Fire-code checklist badge: <strong>${esc(venueData.fireCode)}</strong>. ${esc(venueData.fireNote)}</p>
      ${venueData.venues.map((v) => `<p><strong>${esc(v.name)}</strong></p><p>${esc(v.profile)}</p><p>Advance-warehouse and move-in prep</p><ul>${v.checklist.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`).join('')}
      <h2>${esc(city.city)} ${esc(batch3.proof.categoryLabel.toLowerCase())} FAQ</h2>
      ${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}
      <h2>Related Pages</h2>
      <p>${batch3.related.map((l) => `<a href="${l.to}">${esc(l.label)}</a>`).join(' · ')}</p>`
      : '';
    const body = batch3
      ? `
      <nav aria-label="Breadcrumb">${cpCrumbNav}</nav>
      <h1>${esc(h1)}</h1>
      ${batch3Html}
      ${city ? `<h2>Exhibiting in ${esc(city.city)}?</h2><ul>
        <li><a href="/trade-show-displays/${city.slug}">Trade Show Displays in ${esc(city.city)}</a></li>
        <li><a href="/products">All Apex products</a></li>
        <li><a href="/trade-show-booth-packages">Complete booth packages</a></li>
      </ul>` : ''}
      ${siblings.length ? `<h2>More for your ${esc(city.city)} booth</h2><ul>
        ${siblings.map((s) => `<li><a href="/${s.slug}">${esc(s.h1)}</a></li>`).join('')}
      </ul>` : ''}`
      : `
      <nav aria-label="Breadcrumb">${cpCrumbNav}</nav>
      <h1>${esc(cp.h1)}</h1>
      <p>${esc(cp.intro)}</p>
      <h2>${esc(cp.h1)} — configure and buy</h2>
      <ul>${items.map(productLi).join('')}</ul>
      <h2>About ${esc(cp.h1.replace(/ in .*$/, ''))}</h2>
      <p>${esc(cp.productIntro)}</p>
      ${national ? `<p>Comparing models? The <a href="${national.to}">${esc(national.label)}</a>
        category page puts every option we print side by side.</p>` : ''}
      ${cp.local.map((sec) => `<h2>${esc(sec.h2)}</h2><p>${esc(sec.p)}</p>`).join('')}
      <h2>Frequently asked questions</h2>
      ${cp.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}
      ${city ? `<h2>Exhibiting in ${esc(city.city)}?</h2><ul>
        <li><a href="/trade-show-displays/${city.slug}">Trade Show Displays in ${esc(city.city)}</a></li>
        ${lane && lane.slug !== 'trade-show-displays' && isCategoryCityLive(lane.slug, city.slug)
          ? `<li><a href="/${lane.slug}/${city.slug}">${esc(lane.label)} in ${esc(city.city)}</a></li>`
          : ''}
        <li><a href="/products">All Apex products</a></li>
        <li><a href="/trade-show-booth-packages">Complete booth packages</a></li>
      </ul>` : ''}
      ${siblings.length ? `<h2>More for your ${esc(city.city)} booth</h2><ul>
        ${siblings.map((s) => `<li><a href="/${s.slug}">${esc(s.h1)}</a></li>`).join('')}
      </ul>` : ''}`;
    return render({
      path: `/${cp.slug}`,
      title: batch3 ? batch3.title : `${cp.title} | ${BRAND}`,
      description: batch3 ? batch3.description : cp.description,
      image: items.map(productPhoto).find(Boolean) || null,
      imageAlt: `${h1} — ${BRAND}`,
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: cpCrumbs.map((c, i) => ({
            '@type': 'ListItem', position: i + 1, name: c.name, item: ORIGIN + c.url
          }))
        },
        ...(items.length
          ? [{
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: items.map((p, i) => ({
                '@type': 'ListItem', position: i + 1, url: `${ORIGIN}/products/${p.slug}`, name: p.name
              }))
            }]
          : []),
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    });
  });
}

// ---- Trade Show Booth Packages (recommended combinations of existing products) ----
// Additional sales path. No package price/SKU — every component links to its own
// product page. Targets "complete booth / display kit" intent; must NOT
// cannibalize the individual tent/product pages.
routes.push(() => {
  const m = BOOTH_PACKAGES_META;
  const bySlug = Object.fromEntries(productList.map((p) => [p.slug, p]));
  const shopLinks = SHOP_INDIVIDUALLY.map((s) => `<a href="${s.to}">${esc(s.label)}</a>`).join(' · ');
  const pkgs = BOOTH_PACKAGES.map((pkg) => `
    <div class="booth-pkg">
      <h3>${esc(pkg.name)}</h3>
      <p>${esc(pkg.tagline)}</p>
      <ul>${pkg.components.map((slug) => {
        const p = bySlug[slug];
        if (!p) return `<li><a href="/products/${slug}">${esc(slug)}</a> — request a quote</li>`;
        // photo per component: a booth package is bought on how the pieces look together
        const photo = productPhoto(p);
        const img = photo ? `<img src="${photo.replace(ORIGIN, '')}" alt="${esc(`${p.name} — custom printed by ${BRAND}`)}" width="220" height="220" loading="lazy" decoding="async"> ` : '';
        return `<li>${img}<a href="/products/${slug}">${esc(p.name)}</a> — ${priceFrom(p)}</li>`;
      }).join('')}</ul>
      <p><strong>Best for:</strong> ${esc(pkg.bestFor)}</p>
    </div>`).join('');
  const body = `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/trade-show-displays">Trade Show Displays</a> / <span>Booth Packages</span></nav>
    <h1>${esc(m.h1)}</h1>
    <p>Need a whole booth, not just one piece? These packages combine Apex products that work well
    together — canopy tents, banner stands, table covers and backdrops, all printed to match. Every
    item is also sold individually, with its own price and checkout — you never have to buy a bundle.</p>
    ${contextLinksHtml('/trade-show-booth-packages')}
    <h2>Buy the whole booth, or any single product</h2>
    <p>${shopLinks}</p>
    <h2>Recommended booth packages</h2>
    ${pkgs}
    <h2>Where these booths work</h2><ul>${BOOTH_USE_CASES.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>
    <h2>Booth package FAQs</h2>${BOOTH_FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`;
  return render({
    path: `/${m.slug}`,
    title: `${m.title} | ${BRAND}`,
    description: m.description,
    body,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Trade Show Displays', item: `${ORIGIN}/trade-show-displays` },
          { '@type': 'ListItem', position: 3, name: m.h1, item: `${ORIGIN}/${m.slug}` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Products in Apex booth packages',
        itemListElement: BOOTH_COMPONENT_SLUGS.map((slug, i) => ({
          '@type': 'ListItem', position: i + 1, url: `${ORIGIN}/products/${slug}`,
          name: (getProduct(slug) || {}).name || slug
        }))
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: BOOTH_FAQS.map((f) => ({
          '@type': 'Question', name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  });
});

// ---- City × category local landing pages ----
// /trade-show-canopies|trade-show-displays|banner-stands/[city]. Tier 1 cities
// are indexed with unique local content; Tier 2/3 are noindex,follow until they
// earn depth (anti-thin-page gate). These are the canonical local pages — old
// /locations/[state]/[city] canopy pages 301 into /trade-show-canopies/[city].
//
// cityWithAbbr ("City, ABBR", honouring per-city h1City overrides) is imported
// from citySeo.js so SSR and the client component share one definition.
const endSentence = (s) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);
// Collapse a run of periods to one — a city like "Washington, D.C." dropped into
// a "…in {city}." template would otherwise read "…in Washington, D.C..".
const dedupePeriods = (s) => s.replace(/\.{2,}/g, '.');
for (const lc of LOCAL_CATEGORIES) {
  const citiesForCat = lc.slug === 'banners' ? BANNER_PAGE_CITIES : SEO_CITIES;
  for (const city of citiesForCat) {
    // A page that cannot reach the uniqueness bar is not written; it 301s to
    // the nearest live page (src/data/removedLocations.js).
    if (!isCategoryCityLive(lc.slug, city.slug)) continue;
    routes.push(() => {
      const items = productList.filter((p) => lc.productCats.includes(p.category));
      const siblings = LOCAL_CATEGORIES.filter((l) => l.key !== lc.key && isCategoryCityLive(l.slug, city.slug));
      const others = [...SEO_CITIES, ...BANNER_PAGE_CITIES].filter((c, i, arr) => c.slug !== city.slug && isCategoryCityLive(lc.slug, c.slug) && arr.findIndex((x) => x.slug === c.slug) === i).slice(0, 8);
      // §21 image SEO: the prerendered grid carries the real product photo, so
      // the crawled page is not text-only. Alt text describes the PRODUCT (it
      // is what the photo shows) rather than repeating "{label} in {city}" on
      // every image, which would be keyword stuffing and useless to a reader.
      const productLis = items
        .map((p) => {
          const photo = productPhoto(p);
          const img = photo
            ? `<img src="${photo.replace(ORIGIN, '')}" alt="${esc(`${p.name} — custom printed by ${BRAND}`)}" width="320" height="320" loading="lazy" decoding="async"> `
            : '';
          return `<li>${img}<a href="/products/${p.slug}">${esc(p.name)} — ${priceFrom(p)}</a></li>`;
        })
        .join('');
      const siblingLinks = siblings
        .map((s) => `<a href="/${s.slug}/${city.slug}">${esc(s.label)} in ${esc(city.city)}</a>`)
        .join(' · ');
      const otherLis = others
        .map((c) => `<li><a href="/${lc.slug}/${c.slug}">${esc(lc.label)} in ${esc(c.city)}</a></li>`)
        .join('');
      // Which editorial block lives on which of the city's five pages is decided
      // once in cityPagePlan (shared with CityCategoryPage): each block appears
      // on exactly one page, so the five URLs for a city are not near-duplicates.
      const detail = cityDetailFor(city.slug);
      const plan = cityPagePlan(city, lc, detail);
      const specHtml = (st) => st
        ? `<div class="table-wrap"><table class="compare-table"><caption>${esc(st.caption)}</caption><thead><tr>${st.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${st.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
        : '';
      const sectionHtml = (sec) => `<h2>${esc(sec.h2)}</h2>`
        + (sec.paras || []).map((t) => `<p>${esc(t)}</p>`).join('')
        + (sec.bullets ? `<ul>${sec.bullets.map(([n, d]) => `<li><strong>${esc(n)}</strong> — ${esc(d)}</li>`).join('')}</ul>` : '')
        + specHtml(sec.spec)
        + (Array.isArray(sec.links) && sec.links.length ? `<p>${sec.links.map((l) => `<a href="${l.to}">${esc(l.label)}</a>`).join(' · ')}</p>` : '');
      const planHtml = (plan.answer ? `<p class="answer-block">${esc(plan.answer)}</p>` : '') + plan.sections.map(sectionHtml).join('');
      const cityFaqs = plan.faqs;
      const cityFaqHtml = cityFaqs.length
        ? `<h2>${esc(city.city)} ${esc(lc.label.toLowerCase())} FAQ</h2>${cityFaqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
        : '';
      const batch1 = isBatch1Page(lc.slug, city.slug);
      const batch3 = batch3PageFor(lc.slug, city.slug);
      const batch2 = batch3 || batch2PageFor(lc.slug, city.slug);
      const batchKind = batch3?.kind || (lc.slug === 'trade-show-canopies' ? 'canopies' : (lc.slug === 'banners' ? 'banners' : 'displays'));
      const venueData = venuesForPath(`/${lc.slug}/${city.slug}`, city.slug, BATCH1_VENUES, BATCH2_VENUES);
      const kit = batch3 ? defaultBatch3Kit(batch3) : DEFAULT_KIT(batchKind);
      const q = `city=${encodeURIComponent(city.slug)}&category=${encodeURIComponent(lc.slug)}`;
      const interactive = (batch1 || batch2) && venueData;
      const proofPoints = batch3?.proof?.points || proofPointsFor(lc.slug);
      const proofLabel = batch3?.proof?.categoryLabel || lc.label;
      const batch2SectionHtml = (sec) => `<h2>${esc(sec.h2)}</h2>`
        + (sec.paras || []).map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('')
        + (sec.blocks || []).map((b) => `<h3>${esc(b.h3)}</h3>${(b.paras || []).map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('')}`).join('')
        + (sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${batch2RichHtml(b, esc)}</li>`).join('')}</ul>` : '')
        + (sec.after || []).map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('');
      const batch2Html = batch2
        ? `${(batch2.intro || []).map((t) => `<p>${batch2RichHtml(t, esc)}</p>`).join('')}${(batch2.sections || []).map(batch2SectionHtml).join('')}`
        : '';
      const batchHtml = interactive
        ? `<aside class="loc-proof-bar">
             <p>Planning ${esc(proofLabel.toLowerCase())} for ${esc(city.city)}? Start with a free artwork proof, then request a quote if you need a delivery estimate.</p>
             <ul>${proofPoints.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
             <p><a href="/free-artwork-proof?${q}">Free artwork proof for ${esc(city.city)}</a> · <a href="/quote?${q}">Request a quote for ${esc(city.city)}</a></p>
           </aside>
           <p><strong>Show-date and artwork-proof deadline planner</strong></p>
           <p>Choose an in-hands date to estimate a written artwork-proof approval deadline. <a href="/shipping">Shipping &amp; Delivery Times</a> explains production versus transit.</p>
           <p>${batch3
             ? batch3.calculator.products.map((p) => `${esc(p.name)}: ${esc(p.standard || p.note || '')}${p.rush ? `; rush ${esc(p.rush)}` : ''}${p.note && p.standard ? ` ${esc(p.note)}` : ''}`).join('. ')
             : (batchKind === 'canopies'
             ? 'Canopy tents and table covers: 6–8 business days standard production, or 2–3 business days rush production. Count backward from the in-hands date using that production window.'
             : (batchKind === 'banners'
               ? '13oz vinyl, mesh and 18oz blockout: artwork approved before 12pm PST ships the same business day; before 4pm PST ships the next business day; over 100 pieces adds 2 business days. The 9oz fabric banner is 6–8 business days standard, with a 2–3 day rush. Production time is not delivery time; transit is an estimate.'
               : 'Displays, backdrops and banner stands list their own production lead times on each product page. Most of those pages show 6–8 business days standard and a 2–3 day rush. Planning estimates are labeled as estimates only.'))}</p>
           ${batch3?.calculator?.timeZoneNote ? `<p>${esc(batch3.calculator.timeZoneNote)}</p>` : ''}
           <p>Advance-warehouse receiving often needs an extra planning buffer. This planner can add a configurable 5-business-day warehouse note on top of production; confirm the show manual for the actual cutoff.</p>
           <p>${esc(batch3?.calculator?.disclaimer || CALCULATOR_DISCLAIMER(city.city))}</p>
           <p><strong>${batchKind === 'canopies' ? 'Canopy kit recommender' : (batchKind === 'banners' ? 'Banner kit recommender' : 'Booth kit recommender')}</strong></p>
           <p>Default recommended kit for this page:</p>
           <ul>${kit.map((item) => `<li><a href="/products/${item.slug}">${esc(item.name)}</a> — ${esc(item.why)}</li>`).join('')}</ul>
           <p><a href="/free-artwork-proof">Request a free artwork proof</a> · <a href="/quote">Request a quote</a></p>
           <p><strong>Local venue explorer</strong></p>
           <p>Fire-code checklist badge: <strong>${esc(venueData.fireCode)}</strong>. ${esc(venueData.fireNote)}</p>
           ${venueData.venues.map((v) => `<p><strong>${esc(v.name)}</strong></p><p>${esc(v.profile)}</p><p>Advance-warehouse and move-in prep</p><ul>${v.checklist.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>`).join('')}`
        : '';
      const boothLinks = `<p><a href="/custom-canopies">canopy tents</a> · <a href="/banner-stands">banner stands</a> · <a href="/backdrops">backdrops</a> · <a href="/table-covers">table covers</a> · <a href="/trade-show-displays">all trade show displays</a>.</p>`;
      // The city hub points DOWN at its product + city pages, and each of those
      // points back UP here. Only on the displays hub, and only where they exist.
      const cityBuy = CITY_PRODUCT_PAGES.filter((p) => p.citySlug === city.slug);
      const cityBuyHtml = (lc.slug === 'trade-show-displays' && cityBuy.length)
        ? `<h2>Order by product in ${esc(city.city)}</h2>
           <ul>${cityBuy.map((p) => `<li><a href="/${p.slug}">${esc(p.h1)}</a></li>`).join('')}</ul>`
        : '';
      const crumbs = cityBreadcrumb(lc.label, lc.slug, city);
      const crumbNav = crumbs.map((c, i) => i === crumbs.length - 1
        ? `<span>${esc(c.name)}</span>`
        : `<a href="${c.url}">${esc(c.name)}</a>`).join(' / ');
      const extraHtml = batch2?.extraSections ? batch2.extraSections.map(batch2SectionHtml).join('') : '';
      const relatedHtml = batch2?.related?.length
        ? `<h2>Related Pages</h2><p>${batch2.related.map((l) => `<a href="${l.to}">${esc(l.label)}</a>`).join(' · ')}</p>`
        : '';
      const body = `
        <nav aria-label="Breadcrumb">${crumbNav}</nav>
        <h1>${esc(batch2 ? batch2.h1 : `${lc.label} in ${cityWithAbbr(city)}`)}</h1>
        ${lc.slug === 'trade-show-displays' && !batch2 ? '' : `<p>Ships to ${esc(cityWithAbbr(city))}.</p>`}
        ${batch2 ? '' : (plan.hasDetail ? (plan.lead ? `<p>${esc(plan.lead)}</p>` : '') : `<p>${esc(dedupePeriods(lc.lead(city)))}</p>`)}
        ${batch2 ? batch2Html : planHtml}
        ${batchHtml}
        <h2>${esc(lc.label)} for ${esc(city.city)} events</h2>
        <ul>${productLis}</ul>
        ${cityBuyHtml}
        ${cityFaqHtml}
        ${extraHtml}
        ${relatedHtml}
        <p>${siblingLinks}</p>
        ${boothLinks}
        <p>Guides: ${CITY_BOOTH_GUIDES.map((g) => `<a href="/blog/${g.slug}">${esc(g.label)}</a>`).join(' · ')}</p>
        <p>Elsewhere: ${others.map((c) => `<a href="/${lc.slug}/${c.slug}">${esc(c.city)}</a>`).join(' · ')}</p>`;
      const catMetaDesc = batch2
        ? batch2.description
        : ((lc.slug === 'trade-show-displays' && detail?.metaDescription)
          ? detail.metaDescription
          : (detail?.categoryMeta?.[lc.slug] || cityCatDescription(lc.label, city)));
      return render({
        path: `/${lc.slug}/${city.slug}`,
        title: batch2
          ? batch2.title
          : (lc.slug === 'trade-show-displays'
            ? cityDisplaysTitle(city)
            : (() => { const t = cityCatTitle(lc.label, city); return t.includes(' | ') ? t : `${t} | ${BRAND}`; })()),
        description: catMetaDesc,
        image: items.map(productPhoto).find(Boolean) || productPhoto(coreProducts[0]),
        imageAlt: `${lc.label} shipped to ${city.city} — ${BRAND}`,
        // Shared with the sitemap and CityCategoryPage (src/data/indexability.js).
        robots: cityCategoryRobots(city, lc, plan),
        body,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((c, i) => ({
              '@type': 'ListItem', position: i + 1, name: c.name, item: `${ORIGIN}${c.url === '/' ? '/' : c.url}`
            }))
          },
          {
            // Types the page + wires it to the central WebSite/Organization entity.
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${ORIGIN}/${lc.slug}/${city.slug}#webpage`,
            url: `${ORIGIN}/${lc.slug}/${city.slug}`,
            name: batch2 ? batch2.h1 : `${lc.label} in ${cityWithAbbr(city)}`,
            description: catMetaDesc,
            isPartOf: { '@id': `${ORIGIN}/#website` },
            about: { '@id': `${ORIGIN}/#organization` }
          },
          {
            // Accurate location-service node: Apex serves (ships to) this city.
            // areaServed = City, provider = the central org. NOT LocalBusiness —
            // no address/physical presence is claimed.
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${ORIGIN}/${lc.slug}/${city.slug}#service`,
            name: `${lc.label} in ${city.city}`,
            serviceType: `Custom ${lc.label.toLowerCase()} printing`,
            provider: { '@id': `${ORIGIN}/#organization` },
            areaServed: { '@type': 'City', name: city.city },
            description: catMetaDesc
          },
          ...(cityFaqs.length
            ? [{
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: cityFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
              }]
            : [])
        ]
      });
    });
  }
}

// ---- Display-type SEO landing pages (SEG, tension fabric, pop-up, flags) ----
// Content-first, quote-based (no invented specs/prices). Breadcrumb + FAQ schema.
for (const lp of LANDING_PAGES) {
  routes.push(() => {
    const sections = lp.sections
      .map((s) => `<h2>${esc(s.h2)}</h2>${s.p ? `<p>${esc(s.p)}</p>` : ''}${s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}`)
      .join('');
    const faqsHtml = lp.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
    const relatedHtml = lp.related.map((r) => `<a href="${r.to}">${esc(r.label)}</a>`).join(' · ');
    // Direct product links in the prerendered HTML (crawlable, not client-only).
    const lpProducts = lp.products
      ? productList.filter((p) => lp.products.some((x) => x.slug === p.slug))
      : [];
    const productsHtml = lpProducts.length
      ? `<h2>Shop ${esc(lp.nav.toLowerCase())}</h2><ul>${lpProducts.map(productLi).join('')}</ul>`
      : '';
    const body = `
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/trade-show-displays">Trade Show Displays</a> / <span>${esc(lp.nav)}</span></nav>
      <h1>${esc(lp.h1)}</h1>
      <p>${esc(lp.intro)}</p>
      ${contextLinksHtml(`/${lp.slug}`)}
      ${sections}
      ${productsHtml}
      <h2>Frequently asked questions</h2>${faqsHtml}
      <h2>Related displays</h2><p>${relatedHtml}</p>
      ${lpProducts.some((p) => p.startingPrice != null)
        ? `<p><a href="/products/${lpProducts[0].slug}">Configure ${esc(lp.nav.toLowerCase())} for an instant price →</a></p>`
        : `<p><a href="/quote">Request a quote for ${esc(lp.nav.toLowerCase())} →</a></p>`}`;
    // OG: the landing's own image if set, else a real photo of a linked product.
    const lpPhoto = lp.image ? ORIGIN + lp.image : (lpProducts.map(productPhoto).find(Boolean) || null);
    return render({
      path: `/${lp.slug}`,
      title: `${lp.title} | ${BRAND}`,
      description: lp.description,
      ...(lpPhoto ? { image: lpPhoto, imageAlt: `${lp.h1} — ${BRAND}` } : {}),
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Trade Show Displays', item: `${ORIGIN}/trade-show-displays` },
            { '@type': 'ListItem', position: 3, name: lp.h1, item: `${ORIGIN}/${lp.slug}` }
          ]
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: lp.faqs.map((f) => ({
            '@type': 'Question', name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: lp.h1,
          serviceType: lp.nav,
          description: lp.description,
          provider: { '@type': 'Organization', name: BRAND, url: `${ORIGIN}/` },
          areaServed: [
            { '@type': 'Country', name: 'United States' },
            { '@type': 'Country', name: 'Canada' }
          ]
        },
        // These URLs are category/landing pages. Ahrefs calls /tension-fabric-displays
        // a product page missing Product schema. A Product/Offer here would need a
        // price, and several of these displays are quoted with no list price, so
        // the page is a CollectionPage of the real products it links, with no Offer.
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${ORIGIN}/${lp.slug}#collection`,
          url: `${ORIGIN}/${lp.slug}`,
          name: lp.h1,
          description: lp.description,
          isPartOf: { '@id': `${ORIGIN}/#website` },
          ...(lpProducts.length
            ? {
                mainEntity: {
                  '@type': 'ItemList',
                  itemListElement: lpProducts.map((p, i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    url: `${ORIGIN}/products/${p.slug}`,
                    name: p.name
                  }))
                }
              }
            : {})
        }
      ]
    });
  });
}

// ---- Size guide pages (INFORMATIONAL — research intent, not commercial) ----
// These deliberately do NOT compete with /products/canopy-tent-<size>. They
// explain dimensions, capacity, layout and uses, then hand off to the product
// page with a single clear "Shop the …" call to action.
for (const size of SIZES) {
  routes.push(() => {
    const g = size.guide;
    const others = SIZES.filter((s) => s.slug !== size.slug);
    const h = g.headings || {};
    const lead = g.lead
      ? richHtml(g.lead)
      : `${esc(size.blurb)} This guide covers the ${esc(size.slug)} canopy tent's dimensions, how many
      tables and people it fits, booth layout ideas and what it is best used for — so you can pick the
      right size before you configure and buy.`;
    const wall = g.wallIntro
      ? richHtml(g.wallIntro)
      : `Add up to 3 printed walls, in any mix of full-height and half-height (both cost the same per
      wall). Walls give you shade, a printed backdrop, weather protection and privacy while keeping
      the front open. You can also print the canopy top and valance, and choose standard 6–8 day or
      rush 2–3 day production.`;
    const extras = (g.extraSections || []).map((sec) => `<h2>${esc(sec.h2)}</h2>${
      (sec.paragraphs || []).map((p) => `<p>${richHtml(p)}</p>`).join('')
    }${sec.items ? `<ul>${sec.items.map((item) => `<li>${richHtml(item)}</li>`).join('')}</ul>` : ''}`).join('');
    const faqs = Array.isArray(g.faqs) && g.faqs.length
      ? `<h2>${esc(g.faqHeading || 'Questions')}</h2>${g.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
      : '';
    const closing = g.closing
      ? richHtml(g.closing)
      : `Ready to order? <a href="/products/${size.product}">Configure the ${esc(size.label)} custom canopy tent and get an instant price →</a>`;
    const body = `
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/custom-canopies">Custom Canopies</a> / <span>${esc(size.slug)} Size Guide</span></nav>
      <h1>${esc(g.title)}</h1>
      ${articleMetaHtml(`/sizes/${size.slug}`)}
      <p>${g.lead ? `${esc(size.blurb)} ${lead}` : lead}</p>
      ${extras}
      <h2>Dimensions &amp; footprint</h2>
      <p>${richHtml(g.footprint)}</p>
      <h2>${esc(h.capacity || 'How many tables and people fit')}</h2>
      <ul>${g.capacity.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <h2>${esc(h.layouts || 'Booth layout ideas')}</h2>
      <ul>${g.layouts.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <h2>${esc(h.walls || `Wall options for a ${size.label}`)}</h2>
      <p>${wall}</p>
      <h2>${esc(h.uses || `Common uses for a ${size.label}`)}</h2>
      <ul>${g.uses.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <h2>${esc(h.compare || `${size.slug} vs other sizes`)}</h2>
      <p>${richHtml(g.comparison)}</p>
      <ul>${others.map((s) => `<li><a href="/sizes/${s.slug}">${esc(s.slug)} canopy tent size guide</a></li>`).join('')}</ul>
      ${faqs}
      <h2>${esc(h.shop || `Shop the ${size.label} Custom Canopy Tent`)}</h2>
      <p>${closing}</p>`;
    return render({
      path: `/sizes/${size.slug}`,
      title: `${g.title} | ${BRAND}`,
      description: g.metaDescription,
      image: `${ORIGIN}/images/tents/${size.slug}-1wall.webp`,
      imageAlt: `${size.label} custom printed canopy tent — ${BRAND}`,
      body,
      jsonLd: [
        articleJsonLd({
          path: `/sizes/${size.slug}`,
          headline: g.title,
          description: g.metaDescription,
          image: `${ORIGIN}/images/tents/${size.slug}-1wall.webp`
        }),
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Custom Canopies', item: `${ORIGIN}/custom-canopies` },
            { '@type': 'ListItem', position: 3, name: `${size.slug} Size Guide`, item: `${ORIGIN}/sizes/${size.slug}` }
          ]
        }
      ]
    });
  });
}

// ---- Use-case (solution) landing pages ----
// Body blocks mirror src/pages/SolutionPage.jsx. Keep the two in step.
for (const sol of SOLUTIONS) {
  routes.push(() => {
    const g = sol.guide;
    const body = `
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/custom-canopies">Custom Canopies</a> / <span>${esc(sol.title)}</span></nav>
      <p class="eyebrow">${esc(g.eyebrow)}</p>
      <h1>${esc(sol.title)}</h1>
      <p>${esc(sol.blurb)}</p>
      <p>${richHtml(g.intro)}</p>
      <p><a href="${esc(g.primaryCta.to)}">${esc(g.primaryCta.label)}</a> <a href="/quote">Ask about bulk orders</a></p>
      <img src="${esc(g.photo.src)}" alt="${esc(g.photo.alt)}" width="1200" height="900">
      <h2>${esc(g.focusHeading)}</h2>
      <ul>${g.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      ${g.sections.map((sec) => `<h2>${esc(sec.h2)}</h2>${sec.paragraphs.map((p) => `<p>${richHtml(p)}</p>`).join('')}`).join('')}
      <h2>${esc(g.faqHeading)}</h2>
      ${g.faqs.map((f) => `<details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
      <h2>${esc(g.relatedHeading)}</h2>
      <p>${richHtml(g.relatedLead)}</p>`;
    return render({
      path: `/solutions/${sol.slug}`,
      title: fitTitle(sol.title, ' — Custom Printed'),
      description: g.metaDescription,
      image: g.photo.src,
      imageAlt: g.photo.alt,
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Custom Canopies', item: `${ORIGIN}/custom-canopies` },
            { '@type': 'ListItem', position: 3, name: sol.title, item: `${ORIGIN}/solutions/${sol.slug}` }
          ]
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: g.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    });
  });
}

// An FAQ answer is plain text everywhere it is used: escaped into the page and
// carried verbatim into FAQPage schema, where markup is not allowed. So an
// answer that needs to point at another product carries `linkSlugs` instead,
// and the anchors are built here from the catalogue. Only the slug comes from
// the data, the name and the href are looked up, and a slug that does not
// resolve is dropped rather than rendering a link to a page that is not there.
function faqLinksHtml(faq) {
  const links = (Array.isArray(faq.linkSlugs) ? faq.linkSlugs : [])
    .map((s) => productList.find((x) => x.slug === s))
    .filter(Boolean);
  if (!links.length) return '';
  return `<p>${links
    .map((p) => `<a href="/products/${p.slug}">${esc(p.name)}</a>`)
    .join(' · ')}</p>`;
}

// Commercial-intent title/H1/description per product. Canopy sizes target
// "<size> custom canopy tent with logo"; others keep a sensible default.
function productSeoTitle(product) {
  // Products can carry their own SEO title/description (e.g. trade-show displays).
  if (product.seoTitle) {
    return {
      title: product.seoTitle,
      h1: product.h1 || product.name,
      description: () => product.seoDescription || product.tagline
    };
  }
  const m = product.slug.match(/canopy-tent-(\d+x\d+)/);
  if (m) {
    const size = m[1];
    return {
      title: `${size} Custom Canopy Tent With Logo`,
      h1: `${product.name} — Custom Printed With Your Logo`,
      description: (price, prod) => {
        const generic = `Custom printed ${size} canopy tent with your logo — full-color dye sublimation, full or half walls, from $${price}. Free artwork proof, ships across the US & Canada.`;
        if (!prod.metaDescription) return generic;
        // A per-size description quotes prices from the base rate card. A
        // pricing override can move the live prices, so only use it while every
        // dollar figure it quotes is one the page itself shows.
        const shown = new Set([price, priceDisplayFor(prod.pricing).full?.price].filter((v) => v != null).map(String));
        const quoted = [...prod.metaDescription.matchAll(/\$(\d[\d,]*)/g)].map((m) => m[1].replace(/,/g, ''));
        if (quoted.every((q) => shown.has(q))) return prod.metaDescription;
        console.warn(`[prerender] ${prod.slug}: metaDescription prices (${quoted.join(', ')}) do not match the page — using the generic description.`);
        return generic;
      }
    };
  }
  return {
    title: `${product.name} | Instant Pricing`,
    h1: `${product.name} — Custom Printing & Instant Pricing`,
    description: (price, prod) => `${prod.tagline} Order online with instant pricing from $${price}. ${prod.turnaround}`
  };
}

// ---- Each product ----
for (const summary of productList) {
  const product = getProduct(summary.slug);
  const startingPrice = summary.startingPrice;
  // For canopy kit products the "from" floor is graphic-only while the default
  // build is the full set — carry both so the badge + schema are unambiguous.
  const priceDisp = priceDisplayFor(product.pricing);
  routes.push(() => {
    const p = product.pricing;
    // Build a specifications list — never emit empty labels. Products may carry
    // their own spec table (trade-show displays); otherwise derive per model.
    const specs = [];
    if (Array.isArray(product.specs) && product.specs.length) {
      for (const [k, v] of product.specs) specs.push([k, v]);
    } else if (p.model === 'area') {
      const materials = (p.materials || []).map((m) => m.name).join(', ');
      if (materials) specs.push(['Materials', materials]);
      specs.push(['Sizes', `Custom sizes from ${p.minWidthIn}"×${p.minHeightIn}" up to ${p.maxWidthIn}"×${p.maxHeightIn}"`]);
      const finishing = (p.finishing || []).map((f) => f.name).join(', ');
      if (finishing) specs.push(['Finishing', finishing]);
    } else if (p.model === 'configured') {
      // Canopy fabric/frame only for real canopy products (size in the slug) —
      // never leak canopy hardware onto other configured products.
      const sizeMatch = product.slug.match(/(\d+x\d+)/);
      if (sizeMatch) {
        specs.push(['Size', sizeMatch[1].replace('x', "' × ") + "'"]);
        specs.push(['Fabric', '600D polyester, dye-sublimated full-color print']);
        specs.push(['Frame', 'Heavy-duty aluminum hex, telescopic legs']);
      }
      // Each configurable option group and its choices.
      for (const g of p.optionGroups || []) {
        const choices = (g.choices || []).map((c) => c.label).join(', ');
        if (choices) specs.push([g.label, choices]);
      }
    } else {
      const variants = (p.variants || []).map((v) => v.name).join(', ');
      if (variants) specs.push(['Options', variants]);
      const materials = (p.materials || []).map((m) => m.name).join(', ');
      if (materials) specs.push(['Materials', materials]);
    }

    // Related: explicit list from the product when set, else other products.
    const relatedSlugs = Array.isArray(product.related) && product.related.length
      ? product.related
      : productList.filter((x) => x.slug !== product.slug).slice(0, 5).map((x) => x.slug);
    const related = relatedSlugs
      .map((s) => productList.find((x) => x.slug === s))
      .filter(Boolean);
    const faqs = getProductFaqs(product);
    // Comparison group (product.compareWith): this product's own key specs first,
    // then the rows it shares with its siblings. Same rows, regrouped.
    const cmp = productComparison(product, getProduct);
    const specRows = (rows) => rows.map(([k, v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join('');
    const sibLinks = cmp ? joinNames(cmp.siblings.map((x) => `<a href="/products/${x.slug}">${esc(x.name)}</a>`)) : '';
    const featuresHtml = cmp
      ? `${cmp.distinctFeatures.length ? `<h2>Features</h2><ul>${cmp.distinctFeatures.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${cmp.sharedFeatures.length ? `<h2>Features shared with ${sibLinks}</h2><ul>${cmp.sharedFeatures.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}`
      : `<h2>Features</h2><ul>${product.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`;
    // Optional product-specific editorial sections ({ h2, p }[]), for real,
    // owner-supplied content that only this product has (see
    // backend/lib/productCompare.js). Renders nothing until a product has them.
    const ownSectionsHtml = (Array.isArray(product.productSections) ? product.productSections : [])
      .filter((x) => x && x.h2 && x.p)
      .map((x) => `<h2>${esc(x.h2)}</h2><p>${esc(x.p)}</p>`).join('');
    const specsHtml = cmp
      ? `<h2>${esc(product.name)} key specifications</h2>${specRows(cmp.distinctSpecs)}${cmp.sharedSpecs.length ? `<h2>Specifications shared with ${sibLinks}</h2>${specRows(cmp.sharedSpecs)}` : ''}`
      : `<h2>Specifications</h2>${specRows(specs)}`;
    const productReviews = reviewsBySlug[product.slug] || [];
    const reviewSummary = ratingSummary(productReviews);
    const reviewsHtml = reviewSummary.count
      ? `<h2>Customer reviews</h2><p>${reviewSummary.average.toFixed(1)} out of 5 from ${reviewSummary.count} review${reviewSummary.count === 1 ? '' : 's'}.</p>
      ${productReviews.slice(0, 10).map((r) => `<blockquote><p>${'★'.repeat(r.rating)} ${r.title ? `<strong>${esc(r.title)}</strong> — ` : ''}${esc(r.body)}</p><cite>${esc(r.author_name)}${r.author_location ? `, ${esc(r.author_location)}` : ''}${r.verified_purchase ? ' · Verified purchase' : ''}</cite></blockquote>`).join('')}`
      : '';
    const seoTitle = productSeoTitle(product);
    // Real product images (dye-sub photos we actually ship), absolute URLs for
    // Product schema. Derived from the size in the slug.
    const sizeM = product.slug.match(/(\d+x\d+)/);
    let productImages = [];
    // Prefer the product's real photo gallery so schema image[] matches the
    // gallery shown on the page (raster only — SVG diagrams are excluded here).
    const galleryImgs = Array.isArray(product.gallery)
      ? product.gallery.map((g) => (typeof g === 'string' ? g : g && g.src)).filter(Boolean)
      : [];
    const rasterGallery = galleryImgs.filter((s) => !/\.svg$/i.test(s));
    if (rasterGallery.length) {
      productImages = rasterGallery.map((s) => (/^https?:/.test(s) ? s : ORIGIN + s));
    } else if (sizeM) {
      productImages = [1, 2, 3].map((n) => `${ORIGIN}/images/tents/${sizeM[1]}-${n}wall.webp`);
    } else if (product.category === 'table-covers') {
      const k = product.slug.includes('stretch') ? 'stretch' : 'pleated';
      productImages = [`${ORIGIN}/images/table-covers/${k}.webp`];
    } else if (product.slug.startsWith('standard-') || product.slug.startsWith('deluxe-') || product.slug === 'x-stand-banner' || product.slug === 'step-and-repeat-backdrop' || product.slug === 'table-top-banner-stand') {
      productImages = [`${ORIGIN}/images/displays/${product.slug}.webp`];
    }
    const cat = CAT_BY_PRODUCT[product.category];
    const crumbParent = cat
      ? `<a href="/${cat.slug}">${esc(cat.nav)}</a>`
      : `<a href="/products">Products</a>`;
    // Product photography in the CRAWLED html. The gallery is authored with real
    // alt text, so prefer it; otherwise fall back to the same images already
    // used for og:image (for canopies that is the 1/2/3-wall set, which doubles
    // as a configuration comparison). Client-side galleries stay as they are.
    const galleryShots = (Array.isArray(product.gallery) ? product.gallery : [])
      .map((g) => (typeof g === 'string' ? { src: g, alt: '' } : g))
      .filter((g) => g && g.src && !/\.svg$/i.test(g.src))
      .slice(0, 4);
    const shots = galleryShots.length
      ? galleryShots.map((g) => ({ src: g.src.replace(ORIGIN, ''), alt: g.alt || `${product.name} — custom printed by ${BRAND}` }))
      : productImages.slice(0, 3).map((src, i) => ({
        src: src.replace(ORIGIN, ''),
        alt: `${product.name}${sizeM ? ` with ${i + 1} printed wall${i ? 's' : ''}` : ''} — custom printed by ${BRAND}`
      }));
    const shotsHtml = shots.length
      ? `<div class="product-shots">${shots.map((g) => `<img src="${g.src}" alt="${esc(g.alt)}" width="640" height="640" loading="lazy" decoding="async">`).join('')}</div>`
      : '';

    const body = `
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / ${crumbParent} / <span>${esc(product.name)}</span></nav>
      <h1>${esc(seoTitle.h1)}</h1>
      ${shotsHtml}
      <p>${esc(product.description)}</p>
      ${contextLinksHtml(`/products/${product.slug}`)}
      <p>${startingPrice != null
        ? `<strong>Starting at $${startingPrice}${priceDisp.startingNote ? ` — ${esc(priceDisp.startingNote.toLowerCase())}` : ''}.</strong>${priceDisp.full ? ` ${esc(priceDisp.full.label)}: $${priceDisp.full.price}.` : ''}`
        : `<strong>Request a quote for pricing.</strong>`} ${esc(product.turnaround)}</p>
      <p>${esc(productPolicyNote(product))} <a href="/returns">Returns</a> · <a href="/warranty">Warranty details</a></p>
      ${ownSectionsHtml}
      ${featuresHtml}
      ${Array.isArray(product.whatsIncluded) && product.whatsIncluded.length ? `<h2>What's in the box</h2><ul>${product.whatsIncluded.map((w) => `<li>${esc(w)}</li>`).join('')}</ul>` : ''}
      ${Array.isArray(product.applications) && product.applications.length ? `<h2>Applications</h2><ul>${product.applications.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
      ${specsHtml}
      <p><a href="/products/${product.slug}">${startingPrice != null ? `Configure your ${esc(product.name)} and get an instant price →` : `Configure your ${esc(product.name)} and request a quote →`}</a> <a href="/free-artwork-proof">How the free artwork proof works</a></p>
      <h2>Frequently asked questions</h2>
      ${faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>${faqLinksHtml(f)}`).join('')}
      ${reviewsHtml}
      <h2>Related products</h2>
      <ul>${related.map((r) => `<li><a href="/products/${r.slug}">${esc(r.name)}</a></li>`).join('')}</ul>
      <h2>Guides for your booth</h2>
      <ul>${guidesForCategory(product.category)
        .map((slug) => {
          const g = posts.find((pp) => pp.slug === slug);
          return g ? `<li><a href="/blog/${slug}">${esc(g.title)}</a></li>` : '';
        })
        .join('')}</ul>`;
    return render({
      seed: { kind: 'product', slug: product.slug, data: { ...product, faqs: getProductFaqs(product), ...(cmp ? { comparison: cmp } : {}) } },
      path: `/products/${product.slug}`,
      title: `${seoTitle.title} | ${BRAND}`,
      description: seoTitle.description(startingPrice, product),
      image: productImages[0] || productPhoto(product),
      imageAlt: `${product.name} — custom printed by ${BRAND}`,
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          // Stable @id so the node is addressable and de-duplicated.
          '@id': `${ORIGIN}/products/${product.slug}#product`,
          url: `${ORIGIN}/products/${product.slug}`,
          name: product.name,
          description: product.description,
          ...(productImages.length ? { image: productImages } : {}),
          // sku = the real internal product code (the slug); no fabricated GTIN/MPN.
          sku: product.slug,
          category: cat ? cat.nav : product.category,
          brand: { '@type': 'Brand', name: BRAND },
          // Rating markup only from real, approved reviews — never a default.
          ...(reviewSummary.count
            ? {
                aggregateRating: { '@type': 'AggregateRating', ratingValue: String(reviewSummary.average), reviewCount: reviewSummary.count, bestRating: '5', worstRating: '1' },
                review: productReviews.slice(0, 5).map((r) => ({
                  '@type': 'Review',
                  reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5', worstRating: '1' },
                  author: { '@type': 'Person', name: r.author_name },
                  ...(r.title ? { name: r.title } : {}),
                  reviewBody: r.body,
                  datePublished: (r.approved_at || r.created_at).slice(0, 10)
                }))
              }
            : {}),
          // Offer only when there is a real price — no fake price on quote
          // products. When the "from" floor is a cheaper configuration than the
          // default build (canopy: graphic-only vs full set), emit an
          // AggregateOffer with lowPrice/highPrice so Google is never told the
          // floor price represents the complete product.
          ...(startingPrice != null
            ? {
                offers: (() => {
                  const priceValidUntil = new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
                  // priceValidUntil is how long the stated price holds. It is not a
                  // return window. Shipping and returns come from offerPolicy.mjs:
                  // no flat rate (a $0 rate would mean free shipping) and no
                  // return window (published policy is remedy-only, no refunds).
                  const merchantProps = {
                    priceValidUntil,
                    ...offerMerchantPolicy()
                  };
                  return priceDisp.full
                    ? {
                        '@type': 'AggregateOffer',
                        priceCurrency: 'USD',
                        lowPrice: String(startingPrice),
                        highPrice: String(priceDisp.full.price),
                        offerCount: 2,
                        // Every item is custom printed to order — not held in stock.
                        availability: 'https://schema.org/MadeToOrder',
                        itemCondition: 'https://schema.org/NewCondition',
                        url: `${ORIGIN}/products/${product.slug}`,
                        // Connect the offer to the central OnlineStore/Organization.
                        seller: { '@id': `${ORIGIN}/#organization` },
                        ...merchantProps
                      }
                    : {
                        '@type': 'Offer',
                        priceCurrency: 'USD',
                        price: String(startingPrice),
                        availability: 'https://schema.org/MadeToOrder',
                        itemCondition: 'https://schema.org/NewCondition',
                        url: `${ORIGIN}/products/${product.slug}`,
                        seller: { '@id': `${ORIGIN}/#organization` },
                        ...merchantProps
                      };
                })()
              }
            : {})
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            cat
              ? { '@type': 'ListItem', position: 2, name: cat.nav, item: `${ORIGIN}/${cat.slug}` }
              : { '@type': 'ListItem', position: 2, name: 'Products', item: `${ORIGIN}/products` },
            { '@type': 'ListItem', position: 3, name: product.name, item: `${ORIGIN}/products/${product.slug}` }
          ]
        },
        ...(faqs.length
          ? [{
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a }
              }))
            }]
          : [])
      ]
    });
  });
}

// ---- Locations hub ----
routes.push(() => {
  const us = territories.filter((t) => t.country === 'US');
  const ca = territories.filter((t) => t.country === 'CA');
  const body = `
    <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Locations</span></nav>
    <h1>Custom Canopy Tents Across the US and Canada</h1>
    <p>${esc(BRAND)} ships custom printed pop-up canopy tents, with up to 3 printed walls, to every
    US state and Canadian province, priced in USD or CAD.</p>
    <h2>Popular cities</h2>
    <p>Trade show displays printed and shipped to major convention cities, with local venue, industry and shipping details.</p>
    <ul>${SEO_CITIES.filter((c) => isCategoryCityLive('trade-show-displays', c.slug)).map((c) => `<li><a href="/trade-show-displays/${c.slug}">Trade show displays in ${esc(cityWithAbbr(c))}</a></li>`).join('')}</ul>
    <h2>Canopy cities</h2>
    <ul>${SEO_CITIES.filter((c) => isCategoryCityLive('trade-show-canopies', c.slug)).map((c) => `<li><a href="/trade-show-canopies/${c.slug}">Trade show canopies in ${esc(cityWithAbbr(c))}</a></li>`).join('')}</ul>
    <h2>Banner cities</h2>
    <ul>${BANNER_PAGE_CITIES.filter((c) => isCategoryCityLive('banners', c.slug)).map((c) => `<li><a href="/banners/${c.slug}">Custom banners in ${esc(cityWithAbbr(c))}</a></li>`).join('')}</ul>
    <h2>City buying pages</h2>
    <ul>
      <li><a href="/retractable-banner-stands-los-angeles">Banner stands in Los Angeles</a></li>
      <li><a href="/step-and-repeat-backdrop-chicago">Step and repeat backdrops in Chicago</a></li>
    </ul>
    <h2>United States</h2>
    <ul>${us.filter((t) => isStateLive(t.slug)).map((s) => `<li><a href="/locations/${s.slug}">Canopy tents in ${esc(s.name)}</a></li>`).join('')}</ul>
    <h2>Canada</h2>
    <ul>${ca.filter((t) => isStateLive(t.slug)).map((s) => `<li><a href="/locations/${s.slug}">Canopy tents in ${esc(s.name)}</a></li>`).join('')}</ul>
    <h2>Order for your city</h2>
    <p>Apex prints to order and ships across the US and Canada — there's no local storefront to visit. Configure a
    <a href="/custom-canopies">canopy</a>, <a href="/banner-stands">banner stand</a>, <a href="/backdrops">backdrop</a>
    or <a href="/table-covers">table cover</a> for an instant online price and ship it to your venue, hotel or business
    address, or <a href="/quote">request a quote</a> for a full booth. Every order includes a free artwork proof before printing.</p>`;
  return render({
    path: '/locations',
    title: `Custom Canopy Tents Across the US & Canada | ${BRAND}`,
    description: 'Custom printed canopy tents shipped to every US state and Canadian province, with instant online pricing in USD or CAD.',
    image: CANOPY_OG,
    imageAlt: `Custom printed canopy tents shipped across the US & Canada — ${BRAND}`,
    body
  });
});

// State/province meta descriptions. The old version was a single template with
// the name and three cities swapped in, which made 64 pages look identical to
// anything scoring description diversity. This builds each one from the state's
// OWN content — the event types it actually lists — and rotates the sentence
// shape by slug so neighbouring states do not read alike. Falls back to the
// city list only where a state has no content entry.
const stateDescription = (s, content, areaWord) => {
  const cities = s.cities.slice(0, 3).join(', ');
  // Event labels are authored like "Rodeos & fairs" or "Las Vegas trade shows".
  // Lower-case the first word only when it is a common noun, so proper nouns
  // (Las Vegas, Mardi Gras, Cheyenne Frontier Days) keep their capitals.
  const ev = (content && Array.isArray(content.events) ? content.events : [])
    .map((e) => (/[A-Z]/.test(e.slice(1)) ? e : e.charAt(0).toLowerCase() + e.slice(1)));
  // Comma-joined, never "and ... and": several labels already contain "&".
  const one = ev[0] || '';
  const two = ev.slice(0, 2).join(', ');
  const shapes = [
    () => `Custom printed canopy tents for ${two} in ${s.name}. Instant online pricing, a free artwork proof and shipping ${areaWord}.`,
    () => `Branded pop-up canopy tents shipped ${areaWord} across ${s.name} — built for ${two}, with instant pricing online.`,
    () => `Custom canopy tents in ${s.name} for ${two}. Configure size and printed walls online for an instant price.`,
    () => `Printed canopy tents for ${s.name} events — ${two} — with instant online pricing and a free artwork proof.`,
    () => `Custom printed canopy tents for ${one} in ${s.name}, with instant online pricing, a free artwork proof and shipping ${areaWord}.`,
    () => `Canopy tents printed to order for ${s.name} — ${two} — shipped to ${cities} and ${areaWord}.`
  ];
  const fallback = `Custom printed canopy tents in ${s.name}. Instant online pricing and shipping to ${cities} and ${areaWord}.`;
  if (!ev.length) return fallback;
  // deterministic per state, so a rebuild never reshuffles descriptions
  const seed = [...s.slug].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  const ordered = shapes.map((_, i) => shapes[(seed + i) % shapes.length]);
  const candidates = ordered.map((b) => b()).filter((d) => d.length >= 140 && d.length <= 160);
  if (candidates[0]) return candidates[0];
  // No shape landed in range — take the closest to 152, but never one that
  // would truncate, so a short-event state still gets a clean snippet.
  const rest = ordered.map((b) => b()).sort((a, b) => Math.abs(152 - a.length) - Math.abs(152 - b.length));
  return rest.find((d) => d.length <= 160) || fallback;
};

// A product list item carrying the product's real photo. Category and landing
// pages previously rendered link-only lists, so a crawler saw no imagery at all
// on the pages that target the head terms. Alt text describes the product.
const productLi = (p) => {
  const photo = productPhoto(p);
  const img = photo
    ? `<img src="${photo.replace(ORIGIN, '')}" alt="${esc(`${p.name} — custom printed by ${BRAND}`)}" width="320" height="320" loading="lazy" decoding="async"> `
    : '';
  return `<li>${img}<a href="/products/${p.slug}">${esc(p.name)}</a> — ${priceFrom(p)}. ${esc(p.tagline)}</li>`;
};

// ---- Each state/province + city ----
for (const s of territories) {
  const areaWord = s.country === 'CA' ? 'province-wide' : 'statewide';
  const isPriority = PRIORITY_STATES.has(s.slug);   // full editorial body
  const isIndexed = isStateIndexable(s.slug);       // competes in the index (src/data/indexability.js)
  const content = stateContent[s.slug];
  const local = LOCAL_FACTS[s.slug];
  // States without verified local facts are not written (301 to /locations).
  if (isIndexed) routes.push(() => {
    // SEO cities link to their canonical /trade-show-displays/{city} page (not the
    // redirecting /locations/{state}/{city}); other cities keep the canopy page.
    const cityLinks = s.cities
      .map((c) => {
        const cs = slugify(c);
        const seo = SEO_CITIES.find((x) => x.slug === cs && x.stateSlug === s.slug);
        // City pages are removed; only a live city hub is linked, the rest are plain text.
        return seo && isCategoryCityLive('trade-show-displays', cs)
          ? `<li><a href="/trade-show-displays/${cs}">Trade show displays in ${esc(c)}, ${s.abbr}</a></li>`
          : (isCategoryCityLive('trade-show-canopies', cs)
            ? `<li><a href="/trade-show-canopies/${cs}">Trade show canopies in ${esc(c)}, ${s.abbr}</a></li>`
            : `<li>${esc(c)}, ${s.abbr}</li>`);
      })
      .join('');
    // State → City (§27): every SEO city in this state, linked to its canonical page.
    const seoInState = SEO_CITIES.filter((c) => c.stateSlug === s.slug && isCategoryCityLive('trade-show-displays', c.slug));
    const seoCitiesHtml = seoInState.length
      ? `<h2>Trade show display cities in ${esc(s.name)}</h2><ul>${seoInState.map((c) => `<li><a href="/trade-show-displays/${c.slug}">Trade show displays in ${esc(cityWithAbbr(c))}</a></li>`).join('')}</ul>`
      : '';
    const canopyInState = SEO_CITIES.filter((c) => c.stateSlug === s.slug && isCategoryCityLive('trade-show-canopies', c.slug));
    const canopyCitiesHtml = canopyInState.length
      ? `<h2>Canopy cities in ${esc(s.name)}</h2><ul>${canopyInState.map((c) => `<li><a href="/trade-show-canopies/${c.slug}">Trade show canopies in ${esc(cityWithAbbr(c))}</a></li>`).join('')}</ul>`
      : '';
    const bannerInState = BANNER_PAGE_CITIES.filter((c) => c.stateSlug === s.slug && isCategoryCityLive('banners', c.slug));
    const bannerCitiesHtml = bannerInState.length
      ? `<h2>Banner cities in ${esc(s.name)}</h2><ul>${bannerInState.map((c) => `<li><a href="/banners/${c.slug}">Custom banners in ${esc(cityWithAbbr(c))}</a></li>`).join('')}</ul>`
      : '';
    const products6 = `<ul>${coreProducts.slice(0, 6).map((p) => `<li><a href="/products/${p.slug}">${esc(p.name)}</a> — ${priceFrom(p)}</li>`).join('')}</ul>`;
    const sizesList = `<ul>${SIZES.map((z) => `<li><a href="/sizes/${z.slug}">${esc(z.label)} canopy tent</a></li>`).join('')}</ul>`;
    const sizePhotos = SIZES
      .map((z) => `<img src="/images/tents/${z.slug}-1wall.webp" alt="${esc(z.label)} custom printed canopy tent" width="1200" height="900" loading="lazy" decoding="async">`)
      .join('');
    const sizeComparison = `<ul>${SIZE_COMPARISON.map(([sz, txt]) => `<li><a href="/sizes/${sz}">${sz} canopy tent</a> — ${esc(txt)}</li>`).join('')}</ul>`;

    const localBody = local
      ? `<h2>Events and venues in ${esc(s.name)}</h2>
         <ul>${content.events.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
         ${local.venues.length ? `<ul>${local.venues.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>` : ''}
         <ul>${local.events.map(([n, when, where]) => `<li>${esc(n)} — ${esc(when)}, ${esc(where)}</li>`).join('')}</ul>
         ${STATE_OUTDOOR[s.slug] ? `<h2>Setting up outdoors in ${esc(s.name)}</h2><p>${esc(STATE_OUTDOOR[s.slug])}</p>` : ''}
         <p>${esc(BUYING_GUIDE_NOTE)} ${SIZE_COMPARISON.map(([sz]) => `<a href="/sizes/${sz}">${sz} canopy tent</a>`).join(', ')}.</p>`
      : '';
    const stateBuy = STATE_LOCAL_BUYING[s.slug];
    const stateBuyHtml = stateBuy
      ? `<h2>${esc(stateBuy.h2)}</h2>${stateBuy.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}<ul>${stateBuy.links.map((l) => `<li><a href="${l.to}">${esc(l.label)}</a></li>`).join('')}</ul>`
      : '';
    // Priority markets get genuinely unique, useful content; the long tail gets
    // a minimal page and is noindex'd (see robots below).
    const richBody = isPriority && content
      ? `${local ? '' : `<h2>Custom canopy tents in ${esc(s.name)}</h2>`}<p>${esc(local ? distinctIntro(s.slug) : content.intro)}</p>
         <p>${sizePhotos}</p>
         ${local ? '' : `<h2>Popular event uses in ${esc(s.name)}</h2>
         <ul>${content.events.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>`}
         ${local ? localBody : `         <h2>Choosing a canopy size for ${esc(s.name)} events</h2>
         ${sizeComparison}
         <h2>Outdoor event considerations</h2>
         <ul>${OUTDOOR_CONSIDERATIONS.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
         <h2>Printed wall options</h2>
         <p>Add full or half printed walls (up to 3, any mix — both cost the same per wall), print the
         canopy top and valance, and pick standard 6-8 day or rush 2-3 day production. Order 3+ tents
         for volume pricing.</p>
         <h2>Artwork &amp; branding</h2>
         <ul>${ARTWORK_NOTES.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
         <h2>How ordering works</h2><ol>${ORDERING_STEPS.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
         `}
         ${local ? '' : `<h2>Shop canopy tents</h2>${products6}
         <h2>Custom canopy tent FAQs</h2>
         ${STATE_FAQS.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`}`
      : `<p>Order custom printed pop-up canopy tents in ${esc(s.name)} with instant online pricing and
         shipping to ${esc(s.cities.join(', '))} and ${areaWord}.</p>
         <h2>Canopy sizes</h2>${sizesList}
         <h2>Popular products</h2>${products6}`;

    const body = `
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/locations">Locations</a> / <span>${esc(s.name)}</span></nav>
      <h1>Custom Printed Canopy Tents in ${esc(s.name)}</h1>
      ${richBody}
      ${stateBuyHtml}
      ${regionNavHtml(s.slug)}
      ${seoCitiesHtml}
      ${canopyCitiesHtml}
      ${bannerCitiesHtml}
      ${s.slug === 'california' ? '<h2>Los Angeles banner stands</h2><ul><li><a href="/retractable-banner-stands-los-angeles">Banner stands in Los Angeles</a></li></ul>' : ''}
      <h2>Cities we serve in ${esc(s.name)}</h2><ul>${cityLinks}</ul>`;
    return render({
      path: `/locations/${s.slug}`,
      title: fitTitle(`Custom Canopy Tents in ${s.name}`),
      description: stateDescription(s, content, areaWord),
      image: CANOPY_OG,
      imageAlt: `Custom printed canopy tents in ${s.name} — ${BRAND}`,
      // Every state page carries unique content, but only the markets with a
      // canonical city page compete in the index — 64 pages chasing one head
      // term plus a geo modifier split authority on a young domain. The rest
      // stay noindex,follow: readable, linked, still passing equity onward.
      robots: isIndexed ? undefined : 'noindex, follow',
      body,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Locations', item: `${ORIGIN}/locations` },
            { '@type': 'ListItem', position: 3, name: s.name, item: `${ORIGIN}/locations/${s.slug}` }
          ]
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Custom Printed Canopy Tents in ${s.name}`,
          url: `${ORIGIN}/locations/${s.slug}`,
          description: stateDescription(s, content, areaWord),
          isPartOf: { '@type': 'WebSite', url: `${ORIGIN}/` },
          about: { '@type': 'Place', name: s.name }
        },
        // Matches the four FAQs rendered on the page, verbatim — only on pages
        // that render them (regions with LOCAL_FACTS drop the shared FAQ block).
        ...(local ? [] : [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: STATE_FAQS.map(([q, a]) => ({
            '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a }
          }))
        }])
      ]
    });
  });

  // /locations/{state}/{city} pages are removed: they 301 to the state page
  // (or the city's hub) via src/data/removedLocations.js.
}

// ---- Contact + Quote ----
routes.push(() =>
  render({
    path: '/contact',
    title: `Contact Us | ${BRAND}`,
    description: `Contact ${BRAND} — custom printed trade show displays shipped across the US and Canada. Email, phone and business hours.`,
    body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Contact</span></nav>
      <h1>Contact ${esc(BRAND)}</h1>
      <p>We help businesses, teams and event vendors across the US and Canada get branded trade show
      displays — canopy tents, banner stands, backdrops and table covers — produced and delivered.
      Email ${esc(brand.email)} or call ${esc(brand.phone)}, ${esc(brand.hours)}.</p>`
  })
);
routes.push(() =>
  render({
    path: '/quote',
    title: `Request a Quote | ${BRAND}`,
    description: `Request a custom trade show display quote from ${BRAND} — canopy tents, banner stands, backdrops and table covers. Send your size and artwork.`,
    body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Quote</span></nav>
      <h1>Request a Custom Quote</h1>
      <p>Most configurations — canopy tents, banner stands, backdrops and table covers — are priced
      instantly on the product pages. For large fleet orders, non-standard sizes or anything unusual,
      tell us the size, quantity and print coverage and upload your artwork — we'll come back with
      pricing and a proof. <a href="/free-artwork-proof">How the free artwork proof works</a>.</p>`
  })
);

// ---- Static info / trust pages (About, Artwork, Shipping, Returns, etc.) ----
for (const page of PAGES) {
  routes.push(() => {
    const blocks = page.blocks
      .map((b) => {
        const h = b.h ? `<h2>${esc(b.h)}</h2>` : '';
        const p = b.p ? `<p>${esc(b.p)}</p>` : '';
        const list = b.list ? `<ul>${b.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : '';
        const links = b.links ? `<p>${b.links.map((l) => `<a href="${l.to}">${esc(l.label)}</a>`).join(' · ')}</p>` : '';
        return h + p + list + links;
      })
      .join('');
    return render({
      path: `/${page.slug}`,
      title: `${page.title} | ${BRAND}`,
      description: page.description,
      // Stub policy pages (shipping/returns/warranty) are noindex until they
      // carry real terms — linked and reachable, but not indexed thin.
      robots: page.stub ? 'noindex, follow' : undefined,
      body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>${esc(page.nav)}</span></nav>
        <h1>${esc(page.title)}</h1>${articleMetaHtml(`/${page.slug}`)}${blocks}`,
      ...(CONTENT_DATES[`/${page.slug}`]
        ? {
            jsonLd: [
              articleJsonLd({
                path: `/${page.slug}`,
                headline: page.title,
                description: page.description,
                image: existsSync(join(PUBLIC_DIR, 'images/og-apex-trade-show.jpg'))
                  ? `${ORIGIN}/images/og-apex-trade-show.jpg`
                  : undefined
              }),
              {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
                  { '@type': 'ListItem', position: 2, name: page.nav, item: `${ORIGIN}/${page.slug}` }
                ]
              }
            ]
          }
        : {})
    });
  });
}

// ---- Private / app routes: noindex stubs ----
// These React routes are not prerendered, so without a stub the SPA rewrite
// serves the HOME index.html for them — which would index /login etc. as a
// duplicate of the homepage. Each stub is noindex,follow with a self canonical
// and non-home content; React replaces it with the real page on mount.
const PRIVATE_ROUTES = [
  { path: '/login', title: 'Sign In', h1: 'Sign in to your account' },
  { path: '/register', title: 'Create Account', h1: 'Create an account' },
  { path: '/account', title: 'My Account', h1: 'My account' },
  { path: '/admin', title: 'Admin', h1: 'Admin' },
  { path: '/review', title: 'Write a Review', h1: 'Write a review' },
  { path: '/order', title: 'Place Your Order', h1: 'Place your order' },
  // Defensive noindex stubs for private/transactional paths that are not React
  // routes today — without a stub the SPA rewrite would serve HOME content at
  // these URLs (an indexable home duplicate) if they were ever hit or linked.
  { path: '/cart', title: 'Cart', h1: 'Your cart' },
  { path: '/checkout', title: 'Checkout', h1: 'Checkout' },
  { path: '/reset-password', title: 'Reset Password', h1: 'Reset your password' },
  { path: '/forgot-password', title: 'Forgot Password', h1: 'Forgot your password' }
];
for (const r of PRIVATE_ROUTES) {
  routes.push(() =>
    render({
      path: r.path,
      title: `${r.title} | ${BRAND}`,
      description: `${r.title} — a private ${BRAND} account page.`,
      robots: 'noindex, follow',
      body: `<h1>${esc(r.h1)}</h1><p>This is a private page. <a href="/">Return to the home page</a>.</p>`
    })
  );
}

// ---- Load dashboard-authored content from Supabase at build time ----
const supabasePosts = await loadPublishedPosts();
const reviewsBySlug = await loadApprovedReviews();
// Merge in-repo static articles (static wins on slug clash), newest first.
const postBySlug = new Map();
for (const p of supabasePosts) postBySlug.set(p.slug, p);
for (const a of STATIC_ARTICLES) postBySlug.set(a.slug, a);
const posts = [...postBySlug.values()].sort(
  (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
);
seoMap = await loadSeoMap();
contentMap = await loadContentMap();
const redirectRules = await loadRedirects();

// Consolidate duplicate-topic articles: any post that canonicalises to another
// article becomes a REAL 301 to that target (not a separate HTTP-200 duplicate).
// These posts are skipped in the blog render loop below, so the only response for
// their URL is the edge 301. (e.g. what-size-canopy-tent-should-i-buy and
// how-much-does-a-custom-printed-canopy-tent-cost.)
for (const p of posts) {
  if (!p.canonical) continue;
  const dest = /^https?:/.test(p.canonical) ? new URL(p.canonical).pathname : p.canonical;
  if (dest === `/blog/${p.slug}`) continue; // self — nothing to redirect
  if (!redirectRules.some((r) => r.source === `/blog/${p.slug}`)) {
    redirectRules.push({ source: `/blog/${p.slug}`, destination: dest, code: 301 });
  }
}

// Reflect pricing overrides in the prerendered "from $X" listing badges.
const pricingOverrides = await loadPricingOverrides();
for (const p of productList) {
  if (pricingOverrides[p.slug]) p.startingPrice = startingPriceFor(pricingOverrides[p.slug]);
}

// Blog index. One self-canonical URL per slice. Page 1 is /blog (written with
// the other routes, so it stays a known route). Page 2+ is written afterwards
// to /blog/page/N and is intentionally NOT a known route — the edge rewrite
// serves that file for /blog?page=N. Canonicalised-away posts are omitted so
// the index does not link at a 301.
const listingPosts = postsForBlogIndex(posts);
const blogListingPageCount = blogPageCount(listingPosts.length);

function blogPaginationNav(page) {
  if (blogListingPageCount < 2) return '';
  const { prev, next, pages } = paginationLinks(page, blogListingPageCount);
  const parts = [];
  if (prev) parts.push(`<a href="${esc(prev.href)}">Previous</a>`);
  for (const item of pages) {
    parts.push(`<a href="${esc(item.href)}"${item.current ? ' aria-current="page"' : ''}>${item.n}</a>`);
  }
  if (next) parts.push(`<a href="${esc(next.href)}">Next</a>`);
  return `<nav class="blog-pagination" aria-label="Blog pages">${parts.join('')}</nav>`;
}

function blogListingDigestHtml(page) {
  const slice = sliceBlogPage(listingPosts, page);
  const digest = blogListingDigest(page, blogListingPageCount, slice);
  if (!digest) return '';
  const lines = digest.items
    .map((item) => `<li><strong>${esc(item.title)}</strong>${item.detail ? ` ${esc(item.detail)}` : ''}</li>`)
    .join('');
  return `<section class="blog-page-digest"><h2>${esc(digest.heading)}</h2><p>${esc(digest.intro)}</p><ol>${lines}</ol></section>`;
}

function blogListingDocument(page) {
  const slice = sliceBlogPage(listingPosts, page);
  const lead = blogListingLead(page, blogListingPageCount, slice);
  const title = blogListingTitle(page, BRAND);
  const description = blogListingDescription(page);
  const items = slice
    .map(
      (p) =>
        // Title and date only: the descriptions live on the Learning Center
        // (/resources) and on each post, so this archive is not a copy of it.
        `<li><a href="/blog/${p.slug}">${esc(p.title)}</a>${p.publishedAt ? ` — ${esc(p.publishedAt.slice(0, 10))}` : ''}</li>`
    )
    .join('');
  const nav = blogPaginationNav(page);
  const rels = blogRelLinks(ORIGIN, page, blogListingPageCount)
    .map((l) => `<link rel="${l.rel}" href="${esc(l.href)}">`)
    .join('\n');
  return render({
    seed: {
      kind: 'blog-index',
      page,
      data: {
        page,
        pageCount: blogListingPageCount,
        posts: slice.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt || '',
          coverUrl: p.coverUrl || null,
          tags: p.tags || [],
          publishedAt: p.publishedAt || null
        }))
      }
    },
    path: page === 1 ? '/blog' : `/blog/page/${page}`,
    publicPath: blogCanonicalPath(page),
    title,
    description,
    extraHead: rels,
    jsonLdId: 'blog-listing-jsonld',
    jsonLd: blogListingJsonLd({
      origin: ORIGIN,
      brandName: BRAND,
      page,
      pageCount: blogListingPageCount,
      posts: slice,
      title,
      description
    }),
    body: `<div data-blog-page="${page}"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Blog</span></nav>
      <h1>Apex Trade Show Blog</h1>
      <p>${esc(lead.before)}<a href="/resources">${esc(lead.link)}</a>${esc(lead.after)}</p>
      ${blogListingDigestHtml(page)}
      <h2>${page === 1 ? 'Latest articles' : `Articles, page ${page}`}</h2>
      ${nav}
      <ul class="blog-index-list">${items || '<li>Articles coming soon.</li>'}</ul>
      ${nav}</div>`
  });
}

routes.push(() => blogListingDocument(1));

// Each published post — full rendered HTML + BlogPosting JSON-LD.
for (const p of posts) {
  // Canonicalised-away duplicates are 301'd at the edge (see redirectRules above)
  // — do not also emit a 200 page for them.
  if (p.canonical) continue;
  routes.push(() => {
    const img = p.coverUrl ? (/^https?:\/\//.test(p.coverUrl) ? p.coverUrl : ORIGIN + p.coverUrl) : undefined;
    // Data-driven FAQ (optional): render the questions visibly AND emit FAQPage
    // from the SAME source, so the schema always matches what's on the page.
    const faqHtml = Array.isArray(p.faqs) && p.faqs.length
      ? `<h2>Frequently asked questions</h2>${p.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
      : '';
    // Topic-matched related products and articles. Size guides pin other
    // size guides (sign and print guides link to each other) instead of the
    // three newest posts that share the generic "Buying Guide" tag.
    const relProducts = productsForGuide(p.slug)
      .map((slug) => productList.find((x) => x.slug === slug))
      .filter(Boolean);
    const relProductsHtml = relProducts.length
      ? `<h2>Related products</h2><ul>${relProducts.map((x) => `<li><a href="/products/${x.slug}">${esc(x.name)}</a></li>`).join('')}</ul>`
      : '';
    const relArticles = relatedPostsFor(p, posts);
    const relArticlesHtml = relArticles.length
      ? `<h2>Related articles</h2><ul>${relArticles.map((o) => `<li><a href="/blog/${o.slug}">${esc(o.title)}</a></li>`).join('')}</ul>`
      : '';
    // EEAT byline: author + last-updated + reading time (all real/computed).
    const articleWords = String(p.html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    const readMin = Math.max(1, Math.round(articleWords / 200));
    const updatedStr = (p.updatedAt || p.publishedAt || '').slice(0, 10);
    const byline = `<p class="article-meta">By Apex Trade Show Production Team${updatedStr ? ` · Updated ${updatedStr}` : ''} · ${readMin} min read</p>`;
    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.seo?.description || p.excerpt,
        ...(img ? { image: img } : {}),
        datePublished: p.publishedAt || undefined,
        dateModified: p.updatedAt || p.publishedAt || undefined,
        author: { '@type': 'Organization', name: 'Apex Trade Show Production Team' },
        publisher: { '@type': 'Organization', name: BRAND, logo: { '@type': 'ImageObject', url: `${ORIGIN}/images/logo.png` } },
        mainEntityOfPage: `${ORIGIN}/blog/${p.slug}`
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${ORIGIN}/blog` },
          { '@type': 'ListItem', position: 3, name: p.title, item: `${ORIGIN}/blog/${p.slug}` }
        ]
      },
      ...(p.faqs && p.faqs.length
        ? [{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
          }]
        : [])
    ];
    return render({
      seed: {
        kind: 'post',
        slug: p.slug,
        data: { ...p, related: relArticles.map((o) => ({ slug: o.slug, title: o.title })) }
      },
      path: `/blog/${p.slug}`,
      title: `${p.seo?.title || p.title} | ${BRAND}`,
      description: p.seo?.description || p.excerpt,
      ...(img ? { image: img, imageAlt: p.title } : {}),
      body: `<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / <span>${esc(p.title)}</span></nav>
        <article><h1>${esc(p.title)}</h1>${byline}${p.coverUrl ? `<img src="${esc(p.coverUrl)}" alt="${esc(p.title)}" width="1200" height="800" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:10px;margin:1rem 0">` : ''}${p.html}${faqHtml}${relProductsHtml}${relArticlesHtml}</article>`,
      jsonLd
    });
  });
}

// Collect every real page path so the edge middleware can return a genuine 404
// for anything not in this set (fixes the SPA soft-404 where unknown URLs 200'd).
const knownRoutes = new Set();
for (const build of routes) {
  try {
    const raw = build();
    // Read and strip the explicit write-path marker (independent of canonical).
    const m = raw.match(/^<!--PP:([^>]*)-->/);
    const path = m ? m[1] : '/';
    const html = raw.replace(/^<!--PP:[^>]*-->/, '');
    write(path, html);
    knownRoutes.add(path.replace(/\/$/, '') || '/');
    count++;
  } catch (e) {
    console.error('prerender error:', e.message);
  }
}

// Page 2+ files. Not added to knownRoutes: requesting /blog/page/N directly
// must 404 so the only indexable URL for that slice is /blog?page=N.
for (let page = 2; page <= blogListingPageCount; page++) {
  const raw = blogListingDocument(page);
  const html = raw.replace(/^<!--PP:[^>]*-->/, '');
  write(`/blog/page/${page}`, html);
  count++;
}
console.log(`Prerendered ${count} pages (${posts.length} blog posts, ${blogListingPageCount} blog listing page(s)).`);


// ---- Sitemap: INDEXABLE pages only (city pages are noindex, so excluded) ----
// A dashboard SEO override can force a route out (robots: noindex) or reset its
// priority; both are honoured here.
// Per-URL lastmod from each page's own content sources (see
// scripts/lib/sitemap-lastmod.mjs): git blame of exactly the records a page is
// built from, with a committed manifest for shallow clones. Never the build time.
const LASTMOD = createLastmodResolver(join(__dirname, '..'));
const rec = (file, key) => ({ file, key });
const block = (re) => ({ file: 'scripts/prerender.mjs', find: re, outermost: true });
const lm = (loc, sources) => LASTMOD.resolve(loc, sources);
const productSrc = (slug) => [rec('backend/data/products.js', slug)];
const citySrc = (slug) => (BANNER_PAGE_CITIES.some((c) => c.slug === slug) && !SEO_CITIES.some((c) => c.slug === slug)
  ? [rec('src/data/batch2LocationPages.js', slug)]
  : [rec('src/data/citySeo.js', slug), rec('src/data/cityDetail.js', slug), { ...rec('src/data/cityContent.js', slug), optional: true }, { ...rec('src/data/batch2LocationPages.js', slug), optional: true }, { ...rec('src/data/batch3LocationPages.js', slug), optional: true }]);
const smUrl = (loc, priority, changefreq, lastmod) => {
  const o = seoMap[loc];
  if (o?.robots && /noindex/i.test(o.robots)) return null; // dropped from sitemap
  const p = o?.sitemap_priority != null ? String(o.sitemap_priority) : priority;
  const lm = lastmod && /^\d{4}-\d{2}-\d{2}/.test(String(lastmod)) ? String(lastmod).slice(0, 10) : null;
  return `  <url><loc>${ORIGIN}${loc}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ''}${changefreq ? `<changefreq>${changefreq}</changefreq>` : ''}<priority>${p}</priority></url>`;
};
// Split sitemaps by type (products / categories / pages / blog / locations),
// tied together by a sitemap index at /sitemap.xml. Each publish/rebuild
// regenerates them, so new products, pages, blog posts and landing pages appear
// automatically. Redirected/noindex URLs are excluded (smUrl returns null).
const buildUrlset = (rows) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.filter(Boolean).join('\n')}\n</urlset>\n`;

const smPages = [
  smUrl('/', '1.0', 'weekly', lm('/', [block(/path: '\/',/), { file: 'src/data/content.js', lines: /['"]home\./ }])),
  smUrl('/resources', '0.7', 'weekly', lm('/resources', [block(/path: '\/resources',/), { file: 'src/data/resources.js' }])),
  smUrl(TENT_RULES_PATH, '0.7', 'monthly', TENT_RULES_META.updated),
  smUrl('/quote', '0.4', undefined, lm('/quote', [block(/path: '\/quote'/)])),
  smUrl('/contact', '0.4', undefined, lm('/contact', [block(/path: '\/contact'/)])),
  ...SIZES.map((s) => smUrl(`/sizes/${s.slug}`, '0.7', undefined, lm(`/sizes/${s.slug}`, [rec('src/data/canopy.js', s.slug)]))),
  ...SOLUTIONS.map((s) => smUrl(`/solutions/${s.slug}`, '0.6', undefined, lm(`/solutions/${s.slug}`, [rec('src/data/solutions.js', s.slug)]))),
  // Indexable trust pages (stub policy pages are noindex and excluded).
  ...PAGES.filter((p) => !p.stub).map((p) => smUrl(`/${p.slug}`, '0.4', undefined, lm(`/${p.slug}`, [rec('src/data/pages.js', p.slug)])))
];
const smCategories = [
  // Product + city pilot pages: commercial landing pages, same weight as a category.
  ...CITY_PRODUCT_PAGES.map((cp) => smUrl(`/${cp.slug}`, '0.8', 'weekly', lm(`/${cp.slug}`, [rec('src/data/cityProductPages.js', cp.slug), { ...rec('src/data/batch3LocationPages.js', cp.slug), optional: true }]))),
  smUrl('/products', '0.9', 'weekly', lm('/products', [block(/path: '\/products',/), { file: 'src/data/productsGuide.js' }, { file: 'backend/data/products.js', lines: /^\s*(?:name|slug):\s*['"]/ }])),
  ...CATEGORY_PAGES.map((cp) => smUrl(`/${cp.slug}`, cp.hub ? '0.9' : '0.8', 'weekly', lm(`/${cp.slug}`, [rec('src/data/categoryPages.js', cp.slug)]))),
  smUrl('/trade-show-booth-packages', '0.8', 'weekly', lm('/trade-show-booth-packages', [{ file: 'src/data/boothPackages.js' }])),
  ...LANDING_PAGES.map((lp) => smUrl(`/${lp.slug}`, '0.7', 'weekly', lm(`/${lp.slug}`, [rec('src/data/landingPages.js', lp.slug)])))
];
const smProducts = productList.map((p) => smUrl(`/products/${p.slug}`, '0.8', undefined, lm(`/products/${p.slug}`, productSrc(p.slug))));
// Exclude posts canonicalised to another article — a canonicalised-away URL
// should not appear in the sitemap. Blog lastmod uses each post's real
// updated/published date (per-post), the most accurate signal available.
const postLmod = (p) => (p.updatedAt || p.publishedAt || '').slice(0, 10) || null;
const newestPost = posts.map(postLmod).filter(Boolean).sort().pop() || null;
const smBlog = [
  smUrl('/blog', '0.6', 'weekly', newestPost),
  // Each later slice is its own indexable URL. /blog?page=1 is not listed;
  // it 301s to /blog so the two cannot be canonicalised against each other.
  ...Array.from({ length: Math.max(0, blogListingPageCount - 1) }, (_, i) => {
    const page = i + 2;
    const last = sliceBlogPage(listingPosts, page).map(postLmod).filter(Boolean).sort().pop() || null;
    return smUrl(`/blog?page=${page}`, '0.5', 'weekly', last);
  }),
  ...posts.filter((p) => !p.canonical).map((p) => smUrl(`/blog/${p.slug}`, '0.6', undefined, postLmod(p)))
];

// Locations. Removed pages (src/data/removedLocations.js) are never listed.
// Exactly the URLs src/data/indexability.js calls indexable, the same rules the
// page templates use for robots, so a listed URL can never render noindex.
const smLocations = [
  smUrl('/locations', '0.6', 'monthly', lm('/locations', [block(/path: '\/locations',/), { file: 'src/data/citySeo.js', lines: /^\s*\{ slug: '/ }])),
  ...indexableLocationPaths().map((l) => {
    if (l.kind === 'city-category') {
      return smUrl(l.path, l.city.tier === 1 ? '0.6' : '0.5', 'weekly', lm(l.path, [rec('src/data/citySeo.js', l.cat.slug), ...citySrc(l.city.slug)]));
    }
    if (l.kind === 'legacy-city') {
      return smUrl(l.path, '0.5', undefined, lm(l.path, [rec('src/data/stateContent.js', l.state.slug), { ...rec('src/data/cityContent.js', l.path.split('/').pop()), optional: true }]));
    }
    return smUrl(l.path, '0.5', undefined, lm(l.path, [rec('src/data/stateContent.js', l.state.slug)]));
  })
];

const sitemapFiles = {
  'sitemap-pages.xml': smPages,
  'sitemap-categories.xml': smCategories,
  'sitemap-products.xml': smProducts,
  'sitemap-blog.xml': smBlog,
  'sitemap-locations.xml': smLocations
};
let smTotal = 0;
// Newest lastmod inside each child sitemap, for the index below.
const smNewest = {};
for (const [name, rows] of Object.entries(sitemapFiles)) {
  const clean = rows.filter(Boolean);
  // Gone (410) pages must never be submitted in a sitemap.
  const goneInSitemap = clean
    .map((r) => (r.match(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/) || [])[1])
    .filter((p) => p !== undefined && isGonePath(p || '/'));
  if (goneInSitemap.length) {
    console.error(`✗ ${name} lists ${goneInSitemap.length} gone (410) URL(s): ${goneInSitemap.join(', ')}`);
    process.exit(1);
  }
  smTotal += clean.length;
  writeFileSync(join(DIST, name), buildUrlset(clean));
  const dates = clean
    .map((r) => (r.match(/<lastmod>(\d{4}-\d{2}-\d{2})/) || [])[1])
    .filter(Boolean)
    .sort();
  if (dates.length) smNewest[name] = dates[dates.length - 1];
}
// Sitemap index at /sitemap.xml (referenced by robots.txt).
//
// Each entry carries the newest lastmod in that child sitemap. Without it the
// index says only "here are five files" and a crawler has to fetch all five to
// find out whether anything changed; with it, it can skip the ones that have
// not. That matters on a site where Search Console reports ~150 URLs as
// "Discovered - currently not indexed": every fetch we do not waste is one
// available for a URL that has never been crawled.
const sitemapIndex =
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  Object.keys(sitemapFiles).map((n) => (
    smNewest[n]
      ? `  <sitemap><loc>${ORIGIN}/${n}</loc><lastmod>${smNewest[n]}</lastmod></sitemap>`
      : `  <sitemap><loc>${ORIGIN}/${n}</loc></sitemap>`
  )).join('\n') +
  `\n</sitemapindex>\n`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemapIndex);
console.log(`Sitemap: ${smTotal} indexable URLs across ${Object.keys(sitemapFiles).length} sitemaps (index at /sitemap.xml).`);
{
  const st = LASTMOD.stats;
  console.log(`Sitemap lastmod: ${st.blame} from git blame, ${st.manifest} from manifest, ${st.head} from HEAD date (manifest stale), ${st.stale} stale manifest date (no git), ${st.none} omitted${LASTMOD.shallow ? ' [shallow clone]' : ''}.`);
  if (st.missingSource.length) console.warn(`  sitemap lastmod: source record not found for ${st.missingSource.length} URL(s):\n    ${st.missingSource.join('\n    ')}`);
  const stale = LASTMOD.staleEntries();
  if (process.env.SITEMAP_LASTMOD_WRITE === '1') {
    console.log(`  wrote ${LASTMOD.writeManifest()}`);
  } else if (stale.length) {
    console.warn(`  sitemap lastmod manifest is stale for ${stale.length} URL(s) — run \`npm run sitemap:lastmod\` and commit scripts/data/sitemap-lastmod.json.`);
    if (process.env.SITEMAP_LASTMOD_CHECK === '1') { console.warn(`    ${stale.slice(0, 50).join('\n    ')}`); process.exitCode = 1; }
  }
}

// ---- Google Merchant Center product feed (/feed.xml) ----
// RSS 2.0 + g: namespace. Only ACTIVE, instant-priced products are listed —
// quote-only SKUs have no advertisable price and are excluded (GMC requires a
// price). Prices are the real "starting at" (lowest purchasable config) in USD,
// matching the landing page. No GTIN/MPN exists, so identifier_exists=no. Images
// are the same absolute rasters the pages/schema use. USD feed for the US target;
// a CAD feed can be added later (see docs/MERCHANT_CENTER_SETUP.md).
{
  const feedRasters = (p) => (Array.isArray(p.gallery) ? p.gallery : [])
    .map((g) => (typeof g === 'string' ? g : g && g.src)).filter(Boolean)
    .filter((s) => !/\.svg$/i.test(s)).map((s) => (/^https?:/.test(s) ? s : ORIGIN + s));
  const plain = (s) => esc(String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
  const feedItems = [];
  let feedSkipped = 0;
  for (const p of productList) {
    const img = productPhoto(p);
    if (p.startingPrice == null || !img) { feedSkipped++; continue; } // quote-only or no image
    const rasters = feedRasters(p);
    const extra = rasters.filter((s) => s !== img).slice(0, 10);
    const desc = plain(p.seoDescription || p.description || p.tagline);
    const priceUsd = `${Number(p.startingPrice).toFixed(2)} USD`;
    feedItems.push(
      `  <item>\n` +
      `    <g:id>${esc(p.slug)}</g:id>\n` +
      `    <title>${plain(p.name)}</title>\n` +
      `    <description>${desc}</description>\n` +
      `    <link>${ORIGIN}/products/${esc(p.slug)}</link>\n` +
      `    <g:image_link>${esc(img)}</g:image_link>\n` +
      extra.map((s) => `    <g:additional_image_link>${esc(s)}</g:additional_image_link>\n`).join('') +
      `    <g:availability>in_stock</g:availability>\n` +
      `    <g:price>${priceUsd}</g:price>\n` +
      `    <g:condition>new</g:condition>\n` +
      `    <g:brand>${esc(BRAND)}</g:brand>\n` +
      `    <g:identifier_exists>no</g:identifier_exists>\n` +
      `    <g:google_product_category>Business &amp; Industrial &gt; Advertising &amp; Marketing &gt; Trade Show Displays</g:google_product_category>\n` +
      `    <g:product_type>${esc(p.category)}</g:product_type>\n` +
      `    <g:custom_label_0>${esc(p.category)}</g:custom_label_0>\n` +
      `    <g:custom_label_1>starting-price</g:custom_label_1>\n` +
      `  </item>`
    );
  }
  const feed =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n<channel>\n` +
    `  <title>${esc(BRAND)} — Product Feed</title>\n` +
    `  <link>${ORIGIN}/</link>\n` +
    `  <description>Custom trade show displays and event branding from ${esc(BRAND)}.</description>\n` +
    feedItems.join('\n') + `\n</channel>\n</rss>\n`;
  writeFileSync(join(DIST, 'feed.xml'), feed);
  console.log(`Merchant feed: ${feedItems.length} products in /feed.xml (${feedSkipped} quote-only/no-image excluded).`);
}

// A no-CMS (or failed) build must not drop redirects the last CMS build wrote.
function readGeneratedJson(file, re) {
  try {
    const src = readFileSync(file, 'utf8');
    const m = src.match(re);
    return m ? JSON.parse(m[1]) : null;
  } catch {
    return null;
  }
}
if (cmsLoad.redirects !== 'ok') {
  const prev = readGeneratedJson(
    join(__dirname, '..', 'src', 'generated', 'redirects.js'),
    /export const redirects = (\[[\s\S]*\]);/
  ) || [];
  // Keep the previously generated order. This run only knows the static
  // canonical-article redirects, so replacing the list would reshuffle it.
  const known = new Set(prev.map((r) => r && r.source));
  const extras = redirectRules.filter((r) => r && !known.has(r.source));
  redirectRules.length = 0;
  redirectRules.push(...prev.filter((r) => r && typeof r.source === 'string'), ...extras);
  if (prev.length) console.warn(`Preserved ${prev.length} previously generated redirect(s); CMS redirects were not loaded (${cmsLoad.redirects}).`);
}

// ---- Redirects: bake into a module the edge middleware imports ----
const redirectsModule =
  `// AUTO-GENERATED by scripts/prerender.mjs from the redirects table. Do not edit.\n` +
  `export const redirects = ${JSON.stringify(redirectRules, null, 2)};\n`;
mkdirSync(join(__dirname, '..', 'src', 'generated'), { recursive: true });
writeFileSync(join(__dirname, '..', 'src', 'generated', 'redirects.js'), redirectsModule);
console.log(`Redirects: ${redirectRules.length} rule(s) baked into middleware.`);
const removed = removedLocationRedirects();
writeFileSync(join(__dirname, '..', 'src', 'generated', 'locationRedirects.js'),
  `// AUTO-GENERATED by scripts/prerender.mjs from src/data/removedLocations.js. Do not edit.\n` +
  `export const locationRedirects = ${JSON.stringify(removed, null, 2)};\n`);
console.log(`Removed location pages: ${removed.length} URL(s) 301 to their nearest live page.`);
console.log(`Gone location pages: ${GONE_LOCATION_PATHS.length} URL(s) answer 410 (src/data/goneLocations.js); none prerendered.`);

// The manifests go LAST, on purpose. They are built by reading dist, and the
// sitemaps, sitemap index and feed.xml are written further up this file —
// generating the list any earlier misses them, and a missing entry means the
// middleware 404s a real file. The middleware test catches that.
// Static files the middleware must pass through rather than 404. Root files
// (favicon, robots.txt, the sitemaps, feed.xml) plus the display font under
// /fonts/. /assets, /images and /templates never reach the middleware — the
// matcher excludes those directories. /fonts/ does reach it, and a missing
// manifest entry 404s the preloaded woff2 on every page. Enumerated from the
// build rather than hardcoded so a new file cannot drift out of the list.
function listedStaticFiles(dir, prefix) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name !== 'index.html' && /\.[A-Za-z0-9]+$/.test(d.name))
    .map((d) => `${prefix}${d.name}`);
}
const rootFiles = [
  ...listedStaticFiles(DIST, '/'),
  ...listedStaticFiles(join(DIST, 'fonts'), '/fonts/')
].sort();

// Same guard for blog post URLs. Only /blog/* is preserved — code-generated
// routes are rebuilt above, and resurrecting a removed city page would be wrong.
if (cmsLoad.posts !== 'ok') {
  const prev = readGeneratedJson(
    join(__dirname, '..', 'src', 'generated', 'routes.js'),
    /export const KNOWN_ROUTES = new Set\((\[[\s\S]*?\])\);/
  ) || [];
  let kept = 0;
  for (const route of prev) {
    if (typeof route === 'string' && route.startsWith('/blog/') && !knownRoutes.has(route)) {
      knownRoutes.add(route);
      kept++;
    }
  }
  if (kept) console.warn(`Preserved ${kept} previously generated /blog/ route(s); CMS posts were not loaded (${cmsLoad.posts}).`);
}

writeFileSync(join(__dirname, '..', 'src', 'generated', 'blogListing.js'),
  `// AUTO-GENERATED by scripts/prerender.mjs — blog listing pages that were\n` +
  `// actually prerendered. Do not edit.\n` +
  `// Page 1 is /blog. Pages 2..N are served for /blog?page=N via an edge rewrite\n` +
  `// to /blog/page/N (that path is not a public route). A no-CMS build only counts\n` +
  `// in-repo articles; a production build with the CMS rewrites this number.\n` +
  `export const BLOG_LISTING_PAGE_COUNT = ${blogListingPageCount};\n`);

// Write the known-routes manifest the edge middleware imports for real 404s.
const routesModule =
  `// AUTO-GENERATED by scripts/prerender.mjs — every real page path. Do not edit.\n` +
  `export const KNOWN_ROUTES = new Set(${JSON.stringify([...knownRoutes].sort())});\n` +
  `// Static files the middleware must serve rather than 404 (root files and /fonts/).\n` +
  `export const STATIC_FILES = new Set(${JSON.stringify(rootFiles)});\n`;
mkdirSync(join(__dirname, '..', 'src', 'generated'), { recursive: true });
writeFileSync(join(__dirname, '..', 'src', 'generated', 'routes.js'), routesModule);
console.log(`Known routes manifest: ${knownRoutes.size} paths, ${rootFiles.length} static files.`);
