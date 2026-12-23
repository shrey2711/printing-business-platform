import { useState } from 'react';

export default function LocalFaqAccordion({ city, categoryLabel, faqs }) {
  const [expandAll, setExpandAll] = useState(false);
  if (!faqs?.length) return null;
  return (
    <section className="faq-section loc-tool" id="local-faq">
      <div className="section-head">
        <h2>{city} {categoryLabel.toLowerCase()} FAQ</h2>
        <button type="button" className="btn btn-outline" onClick={() => setExpandAll((v) => !v)}>
          {expandAll ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <div className="faq-list">
        {faqs.map((f) => (
          <details className="faq-item" key={f.q} open={expandAll || undefined}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
