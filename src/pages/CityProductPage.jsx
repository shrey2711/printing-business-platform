import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { list as getProducts } from '../services/cms/productService';
import ProductConfigurator from './ProductConfigurator';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { brand } from '../config/brand';
import { CITY_PRODUCT_PAGES, getCityProductPage, nationalCategoryFor, productPageFor } from '../data/cityProductPages';
import { SEO_CITIES, LOCAL_CATEGORIES, cityBreadcrumb } from '../data/citySeo';
import { batch3CityProductPage } from '../data/batch3LocationPages';
import ShowDateDeadlineCalculator from '../components/location/ShowDateDeadlineCalculator';
import BoothKitRecommender from '../components/location/BoothKitRecommender';
import LocalVenueExplorer from '../components/location/LocalVenueExplorer';
import LocalFaqAccordion from '../components/location/LocalFaqAccordion';
import ContextualProofBar from '../components/location/ContextualProofBar';
import RichCopy from '../components/location/RichCopy';

// Transactional product + city page.
//
// Deliberately not the same thing as the generic city page at
// /trade-show-canopies/{city}. That one answers "what is exhibiting in this
// city like"; this one answers "I want to buy this product, in this city, now".
// It carries real configurable products, live prices and a route into checkout,
// and it links across to the generic page rather than competing with it.
export default function CityProductPage({ slug }) {
  const page = getCityProductPage(slug);
  const batch3 = page ? batch3CityProductPage(page.slug) : null;
  const view = batch3 ? { ...page, title: batch3.title, description: batch3.description, h1: batch3.h1, faqs: batch3.faqs } : page;
  const city = page ? SEO_CITIES.find((c) => c.slug === page.citySlug) : null;
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  // Which product's configurator is mounted. These pages cover a product group,
  // so the page picks one to configure and lets the visitor switch — rather than
  // stacking three or four full configurators down the page.
  const [active, setActive] = useState(page ? page.products[0] : null);

  useEffect(() => {
    let alive = true;
    getProducts()
      .then((p) => alive && setProducts(p))
      .catch(() => {})
      .finally(() => alive && setLoaded(true));
    return () => { alive = false; };
  }, []);

  const national = page ? nationalCategoryFor(page.group) : null;
  const siblings = city ? CITY_PRODUCT_PAGES.filter((p) => p.citySlug === city.slug && p.slug !== page.slug) : [];
  // Breadcrumb: the site's existing city taxonomy with this page appended
  // beneath its city hub, so the trail states the same hierarchy as the links.
  const crumbs = page
    ? (city
        ? [...cityBreadcrumb('Trade Show Displays', 'trade-show-displays', city), { name: view.h1, url: `/${page.slug}` }]
        : [{ name: 'Home', url: '/' }, { name: view.h1, url: `/${page.slug}` }])
    : [];
  const origin = typeof window !== 'undefined' ? window.location.origin : brand.origin;
  const items = page ? page.products.map((s) => products.find((p) => p.slug === s)).filter(Boolean) : [];

  const jsonLd = page
    ? [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem', position: i + 1, name: c.name, item: origin + c.url
          }))
        },
        ...(items.length
          ? [{
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: items.map((p, i) => ({
                '@type': 'ListItem', position: i + 1, url: `${origin}/products/${p.slug}`, name: p.name
              }))
            }]
          : []),
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: view.faqs.map((f) => ({
            '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a }
          }))
        }
      ]
    : null;

  // Self-referencing canonical, pinned to the slug rather than left to default
  // to the browser's pathname. These pages target a different intent from the
  // national product page and must never be consolidated into it; pinning also
  // means a trailing slash or a stray ?utm= cannot produce a canonical that
  // disagrees with the sitemap. The prerendered HTML says the same thing, so
  // hydration does not change the answer a crawler gets.
  useDocumentMeta(
    view ? view.title : 'Not found',
    view ? view.description : undefined,
    jsonLd,
    undefined,
    page ? `/${page.slug}` : undefined
  );

  if (!page) {
    return (
      <main className="page">
        <p className="muted">We couldn't find that page.</p>
        <Link className="btn btn-outline" to="/products">All products</Link>
      </main>
    );
  }

  // The matching generic city page, so the two layers link rather than compete.
  const lane = LOCAL_CATEGORIES.find((l) => (l.productCats || []).some(
    (c) => items.some((p) => p.category === c)
  ));

  return (
    <main className="page">
      <nav className="crumbs" aria-label="Breadcrumb">
        {crumbs.map((c, i) => (
          <span key={c.url}>
            {i > 0 ? ' / ' : ''}
            {i === crumbs.length - 1 ? <span>{c.name}</span> : <Link to={c.url}>{c.name}</Link>}
          </span>
        ))}
      </nav>

      <section className="loc-hero">
        <span className="eyebrow">{city ? `${city.city}, ${city.abbr}` : 'Trade show displays'}</span>
        <h1>{view.h1}</h1>
        {batch3
          ? batch3.intro.map((t, i) => <p className={i === 0 ? 'lead' : undefined} key={i}><RichCopy text={t} /></p>)
          : <p className="lead">{page.intro}</p>}
        <div className="hero-actions" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          <a className="btn btn-red" href="#configure">Configure &amp; buy</a>
          <Link className="btn btn-outline" to="/quote">Request a quote</Link>
        </div>
      </section>

      {/* The buying half of the page. This mounts the real Apex configurator —
          the same component /products/{slug} uses — so options, live pricing,
          quantity, artwork routing and checkout are the production ones rather
          than a second implementation that could drift from them. */}
      <section className="size-section" id="configure">
        <div className="section-head"><h2>{view.h1} — configure and buy</h2></div>

        {items.length > 1 && (
          <div className="city-product-picker" role="tablist" aria-label="Choose a product to configure">
            {items.map((p) => (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={active === p.slug}
                className={`chip ${active === p.slug ? 'chip-active' : ''}`}
                onClick={() => setActive(p.slug)}
              >
                {p.name}
                {p.startingPrice != null ? <span className="chip-price"> from ${p.startingPrice}</span> : null}
              </button>
            ))}
          </div>
        )}

        {!loaded ? (
          <p className="muted">Loading…</p>
        ) : items.length === 0 ? (
          <p className="muted">
            These products are being updated. <Link to="/quote">Request a quote</Link> and we will price your job.
          </p>
        ) : (
          <ProductConfigurator slug={active || page.products[0]} embedded />
        )}
      </section>

      {batch3 ? (
        <>
          <ContextualProofBar
            citySlug={batch3.citySlug}
            categorySlug={batch3.proof.categorySlug}
            city={batch3.proof.citySlug === 'los-angeles' ? 'Los Angeles' : 'Chicago'}
            categoryLabel={batch3.proof.categoryLabel}
            points={batch3.proof.points}
          />
          {batch3.sections.map((sec) => (
            <section className="section-block" key={sec.h2}>
              <h2>{sec.h2}</h2>
              {(sec.paras || []).map((t, i) => (<p key={i}><RichCopy text={t} /></p>))}
              {(sec.blocks || []).map((b) => (
                <div key={b.h3}>
                  <h3>{b.h3}</h3>
                  {(b.paras || []).map((t, i) => (<p key={i}><RichCopy text={t} /></p>))}
                </div>
              ))}
              {sec.bullets && <ul>{sec.bullets.map((b) => (<li key={b}><RichCopy text={b} /></li>))}</ul>}
            </section>
          ))}
          <ShowDateDeadlineCalculator
            city={city?.city}
            kind={batch3.kind}
            products={batch3.calculator.products}
            disclaimer={batch3.calculator.disclaimer}
            timeZoneNote={batch3.calculator.timeZoneNote}
            bulkOption={batch3.calculator.bulkOption}
          />
          <BoothKitRecommender kind={batch3.kind} citySlug={batch3.citySlug} page={batch3} />
          <LocalVenueExplorer citySlug={batch3.citySlug} pagePath={`/${page.slug}`} />
          <LocalFaqAccordion city={city?.city} categoryLabel={batch3.proof.categoryLabel} faqs={batch3.faqs} />
          {batch3.related?.length > 0 && (
            <section className="section-block">
              <h2>Related Pages</h2>
              <p className="info-links">
                {batch3.related.map((l, i) => (
                  <span key={l.to}>{i > 0 ? ' · ' : ''}<Link to={l.to}>{l.label}</Link></span>
                ))}
              </p>
            </section>
          )}
        </>
      ) : (
        <>
      {/* Product description: what this product is for, before the city
          content explains what the city does to it. */}
      <section className="section-block">
        <h2>About {page.h1.replace(/ in .*$/, '')}</h2>
        <p>{page.productIntro}</p>
        {/* The one link up to the national catalog. Placed here, at the end of
            the product description, because that is where "is this the right
            model?" actually occurs to a reader — not in a block of links at the
            bottom that nobody reads. */}
        {national && (
          <p>
            Comparing models? The <Link to={national.to}>{national.label}</Link> category page
            puts every option we print side by side.
          </p>
        )}
      </section>

      {page.local.map((s) => (
        <section className="section-block" key={s.h2}>
          <h2>{s.h2}</h2>
          <p>{s.p}</p>
        </section>
      ))}

      <section className="section-block">
        <h2>Frequently asked questions</h2>
        <div className="faq-list">
          {page.faqs.map((f, i) => (
            <details className="faq-item" key={i} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
        </>
      )}

      {/* Sends the local-research visitor to the page written for them, and
          keeps the two layers pointing at each other rather than apart. */}
      {city && (
        <section className="section-block-bare">
          <h2 className="section-title">Exhibiting in {city.city}?</h2>
          <div className="loc-grid">
            {/* The city hub, always first. This page sits UNDER it in the
                hierarchy — the hub covers exhibiting in the city, this page
                sells one product into it — and the hub links back down here.
                Gated on `city` rather than on `lane`: a product with no local
                category (banners) used to lose the whole section, which left
                the page with no route back up at all. */}
            <Link className="loc-chip" to={`/trade-show-displays/${city.slug}`}>
              <span>Trade Show Displays in {city.city}</span>
            </Link>
            {/* Not when a product × city page replaced that category × city
                page (e.g. /trade-show-canopies/{city} now 301s to this very
                page): the link would be a redirect hop back to ourselves.
                productPageFor rather than isCategoryCityLive keeps the heavy
                removedLocations chunk off this route. */}
            {lane && lane.slug !== 'trade-show-displays' && !productPageFor(lane.slug, city.slug) && (
              <Link className="loc-chip" to={`/${lane.slug}/${city.slug}`}>
                <span>{lane.label} in {city.city}</span>
              </Link>
            )}
            <Link className="loc-chip" to="/products"><span>All Apex products</span></Link>
            <Link className="loc-chip" to="/trade-show-booth-packages"><span>Complete booth packages</span></Link>
          </div>
        </section>
      )}

      {/* Sibling product pages for the same city. Without these each page had
          only two inbound links, too few for Google to discover and index it. */}
      {city && siblings.length > 0 && (
        <section className="section-block-bare">
          <h2 className="section-title">More for your {city.city} booth</h2>
          <div className="loc-grid">
            {siblings.map((s) => (
              <Link key={s.slug} className="loc-chip" to={`/${s.slug}`}><span>{s.h1}</span></Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
