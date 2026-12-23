import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEFAULT_KIT, kitFor } from '../../data/batch1LocationPages';

const DISPLAY_FOOTPRINTS = [
  ['10x10', '10×10 Inline'],
  ['10x20', '10×20 Inline'],
  ['20x20', '20×20 Island'],
  ['tabletop', 'Tabletop / Ballroom']
];
const DISPLAY_PRIORITIES = [
  ['portable', 'Lightweight & Portable (No Drayage / Fly-In)'],
  ['impact', 'Max Visual Impact (SEG / Island)'],
  ['camera', 'Camera-Ready / Press Wall']
];
const CANOPY_FOOTPRINTS = [
  ['10x10', '10×10 Standard Pad'],
  ['10x15', '10×15 Mid-Size'],
  ['10x20', '10×20 Pavilion']
];
const CANOPY_ENV = [
  ['wind', 'Open Wind / Prairie Lot'],
  ['indoor', 'Indoor / Hybrid Hall'],
  ['festival', 'Roadside / Festival Visibility']
];

export default function BoothKitRecommender({ kind }) {
  const canopy = kind === 'canopies';
  const [footprint, setFootprint] = useState(canopy ? '10x10' : '10x10');
  const [priority, setPriority] = useState(canopy ? 'wind' : 'portable');
  const kit = useMemo(() => kitFor(kind, footprint, priority), [kind, footprint, priority]);
  const fallback = DEFAULT_KIT(kind);

  return (
    <section className="section-block loc-tool" id="kit-recommender">
      <p className="loc-tool-title"><strong>{canopy ? 'Canopy kit recommender' : 'Booth kit recommender'}</strong></p>
      <p>Pick a footprint and priority to highlight matching Apex products. Default recommendations stay listed for visitors who do not use the controls.</p>
      <div className="loc-tool-grid">
        <fieldset>
          <legend>Footprint</legend>
          {(canopy ? CANOPY_FOOTPRINTS : DISPLAY_FOOTPRINTS).map(([id, label]) => (
            <label key={id}>
              <input type="radio" name="footprint" checked={footprint === id} onChange={() => setFootprint(id)} /> {label}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>{canopy ? 'Environment' : 'Priority'}</legend>
          {(canopy ? CANOPY_ENV : DISPLAY_PRIORITIES).map(([id, label]) => (
            <label key={id}>
              <input type="radio" name="priority" checked={priority === id} onChange={() => setPriority(id)} /> {label}
            </label>
          ))}
        </fieldset>
      </div>
      <ul className="loc-kit-list">
        {kit.map((item) => (
          <li key={item.slug}>
            <Link to={`/products/${item.slug}`}>{item.name}</Link>
            <span> — {item.why}</span>
          </li>
        ))}
      </ul>
      <p className="info-links">
        <Link to="/free-artwork-proof">Request a free artwork proof</Link>
        {' · '}
        <Link to="/quote">Request a quote</Link>
      </p>
      <noscript>
        <ul>
          {fallback.map((item) => (
            <li key={item.slug}><a href={`/products/${item.slug}`}>{item.name}</a> — {item.why}</li>
          ))}
        </ul>
      </noscript>
    </section>
  );
}
