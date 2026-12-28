// First-paint chrome for prerendered HTML. The hydrated app renders the same
// header, hero and footer classes, so the static file can occupy final layout
// space before the JS bundle runs.
import { brand } from '../../src/config/brand.js';
import { CATEGORY_PAGES } from '../../src/data/categoryPages.js';
import { LANDING_PAGES } from '../../src/data/landingPages.js';
import { CITY_PRODUCT_PAGES } from '../../src/data/cityProductPages.js';
import { PAGES } from '../../src/data/pages.js';
import { BOOTH_PACKAGES_META } from '../../src/data/boothPackages.js';
import { territories } from '../../src/data/states.js';
import { SEO_CITIES, LOCAL_CATEGORIES, cityWithAbbr } from '../../src/data/citySeo.js';
import { batch2PageFor, richHtml as batchRichHtml } from '../../src/data/batch2LocationPages.js';
import { batch3PageFor, batch3CityProductPage, BANNER_PAGE_CITIES } from '../../src/data/batch3LocationPages.js';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const INFO_SLUGS = new Set(PAGES.map((p) => p.slug));
const CATEGORY_BY_PATH = new Map(CATEGORY_PAGES.map((p) => [`/${p.slug}`, p]));
const LANDING_BY_PATH = new Map(LANDING_PAGES.map((p) => [`/${p.slug}`, p]));
const CITY_PRODUCT_BY_PATH = new Map(CITY_PRODUCT_PAGES.map((p) => [`/${p.slug}`, p]));
const STATE_BY_PATH = new Map(territories.map((s) => [`/locations/${s.slug}`, s]));
const CITY_CAT_SLUGS = new Set(LOCAL_CATEGORIES.map((c) => c.slug));

export function siteHeaderHtml() {
  const promo = brand.shippingPromo;
  const announce = promo
    ? `<div class="announce"><span>Free shipping credit: use code <strong>${esc(promo.code)}</strong> at checkout for $${promo.amount} off.</span> <a href="/shipping">Shipping details</a></div>`
    : '';
  return `${announce}<header class="site-header"><div class="header-bar"><a class="logo" href="/" aria-label="${esc(brand.name)}"><img class="brand-logo" src="/images/logo.webp" alt="${esc(brand.name)}" width="318" height="72" /></a><nav class="header-nav" aria-label="Site"><a href="/custom-canopies">Canopies</a><a href="/trade-show-displays">Displays</a><a href="/banner-stands">Banner Stands</a><a href="/trade-show-booth-packages">Booth Packages</a><a href="/resources">Guides</a></nav><div class="header-actions"><a class="header-link" href="/login">Sign in</a><a class="btn btn-red btn-sm header-cta" href="/quote">Get a quote</a><button type="button" class="header-icon nav-toggle" aria-label="Open menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></header>`;
}

export function siteFooterHtml({ cms, cmsList }) {
  const phone = cms('footer.phone') || brand.phone;
  const email = cms('footer.email') || brand.email;
  const phoneHref = cms('footer.phone') ? phone.replace(/[^0-9+]/g, '') : brand.phoneHref;
  const social = (cmsList('footer.social') || []).filter((sn) => sn && sn.label && sn.url);
  const socialHtml = social.length
    ? `<div class="ft-social">${social.map((sn) => `<a href="${esc(sn.url)}" rel="noopener noreferrer" target="_blank">${esc(sn.label)}</a>`).join('')}</div>`
    : '';
  const year = new Date().getFullYear();
  return `<footer class="site-footer"><div class="footer-grid"><div><span class="ft-logo"><img src="/images/logo.webp" alt="${esc(brand.name)}" width="203" height="46" /></span><p class="ft-blurb">${esc(cms('footer.blurb') || brand.description)}</p><form class="email-capture email-capture--footer" novalidate><h4 class="ec-title">Setup tips and new products</h4><p class="ec-blurb">Occasional email on booth setup, sizing and new products. No more than a couple a month.</p><div class="ec-row"><label class="visually-hidden" for="ec-footer">Email address</label><input id="ec-footer" type="email" class="ec-input" placeholder="you@company.com" autocomplete="email" required /><button class="btn btn-primary ec-submit" type="submit">Subscribe</button></div><p class="ec-consent">We use your address to send the emails described above and nothing else. Unsubscribe from any email. See our <a href="/privacy">privacy policy</a>.</p></form></div><div><h4>Shop</h4><div class="ft-links"><a href="/trade-show-displays">Trade Show Displays</a><a href="/custom-canopies">Canopy Tents</a><a href="/banner-stands">Banner Stands</a><a href="/banners">Banners</a><a href="/backdrops">Backdrops</a><a href="/table-covers">Table Covers</a><a href="/rigid-signs">Rigid Signs</a><a href="/marketing-essentials">Marketing Essentials</a><a href="/channel-letters">Channel Letters</a><a href="/seg-displays">SEG Displays</a><a href="/tension-fabric-displays">Tension Fabric Displays</a><a href="/pop-up-displays">Pop-Up Displays</a><a href="/flags">Flags</a><a href="/trade-show-booth-packages">Booth Packages</a><a href="/resources">Learning Center</a><a href="/blog">Blog</a><a href="/locations">Locations</a></div></div><div><h4>Account &amp; Support</h4><div class="ft-links"><a href="/login">Sign In</a><a href="/register">Create Account</a><a href="/account">My Orders</a><a href="/quote">Request a Quote</a><a href="/contact">Contact Us</a></div></div><div><h4>Company</h4><div class="ft-links"><a href="/about">About Apex Trade Show</a><a href="/artwork-guidelines">Artwork Guidelines</a><a href="/free-artwork-proof">Free Artwork Proof</a><a href="/shipping">Shipping</a><a href="/returns">Returns</a><a href="/warranty">Warranty</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></div><div><h4>Contact</h4><p class="ft-muted">Customer Service Hours:</p><p>${esc(cms('footer.hours') || brand.hours)}</p><p class="ft-muted">Email:</p><p><a href="mailto:${esc(email)}">${esc(email)}</a></p><p><a href="tel:${esc(phoneHref)}">${esc(phone)}</a></p>${socialHtml}</div></div><div class="footer-legal">© ${year} ${esc(brand.name)} • Custom printed canopy tents • ${esc(brand.shippingBlurb)}</div></footer>`;
}

function heroSection({ eyebrow, h1, leadHtml, extraHtml, actionsHtml }) {
  return `<section class="loc-hero">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<h1>${h1}</h1>${leadHtml ? `<p class="lead">${leadHtml}</p>` : ''}${extraHtml || ''}${actionsHtml || ''}</section>`;
}

function takeLeadingParagraphs(html, count) {
  let rest = html;
  const paras = [];
  for (let i = 0; i < count; i++) {
    const m = rest.match(/^\s*<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/);
    if (!m) break;
    paras.push(m[1]);
    rest = rest.slice(m[0].length);
  }
  return { paras, rest };
}

function actions(primaryHref, primaryLabel, secondaryHref, secondaryLabel, wrap = false) {
  const style = wrap ? 'display:flex;gap:0.6rem;flex-wrap:wrap' : 'display:flex;gap:0.6rem';
  return `<div class="hero-actions" style="${style}"><a class="btn btn-red" href="${primaryHref}">${primaryLabel}</a><a class="btn btn-outline" href="${secondaryHref}">${secondaryLabel}</a></div>`;
}

function firstH1(body) {
  return (body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '';
}

function replaceH1AndLead(body, heroHtml, { dropLead = true, dropShipsTo = false } = {}) {
  let html = body;
  if (dropShipsTo) html = html.replace(/(<\/h1>)\s*<p>Ships to[\s\S]*?<\/p>/, '$1');
  if (dropLead) html = html.replace(/<h1[\s\S]*?<\/h1>\s*<p(?:\s[^>]*)?>[\s\S]*?<\/p>/, heroHtml);
  else html = html.replace(/<h1[\s\S]*?<\/h1>/, heroHtml);
  return html;
}

function contactBody() {
  return `<main class="page"><section class="contact-card card"><span class="eyebrow">Get in touch</span><h1>Let's talk about your trade show display order</h1><p>We print branded trade show displays — canopy tents, banner stands, backdrops and table covers — for market vendors, teams, event organizers and brands across the US and Canada, with instant online pricing, a free artwork proof, and no sales rep standing between you and a price.</p><div class="contact-grid"><article class="contact-item"><h3>Email</h3><p><a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></p></article><article class="contact-item"><h3>Phone</h3><p><a href="tel:${esc(brand.phoneHref)}">${esc(brand.phone)}</a></p></article><article class="contact-item"><h3>Hours</h3><p>${esc(brand.hours)}</p></article><article class="contact-item"><h3>Shipping</h3><p>${esc(brand.shippingBlurb)}</p></article><article class="contact-item"><h3>Artwork help</h3><p>Free file checks &amp; design assistance</p></article><article class="contact-item"><h3>Wholesale</h3><p>Reseller &amp; trade pricing on request</p></article></div></section></main>`;
}

function cityCategoryHero(path, body) {
  const m = path.match(/^\/([^/]+)\/([^/]+)$/);
  if (!m || !CITY_CAT_SLUGS.has(m[1])) return null;
  const city = SEO_CITIES.find((c) => c.slug === m[2]) || BANNER_PAGE_CITIES.find((c) => c.slug === m[2]);
  if (!city) return null;
  const cat = LOCAL_CATEGORIES.find((c) => c.slug === m[1]);
  const h1 = firstH1(body);
  if (!h1) return null;
  const batch = batch3PageFor(m[1], m[2]) || batch2PageFor(m[1], m[2]);
  let rest = body.slice(body.indexOf('</h1>') + 5);
  const ships = rest.match(/^\s*<p>Ships to[\s\S]*?<\/p>/);
  if (ships) rest = rest.slice(ships[0].length);
  const introCount = batch?.intro?.length || 1;
  const taken = takeLeadingParagraphs(rest, introCount);
  const leadHtml = taken.paras[0] || '';
  const extraHtml = taken.paras.slice(1).map((p) => `<p>${p}</p>`).join('');
  const before = body.slice(0, body.search(/<h1[\s>]/));
  return `${before}${heroSection({
    eyebrow: `Ships to ${esc(cityWithAbbr(city))}`,
    h1,
    leadHtml,
    extraHtml,
    actionsHtml: actions(cat ? cat.hub : '/products', cat ? `Shop ${esc(cat.label.toLowerCase())}` : 'Shop all products', '/quote', 'Request a quote', true)
  })}${taken.rest}`;
}

export function paintInnerBody(path, body) {
  if (path === '/') return body;
  if (path === '/contact') return contactBody();

  let html = body.replace(/<nav aria-label="Breadcrumb">/g, '<nav class="crumbs" aria-label="Breadcrumb">');
  const h1 = firstH1(html);

  const category = CATEGORY_BY_PATH.get(path);
  if (category) {
    html = replaceH1AndLead(html, heroSection({
      eyebrow: esc(category.eyebrow || 'Trade show displays'),
      h1: h1 || esc(category.h1),
      leadHtml: esc(category.intro),
      actionsHtml: actions('/products', 'Shop all products', '/quote', 'Request a quote')
    }));
  } else if (LANDING_BY_PATH.has(path)) {
    const page = LANDING_BY_PATH.get(path);
    html = replaceH1AndLead(html, heroSection({
      eyebrow: 'Trade show displays',
      h1: h1 || esc(page.h1),
      leadHtml: esc(page.intro),
      actionsHtml: actions('/quote', 'Request a quote', '/trade-show-displays', 'All displays', true)
    }));
  } else if (CITY_PRODUCT_BY_PATH.has(path)) {
    const page = CITY_PRODUCT_BY_PATH.get(path);
    const city = SEO_CITIES.find((c) => c.slug === page.citySlug);
    const batch3 = batch3CityProductPage(page.slug);
    const intros = batch3?.intro?.length ? batch3.intro : [page.intro];
    const leadHtml = batch3 ? batchRichHtml(intros[0], esc) : esc(page.intro);
    const extraHtml = batch3 ? intros.slice(1).map((t) => `<p>${batchRichHtml(t, esc)}</p>`).join('') : '';
    const hero = heroSection({
      eyebrow: esc(city ? `${city.city}, ${city.abbr}` : 'Trade show displays'),
      h1: h1 || esc(batch3 ? batch3.h1 : page.h1),
      leadHtml,
      extraHtml,
      actionsHtml: `<div class="hero-actions" style="display:flex;gap:0.6rem;flex-wrap:wrap"><a class="btn btn-red" href="#configure">Configure &amp; buy</a><a class="btn btn-outline" href="/quote">Request a quote</a></div>`
    });
    if (batch3) {
      const before = html.slice(0, html.search(/<h1[\s>]/));
      let rest = html.slice(html.indexOf('</h1>') + 5);
      rest = takeLeadingParagraphs(rest, intros.length).rest;
      html = `${before}${hero}${rest}`;
    } else {
      html = replaceH1AndLead(html, hero);
    }
  } else if (STATE_BY_PATH.has(path)) {
    const state = STATE_BY_PATH.get(path);
    const cityList = state.cities.join(', ');
    const leadHtml = `Order custom printed pop-up canopy tents for ${esc(state.name)} with <strong> instant pricing</strong> — choose your size, printed walls and print coverage online, then we ship to ${esc(cityList)} and everywhere across ${esc(state.name)} (${esc(state.abbr)}).`;
    html = replaceH1AndLead(html, heroSection({
      eyebrow: `Serving ${esc(state.name)} · ${esc(state.region)}`,
      h1: h1 || `Custom Printed Canopy Tents in ${esc(state.name)}`,
      leadHtml,
      actionsHtml: actions('/custom-canopies', 'Build your canopy', '/quote', 'Request a quote')
    }), { dropLead: false });
  } else if (path === `/${BOOTH_PACKAGES_META.slug}`) {
    const leadHtml = 'Need a whole booth, not just one piece? These packages combine Apex products that work well together — canopy tents, banner stands, table covers and backdrops, all printed to match. Prefer to buy one product? Every item below is sold individually, with its own price and checkout.';
    html = replaceH1AndLead(html, heroSection({
      eyebrow: 'Complete booth solutions',
      h1: h1 || esc(BOOTH_PACKAGES_META.h1),
      leadHtml,
      actionsHtml: actions('/products', 'Shop all products', '/quote', 'Request a booth quote', true)
    }));
  } else {
    const cityHero = cityCategoryHero(path, html);
    if (cityHero) html = cityHero;
  }

  const slug = path.replace(/^\//, '');
  const mainClass = INFO_SLUGS.has(slug) ? 'page info-page' : 'page';
  if (!/<main[\s>]/.test(html)) html = `<main class="${mainClass}">${html}</main>`;
  return html;
}

export function wrapPaintShell({ path, body, nav, crawlFooter, cms, cmsList }) {
  const footer = siteFooterHtml({ cms, cmsList });
  if (path === '/') {
    // Homepage stays visually hidden until the eager React route paints; still
    // emit the real footer so the static HTML matches every other page.
    return `${body}${nav}${crawlFooter}${footer}`;
  }
  const painted = paintInnerBody(path, body);
  return `<div class="app-shell">${siteHeaderHtml()}${painted}${footer}<div class="seo-crawl-nav">${nav}${crawlFooter}</div></div>`;
}

export function shouldPaintPrerender(path) {
  return path !== '/';
}
