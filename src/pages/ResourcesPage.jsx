import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts } from '../services/blog';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { RESOURCES_META, RESOURCE_CATEGORIES } from '../data/resources';
import { TENT_RULES_PATH, TENT_RULES_META } from '../data/tentRules';

// Learning Center hub — organizes the guide articles into topic categories.
// Article titles/excerpts come from the live blog list so they never drift.
export default function ResourcesPage() {
  useDocumentMeta(RESOURCES_META.title, RESOURCES_META.description);
  const [bySlug, setBySlug] = useState(null);

  useEffect(() => {
    let alive = true;
    getBlogPosts()
      .then((posts) => alive && setBySlug(new Map((posts || []).map((p) => [p.slug, p]))))
      .catch(() => alive && setBySlug(new Map()));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <main className="page">
      <nav aria-label="Breadcrumb" className="crumbs"><Link to="/">Home</Link> / <span>Learning Center</span></nav>
      <div className="section-head">
        <h1>{RESOURCES_META.h1}</h1>
        <p>{RESOURCES_META.intro}</p>
      </div>

      <section className="resource-cat">
        <div className="resource-cat-head">
          <h2>Featured guide</h2>
          <p>Real vendor rules from 30+ markets, craft shows and art fairs.</p>
        </div>
        <div className="resource-grid">
          <Link className="resource-card" to={TENT_RULES_PATH}>
            <strong>{TENT_RULES_META.h1}</strong>
            <span>{TENT_RULES_META.description}</span>
            <span className="resource-arrow" aria-hidden="true">Read the guide →</span>
          </Link>
        </div>
      </section>

      {RESOURCE_CATEGORIES.map((cat) => (
        <section className="resource-cat" key={cat.key}>
          <div className="resource-cat-head">
            <h2>{cat.title}</h2>
            <p>{cat.blurb}</p>
          </div>
          <div className="resource-grid">
            {cat.slugs.map((slug) => {
              const post = bySlug && bySlug.get(slug);
              const title = post ? post.title : slug.replace(/-/g, ' ');
              const excerpt = post ? post.excerpt : '';
              return (
                <Link className="resource-card" to={`/blog/${slug}`} key={slug}>
                  <strong>{title}</strong>
                  {excerpt ? <span>{excerpt}</span> : null}
                  <span className="resource-arrow" aria-hidden="true">Read the guide →</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <section className="resource-cta">
        <p>Every order includes a free artwork proof, and nothing prints until you approve it in writing. <Link to="/free-artwork-proof">How the free artwork proof works</Link>.</p>
        <p>Ready to build your booth? <Link to="/products">Shop all trade show displays</Link> or <Link to="/quote">request a quote</Link>.</p>
      </section>
    </main>
  );
}
