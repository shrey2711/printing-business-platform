import { Link } from 'react-router-dom';
import { proofPointsFor } from '../../data/batch1LocationPages';

export default function ContextualProofBar({ citySlug, categorySlug, city, categoryLabel, points }) {
  const q = `city=${encodeURIComponent(citySlug)}&category=${encodeURIComponent(categorySlug)}`;
  const items = points || proofPointsFor(categorySlug);
  return (
    <aside className="loc-proof-bar" aria-label={`Artwork proof and quote for ${city} ${categoryLabel}`}>
      <p>
        Planning {categoryLabel.toLowerCase()} for {city}? Start with a free artwork proof, then request a quote if you need a delivery estimate.
      </p>
      <ul>
        {items.map((p) => <li key={p}>{p}</li>)}
      </ul>
      <div className="hero-actions">
        <Link className="btn btn-red" to={`/free-artwork-proof?${q}`}>Free artwork proof for {city}</Link>
        <Link className="btn btn-outline" to={`/quote?${q}`}>Request a quote for {city}</Link>
      </div>
    </aside>
  );
}
