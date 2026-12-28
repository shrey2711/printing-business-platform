// Phase 15 — SEO invariant test suite (dependency-free, runs against dist/).
// Complements audit-seo.mjs with HARD assertions (exit 1 on any failure) that
// gate deploys. Run after `vite build && prerender` (see `npm test`).
//
// Covers: sitemap URL resolves (no 404), exactly one H1, self-canonical,
// no-noindex on indexed pages, unique + length-bounded title/description,
// valid JSON-LD, image alt coverage, BlogPosting dates/author/publisher,
// Product Offer currency + BreadcrumbList hierarchy, and no private route in
// any sitemap.

import { readFileSync, existsSync } from 'fs';
import { brand } from '../src/config/brand.js';
import { blogListingDistPath } from '../src/lib/blogPagination.js';
import { extractPrerender } from './lib/prerender-html.mjs';

const DIST = 'dist';
const ORIGIN = 'https://www.apextradeshow.com';
const SM_FILES = ['sitemap-pages', 'sitemap-categories', 'sitemap-products', 'sitemap-blog', 'sitemap-locations'];
// Routes that must never appear in a sitemap (private / transactional).
const PRIVATE = ['/cart', '/checkout', '/account', '/admin', '/login', '/register', '/order', '/reset-password', '/forgot-password'];

const decode = (s) => String(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const attr = (html, re) => (html.match(re) || [])[1] || '';
const count = (html, re) => (html.match(re) || []).length;

const failures = [];
const fail = (path, msg) => failures.push(`${path} — ${msg}`);

// ---- Collect indexed URLs from the sitemaps ----
const urls = [];
for (const f of SM_FILES) {
  const p = `${DIST}/${f}.xml`;
  if (!existsSync(p)) { failures.push(`${f}.xml missing`); continue; }
  const xml = readFileSync(p, 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]*)<\/loc>/g)) urls.push(m[1]);
  // Private routes must not be listed.
  for (const priv of PRIVATE) {
    if (new RegExp(`<loc>${ORIGIN}${priv}(/|<)`).test(xml)) failures.push(`${f}.xml lists private route ${priv}`);
  }
}

const titles = new Map();
const descs = new Map();

for (const loc of urls) {
  const path = loc.replace(ORIGIN, '').replace(/\/$/, '');
  // /blog?page=N is stored at dist/blog/page/N/index.html (the public URL is the
  // query form; the directory is only how the edge rewrite finds the file).
  const distPath = path.includes('?') ? blogListingDistPath(path) : path;
  const file = `${DIST}${distPath}/index.html`;
  const key = path || '/';
  if (!existsSync(file)) { fail(key, 'sitemap URL has no prerendered file (would 404)'); continue; }
  const html = readFileSync(file, 'utf8');

  // No interpolation holes in crawlable copy. A template reading a field the
  // product does not carry renders the word "undefined" (or NaN, or
  // [object Object]) straight into the page and into the structured data, which
  // reads to a customer as a broken site and to Google as a broken answer. It
  // shipped that way on every banner page for months, so it is a gate now.
  // Scoped to the prerendered body and the JSON-LD, never the bundled JS.
  const prerendered = extractPrerender(html);
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => m[1]).join('\n');
  for (const [label, text] of [['page copy', prerendered], ['JSON-LD', ldBlocks]]) {
    for (const hole of ['undefined', 'NaN', '[object Object]']) {
      if (text.includes(hole)) fail(key, `${label} contains "${hole}" — an unset field reached the rendered output`);
    }
    // Author placeholders (TODO_TURNAROUND, TODO_PRICE) are deliberate markers
    // for data we do not have yet. They are fine in a record and fine in a
    // comment; they must never be published. Failing here is what stops a
    // half-finished product page being deployed with the token still in it.
    for (const todo of text.match(/TODO_[A-Z_]+/g) || []) {
      fail(key, `${label} contains the placeholder "${todo}" — fill it in before this page ships`);
    }
  }

  // Exactly one H1.
  const h1s = count(html, /<h1[\s>]/g);
  if (h1s !== 1) fail(key, `expected exactly 1 <h1>, found ${h1s}`);

  // Self-referencing canonical.
  const canon = attr(html, /<link rel="canonical" href="([^"]*)"/);
  if (canon.replace(/\/$/, '') !== loc.replace(/\/$/, '')) fail(key, `canonical ${canon} != ${loc}`);

  // Indexed pages must not be noindex.
  if (/<meta name="robots"[^>]*noindex/.test(html)) fail(key, 'noindex on a sitemap (indexed) URL');

  // Title / description present, unique, length-bounded (regression guard).
  const title = decode(attr(html, /<title>([^<]*)<\/title>/));
  const desc = decode(attr(html, /<meta name="description" content="([^"]*)"/));
  if (!title) fail(key, 'empty <title>');
  else {
    if (title.length > 62) fail(key, `title ${title.length} chars (>62)`);
    if (titles.has(title)) fail(key, `duplicate title (also ${titles.get(title)})`); else titles.set(title, key);
  }
  if (!desc) fail(key, 'empty meta description');
  else {
    if (desc.length > 165) fail(key, `description ${desc.length} chars (>165)`);
    if (descs.has(desc)) fail(key, `duplicate description (also ${descs.get(desc)})`); else descs.set(desc, key);
  }

  // Every <img> must carry an alt attribute.
  for (const tag of html.match(/<img\b[^>]*>/g) || []) {
    if (!/\balt\s*=/.test(tag)) fail(key, `<img> without alt: ${tag.slice(0, 80)}`);
  }

  // JSON-LD must parse; collect nodes.
  const nodes = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const o = JSON.parse(m[1]); nodes.push(...(Array.isArray(o) ? o : [o])); }
    catch { fail(key, 'invalid JSON-LD block'); }
  }

  // Blog articles: BlogPosting with valid dates + author + publisher.
  if (/^\/blog\/.+/.test(key)) {
    const bp = nodes.find((n) => n && n['@type'] === 'BlogPosting');
    if (!bp) fail(key, 'blog article missing BlogPosting JSON-LD');
    else {
      for (const d of ['datePublished', 'dateModified']) {
        if (!bp[d]) fail(key, `BlogPosting missing ${d}`);
        else if (Number.isNaN(Date.parse(bp[d]))) fail(key, `BlogPosting ${d} not a valid date: ${bp[d]}`);
      }
      if (!bp.author) fail(key, 'BlogPosting missing author');
      if (!bp.publisher) fail(key, 'BlogPosting missing publisher');
      if (!bp.mainEntityOfPage) fail(key, 'BlogPosting missing mainEntityOfPage');
    }
  }

  // Product pages: Offer currency USD + ordered BreadcrumbList.
  if (/^\/products\/.+/.test(key)) {
    const prod = nodes.find((n) => n && n['@type'] === 'Product');
    if (prod && prod.offers && prod.offers.priceCurrency && prod.offers.priceCurrency !== 'USD') {
      fail(key, `Product priceCurrency ${prod.offers.priceCurrency} (expected USD)`);
    }
    const bc = nodes.find((n) => n && n['@type'] === 'BreadcrumbList');
    if (!bc) fail(key, 'product page missing BreadcrumbList');
    else {
      const pos = (bc.itemListElement || []).map((e) => e.position);
      const ok = pos.length > 0 && pos.every((p, i) => p === i + 1);
      if (!ok) fail(key, `BreadcrumbList positions not 1..n: [${pos.join(',')}]`);
    }
  }
}

// ---- Merchant feed (/feed.xml): well-formed + price parity with landing pages ----
const feedPath = `${DIST}/feed.xml`;
if (!existsSync(feedPath)) {
  failures.push('feed.xml missing');
} else {
  const feed = readFileSync(feedPath, 'utf8');
  const opens = (feed.match(/<item>/g) || []).length;
  const closes = (feed.match(/<\/item>/g) || []).length;
  if (opens !== closes) failures.push(`feed.xml unbalanced <item> tags (${opens}/${closes})`);
  for (const item of feed.match(/<item>[\s\S]*?<\/item>/g) || []) {
    const id = (item.match(/<g:id>([^<]*)<\/g:id>/) || [])[1] || '(no id)';
    const price = (item.match(/<g:price>([^<]*)<\/g:price>/) || [])[1] || '';
    const link = (item.match(/<link>([^<]*)<\/link>/) || [])[1] || '';
    // Required Merchant Center fields present on every item.
    for (const [tag, re] of [['title', /<title>[^<]+<\/title>/], ['description', /<description>[^<]+<\/description>/], ['g:image_link', /<g:image_link>https?:[^<]+<\/g:image_link>/], ['g:availability', /<g:availability>(in_stock|out_of_stock|preorder|backorder)<\/g:availability>/], ['g:condition', /<g:condition>new<\/g:condition>/], ['g:brand', /<g:brand>[^<]+<\/g:brand>/], ['g:identifier_exists', /<g:identifier_exists>(no|yes)<\/g:identifier_exists>/]]) {
      if (!re.test(item)) failures.push(`feed ${id} — missing/invalid ${tag}`);
    }
    if (!/^\d+\.\d{2} USD$/.test(price)) failures.push(`feed ${id} — bad price format "${price}"`);
    const path = link.replace(ORIGIN, '').replace(/\/$/, '');
    const file = `${DIST}${path}/index.html`;
    if (!existsSync(file)) { failures.push(`feed ${id} — link has no page: ${link}`); continue; }
    // Price parity: the feed's integer price must appear as "$X" on the landing page.
    const intPrice = price.split('.')[0];
    const html = readFileSync(file, 'utf8');
    if (!html.includes(`$${Number(intPrice).toLocaleString('en-US')}`) && !html.includes(`$${intPrice}`)) {
      failures.push(`feed ${id} — price ${price} not shown on landing page ${link}`);
    }
  }
}

// ---- robots.txt: private routes blocked, sitemap referenced, assets not blocked ----
const robotsPath = `${DIST}/robots.txt`;
if (!existsSync(robotsPath)) {
  failures.push('robots.txt missing from build');
} else {
  const robots = readFileSync(robotsPath, 'utf8');
  for (const r of ['/account', '/admin', '/cart', '/checkout', '/order', '/login', '/api/']) {
    if (!robots.includes(`Disallow: ${r}`)) failures.push(`robots.txt does not Disallow ${r}`);
  }
  if (!/Sitemap:\s*https:\/\/www\.apextradeshow\.com\/sitemap\.xml/.test(robots)) failures.push('robots.txt missing Sitemap reference');
  if (/Disallow:\s*\/\s*$/m.test(robots)) failures.push('robots.txt blocks the whole site (Disallow: /)');
}

// ---- Home LCP preload: present + asset exists (Phase 12) ----
{
  const home = `${DIST}/index.html`;
  if (existsSync(home)) {
    const html = readFileSync(home, 'utf8');
    const m = html.match(/<link rel="preload" as="image" href="([^"]+)"[^>]*>/);
    if (!m) failures.push('home is missing the LCP <link rel="preload" as="image">');
    else {
      const assetPath = `${DIST}${m[1].replace(ORIGIN, '')}`;
      if (!existsSync(assetPath)) failures.push(`home LCP preload points at a missing asset: ${m[1]}`);
      if (!/fetchpriority="high"/.test(m[0])) failures.push('home LCP preload lacks fetchpriority="high"');
      // A responsive preload must point at files that exist, every width.
      const set = (m[0].match(/imagesrcset="([^"]+)"/) || [])[1];
      for (const url of set ? set.split(',').map((c) => c.trim().split(/\s+/)[0]) : []) {
        if (!existsSync(`${DIST}${url.replace(ORIGIN, '')}`)) failures.push(`home LCP preload srcset points at a missing asset: ${url}`);
      }
    }
  }
}

// ---- Contact info: home Organization schema must match the central brand config ----
{
  const home = `${DIST}/index.html`;
  if (existsSync(home)) {
    const h = readFileSync(home, 'utf8');
    const email = (h.match(/"email":\s*"([^"]+)"/) || [])[1];
    const tel = (h.match(/"telephone":\s*"([^"]+)"/) || [])[1];
    const digits = (s) => (s || '').replace(/\D/g, '');
    if (email && email !== brand.email) failures.push(`home Organization email "${email}" != brand.email "${brand.email}"`);
    if (tel && digits(tel) !== digits(brand.phoneHref)) failures.push(`home Organization telephone "${tel}" != brand phone "${brand.phone}"`);
  }
}

// ---- Report ----
if (failures.length) {
  console.error(`\n✗ SEO INVARIANTS FAILED — ${failures.length} issue(s):`);
  for (const f of failures.slice(0, 60)) console.error(`  ✗ ${f}`);
  if (failures.length > 60) console.error(`  … and ${failures.length - 60} more`);
  process.exit(1);
}
console.log(`✓ SEO INVARIANTS OK — ${urls.length} indexed URLs checked (H1, canonical, index, unique+bounded title/desc, JSON-LD, img alt, blog dates, product currency/breadcrumb, no private in sitemap) + Merchant feed price parity.`);
