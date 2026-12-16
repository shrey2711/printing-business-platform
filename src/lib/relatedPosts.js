// Related articles for a blog post.
//
// Posts used to be sorted newest-first, and the first three that shared any
// tag were kept. Almost every guide is tagged "Buying Guide", so the three
// newest guides occupied the slot on every post and older size guides fell
// out of the link graph.
//
// Matching is by topic. A size guide pins every other live size guide: sign
// and print size guides are one family, so they link to each other, and the
// brochure, lanyard, yard sign and pop-up size guides stay in that set
// instead of being dropped for date. Other posts pin the size guides in
// their topic first, then the rest of the topic. Order is by slug, never by
// published date. Every post keeps at least three topic matches when the
// topic has that many.

const GENERIC_TAGS = new Set([
  'buying guide', 'guide', 'comparison', 'planning', 'ideas', 'pricing'
]);

export function isSizeGuideSlug(slug) {
  return typeof slug === 'string' && (slug.includes('size-guide') || slug.startsWith('what-size-'));
}

// Sign and print size guides are one family so a yard-sign guide and a
// brochure guide point at each other. Display size guides (pop-up, backdrop,
// retractable banner, feather flag) are the other family.
const SIGN_PRINT = new Set([
  'yard-sign-size-guide',
  'a-frame-sign-size-guide',
  'custom-banner-size-guide',
  'business-card-size-guide',
  'brochure-size-guide',
  'custom-lanyard-size-guide',
  'table-runner-size-guide'
]);

const DISPLAY_SIZE = new Set([
  'pop-up-display-size-guide',
  'trade-show-backdrop-size-guide',
  'what-size-retractable-banner',
  'feather-flag-size-guide'
]);

function topicKeys(post) {
  const keys = new Set(
    (post.tags || [])
      .map((t) => String(t).toLowerCase())
      .filter((t) => t && !GENERIC_TAGS.has(t))
  );
  const slug = post.slug || '';
  if (isSizeGuideSlug(slug)) keys.add('size-guide');
  if (SIGN_PRINT.has(slug)) keys.add('sign-print-size');
  if (DISPLAY_SIZE.has(slug)) keys.add('display-size');
  if (keys.has('banner stands') || keys.has('banners') || slug.includes('banner')) keys.add('banner-family');
  if (keys.has('rigid signs') || slug.includes('yard-sign') || slug.includes('a-frame')) keys.add('sign-family');
  if (
    keys.has('marketing essentials')
    || slug.includes('lanyard')
    || slug.includes('brochure')
    || slug.includes('business-card')
    || slug.includes('table-runner')
  ) keys.add('print-family');
  if (keys.has('table covers') || slug.includes('table-cover') || slug.includes('table-runner')) keys.add('table-family');
  if (
    keys.has('backdrops')
    || keys.has('displays')
    || keys.has('seg')
    || slug.includes('pop-up')
    || slug.includes('backdrop')
    || slug.includes('step-and-repeat')
  ) keys.add('display-family');
  if (keys.has('flags') || slug.includes('flag')) {
    keys.add('flag-family');
    // Flags are specified as the companion that stands beside a canopy, so a
    // flag guide matches the canopy topic when the flag set itself is smaller
    // than three posts.
    keys.add('canopy-family');
  }
  if (
    slug.includes('canopy')
    || keys.has('walls')
    || keys.has('artwork')
    || keys.has('printing')
    || keys.has('sizing')
  ) keys.add('canopy-family');
  if (
    keys.has('booth design')
    || keys.has('setup & care')
    || keys.has('trade show displays')
    || slug.includes('booth')
  ) keys.add('booth-family');
  return keys;
}

function sharesTopic(a, b) {
  const kb = topicKeys(b);
  for (const key of topicKeys(a)) if (kb.has(key)) return true;
  return false;
}

const bySlug = (a, b) => String(a.slug).localeCompare(String(b.slug));

function dedupe(items) {
  const out = [];
  for (const item of items) {
    if (item && !out.some((x) => x.slug === item.slug)) out.push(item);
  }
  return out;
}

// At least three topic-matched posts when the topic has them. Size guides
// are not capped at three: each one pins the rest of the size-guide set.
export function relatedPostsFor(post, posts) {
  if (!post || !post.slug) return [];
  const live = (posts || []).filter((o) => o && o.slug && o.slug !== post.slug && !o.canonical);

  if (isSizeGuideSlug(post.slug)) {
    const family = SIGN_PRINT.has(post.slug) ? SIGN_PRINT : (DISPLAY_SIZE.has(post.slug) ? DISPLAY_SIZE : null);
    const sizes = live.filter((o) => isSizeGuideSlug(o.slug)).sort((a, b) => {
      const ar = family && family.has(a.slug) ? 0 : 1;
      const br = family && family.has(b.slug) ? 0 : 1;
      return ar - br || bySlug(a, b);
    });
    const extras = live.filter((o) => !isSizeGuideSlug(o.slug) && sharesTopic(post, o)).sort(bySlug).slice(0, 3);
    return dedupe([...sizes, ...extras]);
  }

  const mates = live.filter((o) => sharesTopic(post, o));
  const ordered = [
    ...mates.filter((o) => isSizeGuideSlug(o.slug)).sort(bySlug),
    ...mates.filter((o) => !isSizeGuideSlug(o.slug)).sort(bySlug)
  ];
  const cap = Math.max(3, Math.min(ordered.length, 6));
  return ordered.slice(0, cap);
}
