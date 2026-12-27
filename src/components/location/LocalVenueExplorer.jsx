import { useEffect, useState } from 'react';
import { BATCH1_VENUES } from '../../data/batch1LocationPages';
import { BATCH2_VENUES } from '../../data/batch2LocationPages';
import { venuesForPath } from '../../data/batch3LocationPages';

export default function LocalVenueExplorer({ citySlug, pagePath }) {
  const data = venuesForPath(pagePath, citySlug, BATCH1_VENUES, BATCH2_VENUES);
  const [active, setActive] = useState(data?.venues?.[0]?.id || '');
  const [checked, setChecked] = useState({});
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  if (!data) return null;

  const toggle = (venueId, item) => {
    const key = `${venueId}:${item}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className={`section-block loc-tool${ready ? ' loc-venue-ready' : ''}`} id="venue-explorer">
      <p className="loc-tool-title"><strong>Local venue explorer</strong></p>
      <p>
        Fire-code checklist badge: <strong>{data.fireCode}</strong>. {data.fireNote}
      </p>
      <div className="loc-tabs" role="tablist" aria-label="Convention venues">
        {data.venues.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            id={`tab-${v.id}`}
            aria-selected={active === v.id}
            aria-controls={`panel-${v.id}`}
            className={active === v.id ? 'loc-tab is-active' : 'loc-tab'}
            onClick={() => {
              setActive(v.id);
              document.getElementById(`panel-${v.id}`)?.scrollIntoView({ block: 'nearest' });
            }}
          >
            {v.name}
          </button>
        ))}
      </div>
      {data.venues.map((v) => (
        <div
          key={v.id}
          role="tabpanel"
          id={`panel-${v.id}`}
          aria-labelledby={`tab-${v.id}`}
          className={active === v.id ? 'loc-venue-panel is-active' : 'loc-venue-panel'}
        >
          <p className="loc-venue-name"><strong>{v.name}</strong></p>
          <p>{v.profile}</p>
          <p>Advance-warehouse and move-in prep</p>
          <ul className="loc-checklist">
            {v.checklist.map((item) => (
              <li key={item}>
                <label>
                  <input
                    type="checkbox"
                    checked={!!checked[`${v.id}:${item}`]}
                    onChange={() => toggle(v.id, item)}
                  />
                  {' '}{item}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
