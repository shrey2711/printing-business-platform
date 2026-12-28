import { Link } from 'react-router-dom';
import { territories, regions } from '../data/states';
import { SEO_CITIES } from '../data/citySeo';
import { BANNER_PAGE_CITIES } from '../data/batch3LocationPages';
import { isCategoryCityLive } from '../data/removedLocations';
import { INDEXED_STATES } from '../data/stateContent';
import useDocumentMeta from '../hooks/useDocumentMeta';

export default function LocationsPage() {
  useDocumentMeta(
    'Custom Canopy Tents Across the US & Canada',
    'Custom printed canopy tents shipped to every US state and Canadian province, with instant online pricing in USD or CAD.'
  );

  return (
    <main className="page">
      <section className="section-head">
        <span className="eyebrow">United States &amp; Canada</span>
        <h1>Custom Canopy Tents Across North America</h1>
        <p>
          We ship printed canopy tents, walls and accessories to every US state and Canadian
          province, priced in USD or CAD. Pick your area for local details, or start pricing now.
        </p>
      </section>

      <section className="section-block-bare">
        <h2 className="section-title">Popular cities</h2>
        <p className="muted" style={{ marginTop: '-0.4rem', marginBottom: '0.9rem' }}>
          Trade show displays printed and shipped to major convention cities — with local venue, industry and shipping details.
        </p>
        <div className="loc-grid">
          {SEO_CITIES.filter((c) => isCategoryCityLive('trade-show-displays', c.slug)).map((c) => (
            <Link className="loc-chip" to={`/trade-show-displays/${c.slug}`} key={c.slug}>
              <span className="loc-abbr">{c.abbr}</span>
              <span>{c.city}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block-bare">
        <h2 className="section-title">Canopy cities</h2>
        <p className="muted" style={{ marginTop: '-0.4rem', marginBottom: '0.9rem' }}>
          Custom canopy tents printed and shipped to cities with a live canopy page.
        </p>
        <div className="loc-grid">
          {SEO_CITIES.filter((c) => isCategoryCityLive('trade-show-canopies', c.slug)).map((c) => (
            <Link className="loc-chip" to={`/trade-show-canopies/${c.slug}`} key={`canopy-${c.slug}`}>
              <span className="loc-abbr">{c.abbr}</span>
              <span>{c.city} canopies</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block-bare">
        <h2 className="section-title">Banner cities</h2>
        <p className="muted" style={{ marginTop: '-0.4rem', marginBottom: '0.9rem' }}>
          Custom banners printed and shipped to cities with a live banner page.
        </p>
        <div className="loc-grid">
          {BANNER_PAGE_CITIES.filter((c) => isCategoryCityLive('banners', c.slug)).map((c) => (
            <Link className="loc-chip" to={`/banners/${c.slug}`} key={`banner-${c.slug}`}>
              <span className="loc-abbr">{c.abbr}</span>
              <span>{c.city} banners</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block-bare">
        <h2 className="section-title">City buying pages</h2>
        <p className="muted" style={{ marginTop: '-0.4rem', marginBottom: '0.9rem' }}>
          Product pages for banner stands in Los Angeles and step and repeat backdrops in Chicago.
        </p>
        <div className="loc-grid">
          <Link className="loc-chip" to="/retractable-banner-stands-los-angeles">
            <span className="loc-abbr">CA</span>
            <span>Los Angeles banner stands</span>
          </Link>
          <Link className="loc-chip" to="/step-and-repeat-backdrop-chicago">
            <span className="loc-abbr">IL</span>
            <span>Chicago step and repeat</span>
          </Link>
        </div>
      </section>

      {regions.map((region) => {
        const inRegion = territories.filter((s) => s.region === region && INDEXED_STATES.has(s.slug));
        if (!inRegion.length) return null;
        return (
          <section className="section-block-bare" key={region}>
            <h2 className="section-title">{region}</h2>
            <div className="loc-grid">
              {inRegion.map((s) => (
                <Link className="loc-chip" to={`/locations/${s.slug}`} key={s.slug}>
                  <span className="loc-abbr">{s.abbr}</span>
                  <span>{s.name}</span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="cta-banner">
        <h2>Order for your city</h2>
        <p>Apex prints to order and ships across the US &amp; Canada — no local storefront to visit. Get an instant price or a fast quote and we'll ship to your venue, hotel or business address, with a free artwork proof on every order.</p>
        <div className="hero-actions" style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn btn-light" to="/products">Shop all displays</Link>
          <Link className="btn btn-outline" to="/quote">Request a quote</Link>
        </div>
      </section>
    </main>
  );
}
