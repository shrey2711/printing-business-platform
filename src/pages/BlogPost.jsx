import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { bySlug as getBlogPost, list as listPosts } from '../services/cms/blogService';
import useDocumentMeta from '../hooks/useDocumentMeta';
import { readSeed } from '../lib/seed';
import { relatedPostsFor } from '../lib/relatedPosts';
import '../styles/blog.css';

export default function BlogPost() {
  const { slug } = useParams();
  // The prerendered page embeds this post, so the article is on screen on first
  // paint even if /api is slow. undefined = loading, null = not found.
  const [seed] = useState(() => readSeed('post', slug));
  const [post, setPost] = useState(seed || undefined);
  const [related, setRelated] = useState(() => (Array.isArray(seed?.related) ? seed.related : []));

  useEffect(() => {
    let alive = true;
    const seeded = !!seed && seed.slug === slug;
    if (!seeded) {
      setPost(undefined);
      setRelated([]);
    } else if (Array.isArray(seed.related)) {
      setRelated(seed.related);
    }
    getBlogPost(slug)
      .then((p) => alive && (p || !seeded) && setPost(p))
      .catch(() => alive && !seeded && setPost(null));
    return () => {
      alive = false;
    };
  }, [slug]);

  // Topic-matched related posts. The prerendered HTML and the seed carry the
  // same list; this recomputes it after client navigation, when the seed
  // belongs to a different article.
  useEffect(() => {
    if (!post || !post.slug) return undefined;
    let alive = true;
    listPosts()
      .then((posts) => {
        if (!alive || !posts?.length) return;
        const next = relatedPostsFor(post, posts).map((item) => ({ slug: item.slug, title: item.title }));
        if (next.length) setRelated(next);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [post]);

  useDocumentMeta(
    post ? post.seo?.title || post.title : 'Blog',
    post ? post.seo?.description || post.excerpt : undefined,
    post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          image: post.coverUrl || undefined,
          articleBody: undefined
        }
      : undefined,
    undefined,
    post?.canonical
  );

  if (post === undefined) return <main className="page"><p className="muted">Loading…</p></main>;
  if (post === null) {
    return (
      <main className="page">
        <p className="muted">That post doesn't exist.</p>
        <Link className="btn btn-outline" to="/blog">← Back to the blog</Link>
      </main>
    );
  }

  return (
    <main className="page">
      <article className="blog-article">
        <Link className="back-link" to="/blog">← All posts</Link>
        {post.tags?.[0] && <span className="blog-article-tag">{post.tags[0]}</span>}
        <h1>{post.title}</h1>
        {post.publishedAt && (
          <p className="blog-article-meta">
            {new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        )}
        {post.coverUrl && <img className="blog-article-cover" src={post.coverUrl} alt="" />}
        {/* html is sanitized server-side in backend/lib/markdown.js */}
        <div className="blog-article-body" dangerouslySetInnerHTML={{ __html: post.html }} />

        {related.length > 0 && (
          <section className="blog-related">
            <h2>Related articles</h2>
            <ul>
              {related.map((item) => (
                <li key={item.slug}><Link to={`/blog/${item.slug}`}>{item.title}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <div className="blog-article-cta card">
          <h3>Ready to build your canopy?</h3>
          <p>Configure size, frame and print coverage and see the price instantly.</p>
          <Link className="btn btn-red" to="/custom-canopies">Build your canopy</Link>
        </div>
      </article>
    </main>
  );
}
