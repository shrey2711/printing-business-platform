// In-repo blog articles (evergreen buying guides).
//
// The blog is otherwise Supabase-authored (dashboard). These articles live in
// git so they are version-controlled and prerender deterministically even when
// Supabase is not configured at build. Both the public blog API (backend/app.js)
// and the prerenderer (scripts/prerender.mjs) merge these with any published
// Supabase posts; on a slug clash the static article wins.
//
// Shape matches publicPost() in backend/app.js:
//   { slug, title, excerpt, html, coverUrl, tags, seo:{title,description},
//     publishedAt, updatedAt }
// `html` is trusted, hand-authored HTML (no user input) rendered as-is.
// Only cite specs/prices that exist in backend/data/products.js — never invent.

import { listProducts } from './products.js';

// Live starting prices derived from the product catalog, so price references in
// articles never drift out of sync with the store. `startFrom(slug)` returns
// "from $X" for priced products or "Request a quote" for quote-only ones.
const _PRODUCTS = Object.fromEntries(listProducts().map((p) => [p.slug, p]));
const startFrom = (slug) => {
  const p = _PRODUCTS[slug];
  return p && p.startingPrice != null ? `from $${Number(p.startingPrice).toLocaleString('en-US')}` : 'Request a quote';
};

export const STATIC_ARTICLES = [
  {
    slug: 'standard-vs-deluxe-retractable-banner',
    faqs: [
      { q: 'What actually differs between standard and deluxe?', a: 'The base and the pole, not the print. The standard has a compact aluminum base with two stabilising feet; the deluxe has a heavier base with chrome-style end caps and an adjustable support pole.' },
      { q: 'Is the print quality different?', a: 'No. Both use the same full-color printing on a replaceable graphic, so the visible difference at a show is stability and the finish of the hardware rather than the image.' },
      { q: 'Which should I buy if the stand travels weekly?', a: 'The deluxe. A heavier base survives being knocked in a busy hall and holds up better to repeated packing, which is where a lighter base eventually loosens.' },
      { q: 'Is the standard model good enough for a trade show?', a: 'Yes, for most booths — particularly on carpet and in lower-traffic aisles. If the stand lives in one booth a few times a year, the standard base is enough.' },
      { q: 'Can I replace the graphic on either model?', a: 'Yes. Both take a replaceable printed banner, so the base is the durable purchase and each campaign is a reprint.' }
    ],
    title: 'Standard Retractable Banner vs Deluxe Retractable Banner: Which Should You Choose?',
    excerpt:
      'Same 33″ × 81″ graphic, different hardware. How to choose between the Apex Standard and Deluxe retractable banner stands for your booth.',
    tags: ['Buying Guide', 'Banner Stands'],
    seo: {
      title: 'Standard vs Deluxe Retractable Banner',
      description:
        'Compare the Apex Standard and Deluxe retractable banner stands — hardware, finish, portability and fit. Both 33×81 in with replaceable graphics.'
    },
    coverUrl: '/images/showcase/banner-summit-outdoors.webp',
    publishedAt: '2026-08-10T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p>Both of Apex's roll-up banner stands print the same size graphic — <strong>33″ wide × 81″ tall</strong> — and both roll that graphic into an aluminum base that pops up in seconds with no tools. So the choice between the <a href="/products/standard-retractable-banner">Standard Retractable Banner Stand</a> and the <a href="/products/deluxe-retractable-banner">Deluxe Retractable Banner Stand</a> is not about size or print. It's about the <em>hardware</em> underneath the graphic: how it looks up close, how well it travels, and how many shows it will live through.</p>

<p>Both of these stands are 33″ × 81″, so the comparison here is the base, not the footprint. A counter needs the smaller tabletop size, and a wider aisle graphic is the 47″ floor stand — <a href="/blog/what-size-retractable-banner">what size retractable banner to buy</a> compares those.</p>

<p>Here is how the two actually differ, and who each one is for.</p>

<h2>At a glance</h2>
<table>
  <thead>
    <tr><th>&nbsp;</th><th>Standard Retractable</th><th>Deluxe Retractable</th></tr>
  </thead>
  <tbody>
    <tr><td>Graphic size</td><td>33″ × 81″</td><td>33″ × 81″</td></tr>
    <tr><td>Base</td><td>Compact aluminum with two stabilising feet</td><td>Heavier aluminum with chrome-style end caps</td></tr>
    <tr><td>Support pole</td><td>Fixed</td><td>Adjustable support pole</td></tr>
    <tr><td>Carry bag</td><td>Carry bag included</td><td>Padded bag included</td></tr>
    <tr><td>Setup</td><td>Tool-free — pops up in seconds</td><td>Tool-free — pops up in seconds</td></tr>
    <tr><td>Graphic</td><td>Replaceable printed banner</td><td>Replaceable printed banner</td></tr>
    <tr><td>Ships in</td><td>2–4 business days</td><td>2–4 business days</td></tr>
    <tr><td>Best for</td><td>Occasional use, tight budgets, spares</td><td>Frequent travel, a premium look</td></tr>
  </tbody>
</table>

<h2>Construction and hardware</h2>
<p>The Standard stand uses a compact aluminum base with two stabilising feet that fold out to keep it upright. It is light, simple and does exactly what a retractable stand needs to do.</p>
<p>The Deluxe steps up the hardware: heavier aluminum, chrome-style end caps that finish the base cleanly, and an adjustable support pole instead of a fixed one. The extra material and the end caps are what you are paying for — a base built to be handled, packed and re-packed many times.</p>

<figure class="blog-fig">
  <img src="/images/displays/deluxe-retractable-banner.webp" alt="Apex Deluxe retractable banner stand with a full-color printed graphic, chrome-style end caps and an adjustable pole" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>The Deluxe stand — heavier base and chrome-style end caps for a finished look up close.</figcaption>
</figure>

<h2>Appearance and professional presentation</h2>
<p>From across an aisle, both stands read the same, because the graphic is identical. The difference shows up close, at the base, where visitors standing at your booth actually see it. The Standard base is functional and unobtrusive. The Deluxe base, with its chrome-style end caps, looks deliberately finished — the kind of detail that matters at a corporate booth, a showroom or a reception area where people are standing right next to it.</p>

<h2>Portability and how often you'll use it</h2>
<p>This is the deciding factor for most buyers. Both stands are portable and both include a bag, but the Deluxe ships in a <strong>padded</strong> bag and uses heavier hardware designed for repeated setup and teardown. If the stand lives in a closet and comes out twice a year, the Standard is plenty. If it travels the show circuit, gets set up weekly and rides in the back of a car or a shipping case, the Deluxe's sturdier base and padded bag are built for that life.</p>

<h2>Trade show suitability</h2>
<p>Both stands suit trade shows, conferences, lobbies and retail. A practical pattern many exhibitors use: a <strong>Deluxe</strong> as the main stand beside the booth entrance where people get close to it, and one or more <strong>Standard</strong> stands for secondary messages further back or at satellite locations. Because the graphic is the same 33″ × 81″ on both, your artwork and layout carry across them without redesign.</p>

<h2>Value: the graphic is replaceable on both</h2>
<p>On either stand the printed banner is replaceable, so the hardware is a one-time buy and you only reprint the graphic when your message changes. That reframes the decision: the Standard is the lower up-front cost; the Deluxe costs more but is built to survive more setups, which is where it earns its keep for a stand you use often. Neither is "better" in a vacuum — it depends on how hard the stand will work.</p>

<h2>Which should you choose?</h2>
<p><strong>Choose the Standard Retractable Banner if</strong> you need an affordable, portable stand for occasional events, you're buying several for a budget, or you want inexpensive spares that match your main display.</p>
<p><strong>Choose the Deluxe Retractable Banner if</strong> you exhibit often, travel with your stand, or want the more finished, premium look at a booth where visitors stand close to the base.</p>

<h3>Frequently asked questions</h3>
<p><strong>Are the two stands the same size?</strong> Yes — both print a 33″ × 81″ graphic. The difference is the base hardware, not the display size.</p>
<p><strong>Can I replace the graphic later?</strong> Yes, on both. The banner is replaceable, so you keep the hardware and only reprint when your message changes.</p>
<p><strong>Which one is more durable?</strong> The Deluxe — heavier aluminum, chrome-style end caps and a padded bag make it the better choice for frequent travel and repeated setup.</p>
<p><strong>How do I get pricing?</strong> The Standard and Deluxe stands are quoted from the artwork and the quantity you need. That quote includes the price and a free proof, and nothing is produced until you approve it.</p>

<p>Ready to pick one? Compare them directly — the <a href="/products/standard-retractable-banner">Standard Retractable Banner Stand</a> and the <a href="/products/deluxe-retractable-banner">Deluxe Retractable Banner Stand</a> — or see the full <a href="/banner-stands">banner stands range</a> and the rest of our <a href="/trade-show-displays">trade show displays</a>.</p>
`
  },
  {
    slug: 'x-stand-vs-retractable-banner',
    faqs: [
      { q: 'Which is cheaper, an X-stand or a retractable?', a: 'The X-stand, usually by a clear margin. It is a collapsible frame with a grommet-mounted banner rather than a weighted base with a roll mechanism.' },
      { q: 'Why choose a retractable if it costs more?', a: 'Graphic protection. The banner rolls into the base between shows, so it does not get creased, scuffed or torn in transit — which is what tends to end an X-stand banner\'s life.' },
      { q: 'Which is faster to set up?', a: 'Both go up in seconds without tools. The retractable pulls the graphic up out of the base; the X-stand opens and hooks the banner onto four corners.' },
      { q: 'What sizes do they come in?', a: 'X-stands come in 24" x 63" or 32" x 71". Retractables come in 33" x 81", with a 47" x 81" option on the standard model.' }
    ],
    title: 'X-Stand vs Retractable Banner: Which Banner Stand Is Right for You?',
    excerpt:
      'The X-stand is lighter and more economical; a retractable protects the graphic and looks more finished. How to choose for your booth.',
    tags: ['Buying Guide', 'Banner Stands'],
    seo: {
      title: 'X-Stand vs Retractable Banner',
      description:
        'Compare the Apex X-Stand banner (24×63 in) and retractable banner stands (33×81 in) — mechanism, durability, portability and cost — pick the right one.'
    },
    coverUrl: '/images/showcase/xstand-volt.webp',
    publishedAt: '2026-08-11T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p>Both the <a href="/products/x-stand-banner">X-Stand banner</a> and a <a href="/products/standard-retractable-banner">retractable banner stand</a> put a tall printed graphic beside your booth and set up in seconds without tools. The difference is how the banner is held up — and that one difference drives cost, durability and how the display looks.</p>

<h2>At a glance</h2>
<table>
  <thead><tr><th>&nbsp;</th><th>X-Stand Banner</th><th>Retractable Banner</th></tr></thead>
  <tbody>
    <tr><td>Graphic size</td><td>24″ × 63″</td><td>33″ × 81″</td></tr>
    <tr><td>Mechanism</td><td>Collapsible X-frame, grommets at four corners</td><td>Graphic rolls into an aluminum base</td></tr>
    <tr><td>Graphic when packed</td><td>Rolled loose or folded</td><td>Protected inside the base</td></tr>
    <tr><td>Weight / setup</td><td>Very light, folds flat</td><td>Light, tool-free pop-up</td></tr>
    <tr><td>Cost</td><td>One of the most economical displays</td><td>Higher — you're paying for the base</td></tr>
    <tr><td>Ships in</td><td>2–4 business days</td><td>2–4 business days</td></tr>
    <tr><td>Best for</td><td>Budget, high volume, quick swaps</td><td>Repeat use, a cleaner look, graphic protection</td></tr>
  </tbody>
</table>

<h2>How they hold the graphic</h2>
<p>The X-Stand is <strong>not</strong> a retractable. The banner has grommets at its four corners that hook onto a collapsible, lightweight X-shaped frame. It folds flat, weighs almost nothing and is fast to swap. A retractable stand works differently: the printed banner rolls into a weighted aluminum base and pulls up against a support pole, so the graphic is tensioned flat and tucked away when packed.</p>

<figure class="blog-fig">
  <img src="/images/displays/standard-retractable-banner.webp" alt="Apex standard retractable banner stand with the graphic rolled into an aluminum base" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>A retractable stand rolls the graphic into its base — more protection, a more finished look.</figcaption>
</figure>

<h2>Durability and graphic protection</h2>
<p>Because a retractable rolls the banner into its base, the graphic is protected in transit and stays flat and taut when deployed. An X-Stand's banner travels exposed, so it is more prone to creasing and edge wear over many shows. For a display you'll set up again and again, that protection matters.</p>

<h2>Cost and portability</h2>
<p>The X-Stand is one of the most economical portable displays we offer, and its fold-flat frame is the lightest to carry — ideal when you need several units or a cheap, grab-and-go sign. The retractable costs more because of the base, but that base is what buys you the cleaner look and the protection.</p>

<h2>Which should you choose?</h2>
<p><strong>Choose the X-Stand if</strong> budget is the priority, you need several signs, or you swap messaging often and want the lightest, cheapest option.</p>
<p><strong>Choose a retractable if</strong> you exhibit regularly, want the graphic protected between shows, and prefer the more finished look of a rolled-up stand. If you go retractable, our <a href="/blog/standard-vs-deluxe-retractable-banner">Standard vs Deluxe guide</a> helps you pick the hardware grade.</p>

<h3>Frequently asked questions</h3>
<p><strong>Is the X-Stand a retractable banner?</strong> No — it uses a collapsible X-frame and a grommet-mounted banner, not a roll-up cassette. It's lighter and more economical.</p>
<p><strong>Which lasts longer?</strong> A retractable generally protects the graphic better because it rolls into the base; an X-Stand's banner travels exposed.</p>
<p><strong>How do I get pricing?</strong> Price the X-stand and the retractable on their own quotes. Send the artwork and how many of each stand you want; the reply has the price and a free proof, and production waits for your approval.</p>

<p>Compare them yourself: the <a href="/products/x-stand-banner">X-Stand Banner</a> and the <a href="/products/standard-retractable-banner">Standard Retractable Banner</a>, or browse all <a href="/banner-stands">banner stands</a> and <a href="/trade-show-displays">trade show displays</a>.</p>
`
  },
  {
    slug: 'what-size-retractable-banner',
    faqs: [
      { q: 'What is the standard retractable banner size?', a: '33" x 81" is the common full-height size, with 47" x 81" available when you want a wider graphic. Both stand about the same height, so the choice is how much horizontal space you have.' },
      { q: 'Is a wider banner always better?', a: 'No. A 47" banner needs the floor space to match, and in a 10x10 booth it can crowd the entrance. In a tight booth, two 33" stands placed apart often work harder than one wide one.' },
      { q: 'What size is a tabletop banner?', a: '11.5" x 17.5", on a compact aluminum base. It brands a counter or registration desk without using any floor space.' },
      { q: 'Can I change the graphic later?', a: 'Yes — the printed banner is replaceable on every stand we sell, so the hardware is a one-time purchase and each campaign is a reprint.' }
    ],
    title: 'What Size Retractable Banner Should I Buy?',
    excerpt:
      'Tabletop or full height? A quick guide to Apex retractable banner sizes — 11.5×17.5 in tabletop vs 33×81 in floor stands — and where each fits.',
    tags: ['Buying Guide', 'Banner Stands'],
    seo: {
      title: 'What Size Retractable Banner Should I Buy?',
      description:
        'Choosing a retractable banner size: tabletop (11.5×17.5 in) for counters, or a full-height 33×81 in floor stand for aisles. A quick Apex sizing guide.'
    },
    coverUrl: '/images/showcase/xstand-sunset-yoga.webp',
    publishedAt: '2026-08-12T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p>Retractable banners come in two very different heights, and picking the right one is mostly about <em>where the banner will stand</em> — on the floor beside your booth, or on a table or counter. Here's how the Apex sizes map to those spots.</p>

<h2>The two sizes</h2>
<table>
  <thead><tr><th>Size</th><th>Dimensions</th><th>Where it works</th></tr></thead>
  <tbody>
    <tr><td><a href="/products/table-top-banner-stand">Table Top</a></td><td>11.5″ × 17.5″</td><td>Registration and welcome desks, retail and restaurant counters, exhibition tables, point of sale</td></tr>
    <tr><td><a href="/products/standard-retractable-banner">Floor — Standard</a></td><td>33″ × 81″</td><td>Aisles, booth entrances, lobbies — full-height presence you read from a distance</td></tr>
    <tr><td><a href="/products/deluxe-retractable-banner">Floor — Deluxe</a></td><td>33″ × 81″</td><td>Same footprint as Standard, premium hardware for frequent use and close-up looks</td></tr>
  </tbody>
</table>

<h2>Full-height floor stands (33″ × 81″)</h2>
<p>This is the classic trade-show banner — tall enough to read across an aisle and to frame the edge of a booth. Both the Standard and Deluxe stands print at this size; they differ only in hardware, not dimensions. If you're deciding between them, see <a href="/blog/standard-vs-deluxe-retractable-banner">Standard vs Deluxe</a>.</p>

<figure class="blog-fig">
  <img src="/images/displays/standard-retractable-banner.webp" alt="Full-height 33 by 81 inch Apex retractable banner stand beside a booth" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>A 33″ × 81″ floor stand — the standard height for aisle and entrance presence.</figcaption>
</figure>

<h2>Tabletop banners (11.5″ × 17.5″)</h2>
<p>The <a href="/products/table-top-banner-stand">Table Top banner</a> is a compact retractable that sits on a counter or table — a mini version of the floor stand. It's the right size for a registration desk, a restaurant or retail counter, or a demo table where a full-height banner would be too big.</p>

<h2>Which should you choose?</h2>
<p><strong>Go full height (33″ × 81″)</strong> for anything read at a distance — the front of a booth, an entrance, a lobby.</p>
<p><strong>Go tabletop (11.5″ × 17.5″)</strong> for close-range messaging on a surface — desks, counters and tables. Many exhibitors use both: a floor stand out front and a tabletop on the counter.</p>

<h3>Frequently asked questions</h3>
<p><strong>Can I get a size between the two?</strong> Ask about other sizes when you request a quote and we'll tell you what's available for your artwork.</p>
<p><strong>Is the tabletop a retractable too?</strong> Yes — it's a compact retractable with a small aluminum base and a replaceable graphic.</p>
<p><strong>How do I get pricing?</strong> Name the size you want — tabletop 11.5″ × 17.5″ or a floor stand — along with the artwork and quantity. The reply includes the price and a free proof.</p>

<p>See the <a href="/products/table-top-banner-stand">Table Top</a>, <a href="/products/standard-retractable-banner">Standard</a> and <a href="/products/deluxe-retractable-banner">Deluxe</a> stands, or browse all <a href="/banner-stands">banner stands</a>.</p>
`
  },
  {
    slug: '6ft-vs-8ft-table-cover',
    faqs: [
      { q: 'How do I know whether my table is 6 ft or 8 ft?', a: 'Measure the length of the table top, or ask the show\'s exhibitor services what they supply — trade show rentals are usually 6 ft or 8 ft rectangular tables. Order the cover to the table length, not to your booth width.' },
      { q: 'What happens if I order the wrong size?', a: 'A pleated throw is fairly forgiving because it drapes, so a slightly large one still looks intentional. A fitted stretch cover is not — it is cut to pull tight to a specific table length and will not fit a different one.' },
      { q: 'Is there a 4 ft option?', a: 'Yes, in the pleated style. It suits a small demo table, a registration desk or a market stall rather than a standard trade show booth table.' },
      { q: 'Are table covers machine washable?', a: 'Yes. Both styles are dye-sublimated polyester, so the ink is bonded into the fibre and the cover washes without the print cracking or fading.' }
    ],
    title: '6 ft vs 8 ft Table Cover: Which Size Do You Need?',
    excerpt:
      'Match the cover to your table. A quick guide to choosing 6 ft or 8 ft custom table covers for trade shows, markets and events.',
    tags: ['Buying Guide', 'Table Covers'],
    seo: {
      title: '6 ft vs 8 ft Table Cover: Which Size?',
      description:
        'Choosing between a 6 ft and 8 ft custom table cover — how to match the size to your folding table, in pleated or stretch, closed-back and full-color from Apex.'
    },
    coverUrl: '/images/showcase/tablecover-brightpath-dental.webp',
    publishedAt: '2026-08-13T00:00:00.000Z',
    updatedAt: '2026-08-13T00:00:00.000Z',
    html: `
<p>Table covers are sized to the table they go over, so the first question is simple: is your table a <strong>6 ft</strong> or an <strong>8 ft</strong> folding table? Those are the two standard sizes at most shows, and Apex covers are built to fit them.</p>

<h2>Match the cover to the table</h2>
<table>
  <thead><tr><th>Table</th><th>Cover size</th><th>Typical use</th></tr></thead>
  <tbody>
    <tr><td>6 ft folding table</td><td>6 ft cover</td><td>Most trade-show and market booths, registration desks</td></tr>
    <tr><td>8 ft folding table</td><td>8 ft cover</td><td>Wider counters, product displays, larger booths</td></tr>
  </tbody>
</table>
<p>Our <a href="/products/pleated-table-covers">pleated table covers</a> come in 4 ft, 6 ft and 8 ft; our <a href="/products/stretch-table-covers">stretch covers</a> come in 6 ft and 8 ft. Both are closed-back (4-sided) and printed full-color.</p>

<h2>How to choose</h2>
<p>Measure the table, or check the label — folding tables are almost always sold as 6 ft or 8 ft. Order the cover that matches. A 6 ft cover on an 8 ft table won't reach; an 8 ft cover on a 6 ft table will pool at the ends. If you run both table sizes across events, it's common to own one of each.</p>

<figure class="blog-fig">
  <img src="/images/table-covers/stretch.webp" alt="Custom printed stretch table cover fitted tight to a trade show table" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>A fitted stretch cover pulled tight — one reason to get the size right.</figcaption>
</figure>

<h2>A note on the small (4 ft) option</h2>
<p>Pleated covers also come in a 4 ft size for compact demo or sampling tables. Stretch covers start at 6 ft.</p>

<h3>Frequently asked questions</h3>
<p><strong>How do I know my table size?</strong> Standard folding tables are 6 ft or 8 ft long; measure the top edge if you're unsure.</p>
<p><strong>Pleated or stretch?</strong> That's a separate choice about look and fit — see <a href="/blog/pleated-vs-stretch-table-cover">Pleated vs Stretch table covers</a>.</p>
<p><strong>Are they machine washable?</strong> Yes — both are wrinkle-resistant and machine washable.</p>

<p>Shop <a href="/products/pleated-table-covers">pleated</a> or <a href="/products/stretch-table-covers">stretch</a> covers, or see all <a href="/table-covers">table covers</a>.</p>
`
  },
  {
    slug: 'pleated-vs-stretch-table-cover',
    faqs: [
      { q: 'Which looks more professional, pleated or stretch?', a: 'Neither is objectively better — they signal different things. Stretch pulls taut for a modern, tailored face that suits technology and design exhibitors. Pleated drapes with rounded corners for a traditional look that suits association, finance and healthcare events.' },
      { q: 'Do both cover all four sides?', a: 'Yes. Both are closed-back, so cases, stock and coats stored under the table stay out of sight from the aisle.' },
      { q: 'Which sizes does each style come in?', a: 'Pleated throws come in 4, 6 and 8 ft. Fitted stretch covers come in 6 and 8 ft.' },
      { q: 'Which one travels better?', a: 'Both pack flat and weigh very little. The stretch cover is slightly less prone to showing creases because the fabric is under tension once it is on the table.' }
    ],
    title: 'Pleated vs Stretch Table Covers: Which Look Is Right for Your Booth?',
    excerpt:
      'A draped pleated throw or a tight fitted stretch cover? Compare the two Apex table-cover styles — fit, look and use — to choose.',
    tags: ['Buying Guide', 'Table Covers'],
    seo: {
      title: 'Pleated vs Stretch Table Covers',
      description:
        'Compare Apex pleated (draped throw) and stretch (fitted) table covers — fit, look and best use. Both closed-back, wrinkle-resistant and washable.'
    },
    coverUrl: '/images/showcase/tablecover-corner-cafe.webp',
    publishedAt: '2026-08-14T00:00:00.000Z',
    updatedAt: '2026-08-14T00:00:00.000Z',
    html: `
<p>Apex prints table covers in two styles — a <a href="/products/pleated-table-covers">pleated throw</a> and a <a href="/products/stretch-table-covers">fitted stretch cover</a>. Both are closed-back (all four sides), full-color dye-sublimated, wrinkle-resistant and machine washable. The difference is fit and look.</p>

<h2>At a glance</h2>
<table>
  <thead><tr><th>&nbsp;</th><th>Pleated (throw)</th><th>Stretch (fitted)</th></tr></thead>
  <tbody>
    <tr><td>Fit</td><td>Drapes loosely with rounded corners</td><td>Pulls tight to the table</td></tr>
    <tr><td>Look</td><td>Classic, soft, forgiving</td><td>Modern, sharp, tailored</td></tr>
    <tr><td>Sizes</td><td>4 ft, 6 ft, 8 ft</td><td>6 ft, 8 ft</td></tr>
    <tr><td>Back</td><td>Closed (4-sided)</td><td>Closed (4-sided)</td></tr>
    <tr><td>Care</td><td>Wrinkle-resistant, machine washable</td><td>Wrinkle-resistant, machine washable</td></tr>
  </tbody>
</table>

<h2>Pleated throws — the classic drape</h2>
<p>A pleated cover drapes over the table with rounded corners and a soft fall to the floor. It's the traditional trade-show look, and because it isn't tailored to the table it's forgiving about exact dimensions and easy to store gear under.</p>

<figure class="blog-fig">
  <img src="/images/table-covers/pleated.webp" alt="Custom printed pleated table throw draped over a trade show table with rounded corners" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>A pleated throw — soft drape, rounded corners, the classic booth look.</figcaption>
</figure>

<h2>Stretch covers — the tailored look</h2>
<p>A stretch cover is a spandex-style fabric that pulls tight to the table for a clean, modern, wrinkle-free surface. It reads as more contemporary and premium — a good match for tech, product-demo and corporate booths where a sharp look counts.</p>

<h2>Which should you choose?</h2>
<p><strong>Choose pleated</strong> for a classic, forgiving drape, the widest size range (including 4 ft), and easy storage underneath.</p>
<p><strong>Choose stretch</strong> for a tight, modern, tailored look at a booth where presentation is front and center.</p>
<p>Not sure about size? See <a href="/blog/6ft-vs-8ft-table-cover">6 ft vs 8 ft table covers</a>.</p>

<h3>Frequently asked questions</h3>
<p><strong>Are both closed-back?</strong> Yes — both cover all four sides.</p>
<p><strong>Can I wash them?</strong> Yes — both are wrinkle-resistant and machine washable.</p>
<p><strong>Which is more formal?</strong> The stretch cover reads more modern and tailored; the pleated throw is the classic, softer look.</p>

<p>Compare <a href="/products/pleated-table-covers">pleated</a> and <a href="/products/stretch-table-covers">stretch</a> covers, or browse all <a href="/table-covers">table covers</a>.</p>
`
  },
  {
    slug: 'trade-show-backdrop-size-guide',
    faqs: [
      { q: 'What size is a standard step & repeat backdrop?', a: '8\' x 8\' or 10\' x 8\', up to 120" x 96", on an adjustable portable frame. The 10 ft width is the usual choice for a press wall because it fits more than one person in shot.' },
      { q: 'How much space do I need in front of it?', a: 'Allow roughly 8 to 10 ft of clear floor in front of a 10 ft wall so a photographer can step back far enough to frame it properly. A backdrop pushed into a corner rarely photographs well.' },
      { q: 'How should I space the repeating logos?', a: 'Close enough that a cropped photo still contains a whole logo, and staggered row to row so a person standing centre never blocks an entire column. The free artwork proof shows you the grid before it prints.' },
      { q: 'Is a tension fabric wall an alternative?', a: 'For a booth back wall, yes — it gives one seamless graphic 8, 10 or 20 ft wide instead of a repeating pattern. Choose step & repeat when the wall exists to be photographed.' }
    ],
    title: 'Trade Show Backdrop Size Guide: Choosing a Step & Repeat',
    excerpt:
      'How big should your backdrop be, and how do you space the logos? A practical guide to the Apex step & repeat media wall.',
    tags: ['Buying Guide', 'Backdrops'],
    seo: {
      title: 'Trade Show Backdrop Size Guide',
      description:
        'How to size a step & repeat backdrop — the Apex 10×8 ft media wall, how much it covers, and how to space repeating logos so your branding reads in every photo.'
    },
    coverUrl: '/images/showcase/backdrop-greenleaf.webp',
    publishedAt: '2026-08-15T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p>A <a href="/products/step-and-repeat-backdrop">step & repeat backdrop</a> is the branded media wall behind press, red-carpet and event photos — the surface that puts your logo in every shot. Getting the size and the logo spacing right is what makes it work.</p>

<h2>The standard size</h2>
<table>
  <thead><tr><th>Dimension</th><th>Backdrop</th></tr></thead>
  <tbody>
    <tr><td>Display size</td><td>10 ft × 8 ft (120″ × 96″)</td></tr>
    <tr><td>Frame</td><td>Adjustable, portable frame system</td></tr>
    <tr><td>Graphic</td><td>Large-format fabric — replaceable</td></tr>
    <tr><td>Ships in</td><td>4–6 business days</td></tr>
  </tbody>
</table>
<p>At 10 ft wide by 8 ft tall, the standard media wall is big enough to frame one or two people head-to-toe in a photo, which is what most press and event walls need. Need a different size? Ask when you request a quote.</p>

<h2>How much wall you get</h2>
<p>Ten feet of width comfortably fits a person or a small group posing in front; eight feet of height keeps logos above and around them rather than cropped out at the top of the frame. That's the whole point of a step & repeat — the branding has to survive the crop of a tight photo.</p>

<h2>Spacing the repeating logos</h2>
<p>The "step and repeat" name comes from the layout: your logo (or two alternating logos/artwork) repeated evenly across the whole surface. We space them so at least one full logo lands in any tight photo — no matter where a person stands. Send your logo and we lay out the repeat for you and confirm it on a free proof before printing.</p>

<h2>When you need one</h2>
<p>Step & repeat backdrops suit press events, galas, conferences, brand activations and any booth that wants a clean photo background. Indoors it can stand in for a tent as the visual anchor of the booth; see how it fits a full setup in our <a href="/blog/trade-show-booth-checklist">booth checklist</a>.</p>

<h3>Frequently asked questions</h3>
<p><strong>What size is the standard backdrop?</strong> 10 ft × 8 ft (120″ × 96″). Other sizes are available on request.</p>
<p><strong>Can it show more than one logo?</strong> Yes — we can repeat a single logo or alternate two logos/artwork across the surface.</p>
<p><strong>Is the graphic replaceable?</strong> Yes — reuse the frame and reprint the fabric when your branding changes.</p>

<p>See the <a href="/products/step-and-repeat-backdrop">step & repeat backdrop</a>, all <a href="/backdrops">backdrops</a>, or the full range of <a href="/trade-show-displays">trade show displays</a>.</p>
<p>Chicago galas and the hospitality rooms around McCormick Place have their own buying page: <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a>.</p>
`
  },
  {
    slug: 'trade-show-booth-checklist',
    faqs: [
      { q: 'What is the minimum I need for a 10x10 booth?', a: 'A backdrop or fabric wall, one or two retractable banner stands, and a printed table cover. Add a canopy only if part of the event happens outdoors.' },
      { q: 'What should I buy first on a tight budget?', a: 'A retractable banner stand — it is the cheapest item that still stops someone in the aisle. A table cover second, because almost every booth has a rented table. A full backdrop third.' },
      { q: 'How far ahead should I order?', a: 'Work backwards from move-in day. Production is 6-8 business days after proof approval, or 2-3 with rush, and transit is added on top — so allow time for artwork approval, production and shipping rather than ordering in the final week.' },
      { q: 'Can I reuse a booth kit at the next show?', a: 'Yes, and that is the point of buying rather than renting. Every display here uses a replaceable graphic on a reusable frame, so the hardware carries across years and only the printed graphic changes.' }
    ],
    title: 'The Complete Trade Show Booth Checklist',
    excerpt:
      'Everything a professional booth needs — shelter, table, signage, branding and the small stuff — with what to order for each.',
    tags: ['Planning', 'Trade Show Displays'],
    seo: {
      title: 'Complete Trade Show Booth Checklist',
      description:
        'A practical trade show booth checklist — canopy or backdrop, table cover, banner stands, artwork and accessories — with links to the right products.'
    },
    coverUrl: '/images/showcase/canopy-nova-tech.webp',
    publishedAt: '2026-08-16T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p class="answer-block"><strong>Short answer:</strong> A complete trade show booth is a canopy or backdrop, a printed table cover, one or two banner stands, and your artwork ready to upload. Order the pieces together from one supplier so the colors match, and allow 6–8 business days production (2–3 with rush) plus transit before your event.</p>
<p>A booth that looks professional is really just a few well-chosen pieces that match. Here's the checklist we walk exhibitors through, part by part, with the Apex product for each. You can buy any of these on its own — nothing here forces you into a bundle.</p>

<h2>1. Shelter or backdrop</h2>
<p><strong>Outdoors:</strong> a <a href="/custom-canopies">custom canopy tent</a> is the whole booth — shade plus branding overhead. Choose 10×10, 10×15 or 10×20 and add printed walls.<br>
<strong>Indoors:</strong> you don't need a tent — a <a href="/backdrops">step & repeat backdrop</a> anchors the booth and gives you a branded photo wall.</p>

<figure class="blog-fig">
  <img src="/images/table-covers/pleated.webp" alt="Custom printed table cover on a trade show table" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>A branded table cover turns a plain folding table into part of the booth.</figcaption>
</figure>

<h2>2. Table cover</h2>
<p>A <a href="/table-covers">custom table cover</a> turns the folding table into branded space. Match it to your table size (<a href="/blog/6ft-vs-8ft-table-cover">6 ft vs 8 ft</a>) and pick a style (<a href="/blog/pleated-vs-stretch-table-cover">pleated vs stretch</a>).</p>

<h2>3. Signage</h2>
<p><a href="/banner-stands">Banner stands</a> pull people in from the aisle. A full-height <a href="/products/standard-retractable-banner">retractable</a> at the booth entrance, a <a href="/products/table-top-banner-stand">tabletop banner</a> on the counter, or an economical <a href="/products/x-stand-banner">X-Stand</a> for secondary messages.</p>

<h2>4. Branding and artwork</h2>
<p>One logo, applied consistently across every piece, is what makes a booth look "designed" rather than assembled. Send print-ready files or add our design service — see the <a href="/artwork-guidelines">artwork guidelines</a>. Every order includes a free proof before production.</p>

<h2>5. The small stuff</h2>
<p>Weights or sandbags for an outdoor canopy (most venues require them), a carry bag for each display, and a plan for power and lighting if your booth needs it.</p>

<h2>Putting it together</h2>
<p>Want the whole booth in one place? Our <a href="/trade-show-booth-packages">trade show booth packages</a> group these pieces into ready-to-shop combinations — and you can still buy each item individually.</p>

<h3>Frequently asked questions</h3>
<p><strong>Do I need a canopy indoors?</strong> No — indoors, a backdrop and table cover usually anchor the booth; canopies are for outdoor shows.</p>
<p><strong>Do I have to buy a package?</strong> No — every product is sold individually. Packages are just recommended combinations.</p>
<p><strong>How much does a full booth cost?</strong> It depends on the pieces — see <a href="/blog/trade-show-display-cost">how much a trade show display costs</a>.</p>

<p>Start with <a href="/trade-show-displays">all trade show displays</a>, or jump to <a href="/custom-canopies">canopies</a>, <a href="/banner-stands">banner stands</a>, <a href="/table-covers">table covers</a> or <a href="/backdrops">backdrops</a>.</p>
<p>City buying pages, when the show is already booked: <a href="/custom-canopy-tents-chicago">custom canopy tents in Chicago</a> for a lakefront or McCormick Place pitch, <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a> for a gala or press wall, and <a href="/custom-banners-los-angeles">custom banners in Los Angeles</a> for a hall span, a storefront or a fence. Each one ships to the address on the order. None of them is a counter you visit.</p>
`
  },
  {
    slug: 'trade-show-display-cost',
    title: 'How Much Does a Trade Show Display Cost?',
    excerpt:
      'Real starting prices for canopies, table covers, banner stands and backdrops — and how to budget a complete booth without surprises.',
    tags: ['Buying Guide', 'Trade Show Displays'],
    seo: {
      title: 'How Much Does a Trade Show Display Cost?',
      description:
        'Trade show display pricing from Apex — real starting prices for custom canopy tents, banner stands, table covers and backdrops, plus how to budget a full booth.'
    },
    coverUrl: '/images/showcase/canopy-harbor-realty.webp',
    publishedAt: '2026-08-17T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p>"How much is a trade show display?" depends on which pieces you need. Here are Apex's real starting prices so you can budget honestly — no bundle gimmicks, no invented numbers. Most products configure for an instant price online; a few (like the tabletop banner) are quoted per order.</p>

<h2>Starting prices</h2>
<table>
  <thead><tr><th>Product</th><th>Starting price (USD)</th></tr></thead>
  <tbody>
    <tr><td><a href="/products/canopy-tent-10x10">10×10 canopy tent</a></td><td>${startFrom('canopy-tent-10x10')} (printed top only) — complete set with frame + bag on the product page</td></tr>
    <tr><td><a href="/products/canopy-tent-10x15">10×15 canopy tent</a></td><td>${startFrom('canopy-tent-10x15')} (printed top only)</td></tr>
    <tr><td><a href="/products/canopy-tent-10x20">10×20 canopy tent</a></td><td>${startFrom('canopy-tent-10x20')} (printed top only)</td></tr>
    <tr><td><a href="/products/pleated-table-covers">Pleated table cover</a> (4/6/8 ft)</td><td>${startFrom('pleated-table-covers')}</td></tr>
    <tr><td><a href="/products/stretch-table-covers">Stretch table cover</a> (6/8 ft)</td><td>${startFrom('stretch-table-covers')}</td></tr>
    <tr><td><a href="/products/standard-retractable-banner">Standard retractable banner</a></td><td>${startFrom('standard-retractable-banner')}</td></tr>
    <tr><td><a href="/products/deluxe-retractable-banner">Deluxe retractable banner</a></td><td>${startFrom('deluxe-retractable-banner')}</td></tr>
    <tr><td><a href="/products/x-stand-banner">X-stand banner</a></td><td>${startFrom('x-stand-banner')}</td></tr>
    <tr><td><a href="/products/step-and-repeat-backdrop">Step &amp; repeat backdrop</a></td><td>${startFrom('step-and-repeat-backdrop')}</td></tr>
    <tr><td><a href="/products/table-top-banner-stand">Table top banner stand</a></td><td>${startFrom('table-top-banner-stand')}</td></tr>
    <tr><td><a href="/products/13oz-vinyl-banner">Vinyl / mesh / fabric banners</a> (made to size)</td><td>${startFrom('13oz-vinyl-banner')} ($45 minimum per banner, then by the square foot)</td></tr>
    <tr><td><a href="/products/feather-angled-flag">Feather &amp; teardrop flags</a></td><td>${startFrom('feather-angled-flag')}</td></tr>
    <tr><td><a href="/seg-displays">SEG modular kits &amp; large custom displays</a></td><td>Quoted per order</td></tr>
  </tbody>
</table>
<p>Canopy prices are per unit and drop when you order three or more. "Printed Canopy Top Only" means the fabric top by itself, for a frame you already own; the "Complete Canopy Set" adds the aluminum frame and carry bag — the difference is explained on each product page. Prices above are the starting (from) price for each product; the final price depends on the size, options and production speed you choose.</p>

<figure class="blog-fig">
  <img src="/images/displays/standard-retractable-banner.webp" alt="Apex standard retractable banner stand, one piece of a trade show booth budget" loading="lazy" decoding="async" width="900" height="700">
  <figcaption>Banner stands configure for an instant price — pick your size and production speed on the product page.</figcaption>
</figure>

<h2>Instant pricing vs quote-only</h2>
<p>Canopy tents, banner stands (standard, deluxe and X-stand), step &amp; repeat backdrops and table covers all configure for an instant online price — choose your options and the price updates live. A few items, such as the tabletop banner stand and large or non-standard bulk orders, are quoted per order. Use the <a href="/quote">quote form</a> for those and include the artwork and the quantity, so the reply can show the price and the free proof before anything is printed.</p>

<h2>Budgeting a complete booth</h2>
<p>A full booth is the sum of its pieces, not a discounted bundle — each product keeps its own price and configuration. A simple outdoor setup might be a 10×10 canopy plus a table cover; a larger booth adds banner stands and a backdrop. See how the pieces fit together in the <a href="/blog/trade-show-booth-checklist">booth checklist</a>, or browse recommended combinations on the <a href="/trade-show-booth-packages">booth packages</a> page. For a full-booth total, <a href="/quote">request a quote</a> listing everything you need.</p>

<h2>What affects your price</h2>
<p>Within each product, a few choices move the final number:</p>
<ul>
  <li><strong>Size.</strong> Canopies step up by footprint (10×10 → 10×15 → 10×20); banners are priced by the square foot, so bigger costs more.</li>
  <li><strong>Options and add-ons.</strong> Canopy walls (up to three, full or half), banner-stand tier (standard vs deluxe), table-cover fit (pleated vs stretch), and finishing like pole pockets all change the price.</li>
  <li><strong>Sides.</strong> Some products offer single- or double-sided printing; double-sided uses more material.</li>
  <li><strong>Production speed.</strong> Standard is included; a rush shortens the timeline for a surcharge (below).</li>
  <li><strong>Quantity.</strong> Canopies and many products drop in per-unit price at higher volumes.</li>
</ul>

<h2>Production time, rush and shipping</h2>
<p>Standard production is <strong>6–8 business days</strong> after you approve your free artwork proof. Need it faster? A <strong>2–3 business day rush</strong> is available on most instant-priced products — it adds roughly 50% on canopies and 55% on made-to-size banners (shown as a dollar amount when you select it). Two things to remember: the rush is on <em>production</em>, not delivery, and <strong>shipping/transit is separate and depends on your address</strong> — a large canopy order ships differently than a single banner. Order early for a fixed event date so production plus transit both land in time.</p>

<h2>How to keep your booth budget down</h2>
<ul>
  <li><strong>Buy the top only</strong> if you already own a compatible canopy frame.</li>
  <li><strong>Order canopies in threes</strong> to hit the volume price.</li>
  <li><strong>Choose standard production</strong> and order early instead of paying rush.</li>
  <li><strong>Supply print-ready artwork</strong> to skip the one-time design fee.</li>
  <li><strong>Start small and grow</strong> — a canopy plus a table cover is a strong, affordable first booth; add banner stands and a backdrop later.</li>
</ul>

<p>Price a <a href="/custom-canopies">canopy</a>, <a href="/table-covers">table cover</a> or <a href="/banners">banner</a> instantly, or <a href="/quote">request a quote</a> for banner stands, backdrops, SEG kits or a full booth.</p>
<p>Those products also have city buying pages: <a href="/custom-canopy-tents-chicago">canopy tents for Chicago</a>, <a href="/step-and-repeat-backdrop-chicago">a Chicago step and repeat</a>, and <a href="/custom-banners-los-angeles">banners for Los Angeles</a>. Shipping stays a separate line on each of them.</p>
`,
    faqs: [
      { q: 'How much does a trade show display cost?', a: 'It depends on the piece. Made-to-size banners start at $45, feather flags at $140, table covers and banner stands in the low hundreds, and complete custom canopy sets in the several-hundreds to low-thousands. Most products show an instant online price as you configure.' },
      { q: "What's the cheapest way to start a booth?", a: 'A made-to-size banner, a pleated table cover, or a printed canopy top only (if you already own a frame) are the lowest entry points. Add banner stands and a backdrop as your booth grows.' },
      { q: 'Do canopies get cheaper if I buy several?', a: 'Yes — the per-unit canopy price drops at three or more units, shown live on the product page.' },
      { q: 'Are there package or bundle discounts?', a: 'There is no hidden bundle price — a booth is priced as its individual products. For large or multi-item orders, request a quote and we will coordinate the set.' },
      { q: 'How much does rush production add?', a: 'A 2–3 business day rush adds roughly 50% on canopies and 55% on made-to-size banners, shown as a dollar amount when you select it. It speeds production only; shipping/transit is separate.' },
      { q: 'Is shipping included in the price?', a: 'No. Prices are for the product; shipping/transit is added at checkout or on your quote and depends on the item and destination.' }
    ]
  },
  // ── Overrides for the obsolete Supabase canopy posts (static wins on slug) ──
  // These drop the retired top-only-discount claim and the old per-wall-limit
  // wording; top-only is an explicitly-configured separate price per size, and
  // walls are capped at three total in any full/half combination.
  {
    slug: 'custom-canopy-tent-buying-guide',
    faqs: [
      { q: "Does Apex sell a steel canopy frame?", a: "Not on the 10x10, 10x15 or 10x20 pages. Each complete set is the heavy-duty aluminum hex frame with telescopic legs, plus the printed top and a carry bag. A printed top on its own is available if you already have a compatible frame." },
      { q: "What fabric and print method are the canopy tops?", a: "The spec table lists 600D polyester, printed by dye sublimation edge to edge. The ink is bonded into the fibre. Adding more colors does not change the print method or add a color charge." },
      { q: "Which size should I order?", a: "Use the footprint on your vendor contract. 100 sq ft is the 10x10, 150 sq ft is the 10x15 (the extra five feet are width), and 200 sq ft is the 10x20, which needs two adjacent spaces in one 20 ft run. Prices for each are on the product page and in the table in this guide." },
      { q: "How many walls can I add, and what do they cost?", a: "Up to three printed walls in any mix of full and half height. Full and half cost the same: $275 each on a 10x10, and $365 each on a 10x15 or 10x20." },
      { q: "How much weight do I need, and do the sandbags cover it?", a: "Follow the event rule. The tent-weight guide summarizes published 2025–2026 rules: about 24–25 lb per leg is a common market minimum, 40 lb per leg is common at craft shows and festivals, and many art fairs ask for 45–60 lb. The optional sandbag add-on is four pieces at $50 and does not publish a pound rating. The planner counts four legs on a 10x10 and six on a 10x15 or 10x20, so one four-piece set does not cover a six-leg frame." },
      { q: "What does rush change, and is shipping included?", a: "Rush is 2–3 business days of production instead of 6–8, and it adds 50% on a canopy. It does not shorten courier transit. Shipping is priced from the destination, size and weight, and it is not inside the product price. Production starts when you approve the proof in writing." },
      { q: "Can I return a canopy if the event changes?", a: "No. Once you approve the proof, the returns page says the order cannot be canceled and is not refunded. A problem Apex confirms is handled by a reship or a reprint. Report transit damage within three days. Wind and weather damage are outside the warranty." }
    ],
    title: 'Custom Canopy Tent Buying Guide',
    excerpt:
      'Frame, fabric, size, walls, weights and budget for a custom printed canopy — what the 10x10, 10x15 and 10x20 pages actually include.',
    tags: ['buying guide'],
    seo: {
      title: 'Custom Canopy Tent Buying Guide',
      description:
        'How to order a custom printed canopy tent — aluminum hex frame, dye-sublimated 600D top, size, walls, weights, budget and production time.'
    },
    coverUrl: '/images/showcase/canopy-nova-tech.webp',
    publishedAt: '2026-08-05T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `<p>Ordering a printed canopy means locking a footprint, a frame, a set of walls and a proof before the fabric is made. The pages below already publish the rate card, the frame spec, the wall cap and the shipping split. This guide puts those decisions in the order they change what arrives and what you owe, and it points at the size guide, the wall guide, the artwork guide and the tent-weight guide instead of repeating them.</p>

<h2>Frame grade: aluminum hex, not a menu of steels</h2>
<p>The three canopy product pages you can order — 10×10, 10×15 and 10×20 — list one frame: a heavy-duty aluminum hex frame with telescopic legs. The spec table is the same on each size. A wider footprint does not move you onto a different tube, and those pages do not offer a steel frame as an alternate grade. “Hex” is the frame named in that spec. The telescopic legs are part of the same frame, not an accessory you add later.</p>
<p>The product pages do not publish a separate clearance height for every footprint. The only published valance clearance is on the <a href="/sizes/10x10">10×10 size guide</a>, which says roughly 6.5–7 ft under the valance for that size. Treat that figure as belonging to the 10×10 page. Measure the set you receive before you plan a tall banner underneath a wider frame.</p>
<p>What the carton contains depends on the kit line, not on the frame grade:</p>
<ul>
  <li><strong>Complete set.</strong> Custom-printed canopy top, the aluminum hex frame with telescopic legs, and a carry bag.</li>
  <li><strong>Printed canopy top only.</strong> The fabric by itself, for a frame you already own that the product page calls compatible. It is its own price, not a discount taken off the set, and it does not include the bag.</li>
</ul>
<p>There is no second hardware tier to upgrade into. If the frame you already own is not the one these tops are cut for, the complete set is the path that includes hardware.</p>

<h2>Canopy fabric and dye-sublimation</h2>
<p>The top material on the spec table is 600D polyester. Printing is dye sublimation, full bleed: the ink is bonded into the fibre rather than sitting as a film on top. That is the description the product pages give for why a graphic holds through a season of folding and sun instead of cracking, peeling or fading the way a surface print can. Color count is not a price lever. Dye sublimation is full color by default, so a two-color logo and a photographic roof are the same print method.</p>
<p>A canopy is several printable surfaces, and the <a href="/blog/print-coverage-explained">print-coverage guide</a> is the one that assigns a job to each:</p>
<ul>
  <li><strong>Roof.</strong> Seen from across a site and in photos taken from above.</li>
  <li><strong>Valance.</strong> The skirt along the roof edge, at roughly eye level for someone walking the row. That is the spot for a business name.</li>
  <li><strong>Walls.</strong> The large vertical panels, for a backdrop, an offer or a product image.</li>
  <li><strong>Underside.</strong> The ceiling someone sees after they step under the roof.</li>
</ul>
<p>You do not have to print every surface. Plenty of orders are a printed roof plus one back wall. Coverage is which panels you pay to print, not how complicated the art is.</p>

<h2>Picking 10×10, 10×15 or 10×20</h2>
<p>Start from the square the organizer assigned. A frame that is wider than the pitch does not get to overhang the neighbor. The <a href="/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents">size comparison</a> puts the three footprints and the rate card in one table. The notes here are the buying consequences of that table.</p>
<table>
  <thead><tr><th>Size</th><th>Footprint</th><th>Complete set, 1–2</th><th>Complete set, 3+</th><th>Printed top only, from</th><th>Each wall</th></tr></thead>
  <tbody>
    <tr><td>10×10</td><td>100 sq ft</td><td>$835</td><td>$799</td><td>$510</td><td>$275</td></tr>
    <tr><td>10×15</td><td>150 sq ft</td><td>$1,375</td><td>$1,250</td><td>$545</td><td>$365</td></tr>
    <tr><td>10×20</td><td>200 sq ft</td><td>$1,635</td><td>$1,445</td><td>$915</td><td>$365</td></tr>
  </tbody>
</table>
<p>The 3+ column is per tent, and it applies once the order reaches three units. The printed-top-only column is the graphic without a frame or a bag. On the 10×15 the top-only price at three or more is $540; on the 10×10 it is $485; on the 10×20 it is $805. Those are the quantity tiers on the product records, shown live as you configure.</p>
<p><strong>10×10.</strong> One hundred square feet, described on the product page as the single booth space most expos, markets and street festivals sell. One 6 ft table across the front with staff behind it is the layout that page calls enough for most shows. The <a href="/sizes/10x10">10×10 size guide</a> is where table counts and layout sketches live. Shop the <a href="/products/canopy-tent-10x10">10×10 canopy</a> when the contract is one square.</p>
<p><strong>10×15.</strong> One hundred fifty square feet. The product copy is specific that the extra five feet are frontage, not depth: useful when people queue at the opening, or when a demo needs its own table beside the product. It is the wrong buy if you needed depth and were given two spaces in a line — that case is the 10×20. Confirm the organizer will accept a 15 ft front before you print, because many layouts are drawn in 10 ft steps. The <a href="/sizes/10x15">10×15 size guide</a> covers which pitches it fits, leg count and ballast. Shop the <a href="/products/canopy-tent-10x15">10×15 canopy</a> once that pitch is confirmed.</p>
<p><strong>10×20.</strong> Two hundred square feet under one roof. The product FAQ says to buy two adjacent spaces first, and to confirm they sit in a single 20 ft run rather than back to back, because that is the span the frame needs. Use it for a double booth, a walk-through, or two brands on one frame. The <a href="/sizes/10x20">10×20 size guide</a> and the <a href="/products/canopy-tent-10x20">10×20 canopy</a> are the matching pages.</p>

<h2>Sidewalls and the other add-ons</h2>
<p>Walls are optional and capped at three printed walls in total, in any mix of full height and half height. Full and half are the same price on a given size: $275 each on a 10×10, $365 each on a 10×15 or a 10×20. A full wall runs from the ground to the frame and is the usual back-wall choice. A half wall stops around counter height, so staff can still talk across it. Three full walls enclose the back and both sides and leave the front as the opening. The <a href="/blog/custom-canopy-tent-wall-options-explained">wall-options guide</a> lists the combinations and the prices. Walls attach with hook-and-loop, so a wall ordered later can still go on a standard frame; ordering them with the roof is how the print is matched in one proof.</p>
<p>Two other lines sit on the same configurator:</p>
<ul>
  <li><strong>Sandbag set, four pieces, $50.</strong> The help text calls it one bag per leg. The product does not publish a pound rating for the bag. A vendor rule that demands a certain weight per leg is not satisfied by assuming these bags weigh that amount.</li>
  <li><strong>Design service, $35 once.</strong> Upload a print-ready file, or pay that flat fee and the team builds the art. The <a href="/blog/how-to-prepare-artwork-for-a-custom-canopy-tent">artwork guide</a> covers file type, resolution and keeping logos off seams. A free proof is included either way, and nothing prints until that proof is approved in writing.</li>
</ul>
<p>The carry bag is included with the complete set. It is not included with a top-only order.</p>

<h2>Weights and ballast</h2>
<p>The <a href="/warranty">warranty</a> excludes wind, storm and weather damage. Its own wording is that canopies and signs should be staked, weighted or taken down in strong wind. The <a href="/resources/tent-weight-rules">tent-weight guide</a> is a separate, cited collection of what organizers published for their 2025–2026 seasons. The findings on that page, not a guess added here, are the numbers worth planning from:</p>
<ul>
  <li>Weights were required at every event that guide reviewed.</li>
  <li>A common minimum at farmers markets in that set is about 24–25 lb per leg. Forty pounds per leg is the figure that shows up most often at craft shows and festivals. Juried art fairs in the set often ask for 45–60 lb per leg.</li>
  <li>Stakes are often banned on pavement, downtown streets and parks with buried cables.</li>
  <li>Some events refuse water jugs, cinder blocks, disc weights or plastic sand bags. Sandbags, cast-iron leg weights and concrete-filled pipe are the forms that page lists as widely accepted, and they need to be fastened to the leg.</li>
  <li>Walls increase the load. The guide says to bring extra weight when walls are up and to lower or open them when gusts rise.</li>
</ul>
<p>The planner on that same page counts legs by size: four on a 10×10, six on a 10×15, six on a 10×20. The sandbag add-on sold with the tent is a set of four. One set cannot put a bag on every leg of a frame the planner counts as six. Count the legs on the hardware, read the event’s per-leg rule, and buy or bring enough accepted weight for each leg. This site does not publish a wind-speed rating for the aluminum hex frame, so there is no miles-per-hour number to quote.</p>

<h2>How to budget the order</h2>
<p>Add the lines in this order. Every dollar figure in the list is already on a product page, the cost table above, or the configurator.</p>
<ol>
  <li>Complete set or printed top only, at the size you confirmed.</li>
  <li>Walls, up to three, at that size’s per-wall price.</li>
  <li>The $50 sandbag set, only if you want that four-piece add-on.</li>
  <li>The $35 design service, only if you are not supplying the file.</li>
  <li>Production speed. Standard is 6–8 business days after you approve the proof in writing. Rush is 2–3 business days and adds 50% on a canopy order. That percentage speeds production. It does not change courier transit. The <a href="/shipping">shipping page</a> separates the two clocks: arrival is production time plus transit time, and transit depends on the destination.</li>
  <li>Shipping cost, calculated from destination, size and weight. It is not inside the product price. Orders ship across the United States and Canada to a business, a venue or a hotel. There is no storefront and no will-call pickup. For an estimate against a specific address and an in-hands date, the shipping page says to send both.</li>
</ol>
<p>Quantity is the other lever. At three tents or more, each tent uses the lower column in the table above. There is no hidden bundle price that combines a canopy with a table cover or a banner; those are separate products. A large multi-item order can go through the <a href="/quote">quote form</a> so the pieces are coordinated.</p>
<p>Budget for the proof, not for a refund. The <a href="/returns">returns page</a> says a custom order cannot be canceled once the proof is approved, and that the remedy for a confirmed problem is a reship or a reprint. Transit damage has to be reported within three days of delivery, with photos. A printing defect is reprinted at no charge for one year from delivery. On the warranty, frames are covered for five years and everything else for one year. Wind damage is not in that coverage. Getting the footprint, the file and the weights right before approval is the part of the budget you control.</p>

<h2>Where a Chicago or Los Angeles show changes the plan</h2>
<p>The hardware and the rate card do not change by city. What changes is the pitch and the calendar. <a href="/custom-canopy-tents-chicago">Custom canopy tents in Chicago</a> is the buying page for a lakefront festival or the hardstanding outside McCormick Place, where staking is not an option and the outdoor season is short. A photo wall for a gala or a hospitality suite in the same city is a different product: <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a>. In Los Angeles, a fence line, a storefront or a hall graphic is usually a banner rather than a tent; <a href="/custom-banners-los-angeles">custom banners in Los Angeles</a> is that buying page, with 13oz vinyl, 18oz blockout, mesh and 9oz fabric. All three ship to the address you give. None of them is a local counter you can collect from.</p>
<p>When the choices above are settled, <a href="/custom-canopies">configure the canopy</a> and the price updates as you add walls, sandbags and rush.</p>
`
  },
  {
        slug: 'how-much-does-a-custom-printed-canopy-tent-cost',
    title: 'How Much Does a Custom Printed Canopy Tent Cost?',
    // Canonicalised to the broader cost guide — Google treats these as the same
    // topic and picked a different canonical, so we consolidate signals there.
    canonical: '/blog/trade-show-display-cost',
    excerpt:
      'Transparent pricing for custom printed canopy tents — complete-set vs printed-top-only prices, wall costs, rush fees and volume discounts.',
    tags: ['buying guide', 'pricing'],
    seo: {
      title: 'How Much Does a Custom Printed Canopy Tent Cost?',
      description:
        'Custom canopy tent pricing — complete-set base prices by size, the printed-top-only option, wall costs, rush production and volume discounts.'
    },
    coverUrl: '/images/showcase/canopy-harbor-realty.webp',
    publishedAt: '2026-08-06T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p>Transparent pricing for custom printed canopy tents — what each option includes, wall costs, rush fees and volume discounts. Prices update live as you configure on the product page.</p>
<h2>Complete Canopy Set — base price by size</h2>
<p>The complete set is the printed canopy top + aluminum hex frame + carry bag.</p>
<table>
  <thead><tr><th>Size</th><th>1–2 units</th><th>3+ units (each)</th></tr></thead>
  <tbody>
    <tr><td>10×10</td><td>$835</td><td>$799</td></tr>
    <tr><td>10×15</td><td>$1,375</td><td>$1,250</td></tr>
    <tr><td>10×20</td><td>$1,635</td><td>$1,445</td></tr>
  </tbody>
</table>
<h2>Printed Canopy Top Only</h2>
<p>Already have a compatible frame? You can order just the printed fabric top, with no frame and no carry bag, at a lower price than the complete set. Each size has its own top-only price shown live on the product page (the 10×10 top only starts at $510). It is a separate configuration, not a percentage discount off the set.</p>
<h2>Add-ons</h2>
<ul>
  <li><strong>Walls</strong> (up to 3 total, any mix of full or half): $275 each on 10×10, $365 each on 10×15 and 10×20.</li>
  <li><strong>Rush production</strong> (2–3 business days instead of 6–8): +50% of the order. This is production time — shipping is additional.</li>
  <li><strong>Design service</strong> (we create the artwork): one-time $35.</li>
</ul>
<h2>Example</h2>
<p>A 10×10 complete set with one printed back wall, standard production: <strong>$835 + $275 = $1,110</strong>. Order three and the tent price drops to $799 each.</p>
<h2>No hidden quotes</h2>
<p>Every price updates live as you configure — no waiting on a sales rep.</p>
<p><a href="/custom-canopies">Price your canopy now →</a></p>
`
  },
  // ── Rich overrides for the older, thin Supabase canopy posts ──────────────
  {
    slug: 'what-size-canopy-tent-should-i-buy',
    title: 'What Size Canopy Tent Should I Buy?',
    // Canonicalised to the side-by-side size comparison — same intent; Google
    // deduped them, so consolidate ranking signals into that stronger article.
    canonical: '/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents',
    excerpt:
      'A practical way to choose between a 10x10, 10x15 and 10x20 custom canopy tent — by booth space, table count, staff and what you sell.',
    tags: ['Buying Guide', 'Sizing'],
    seo: {
      title: 'What Size Canopy Tent Should I Buy? (10x10 vs 10x15 vs 10x20)',
      description:
        'Choose the right custom canopy tent size — 10x10, 10x15 or 10x20 — by booth space, table count and staff. Dimensions, capacity and real examples from Apex.'
    },
    coverUrl: '/images/showcase/canopy-nova-tech.webp',
    publishedAt: '2026-08-01T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p>Buying the right size canopy is mostly about two things: the <strong>space you're given</strong> and <strong>what has to fit under cover</strong>. Get those right and the rest follows. Here's how to decide between a 10×10, 10×15 and 10×20 without guesswork.</p>

<h2>Start with your booth space</h2>
<p>Most markets, fairs and trade shows assign booths in <strong>10-foot increments</strong> — a 10×10 single, a 10×20 double, and sometimes 10×15 in between. Check your vendor packet first: if the show gives you a 10×10 space, a 10×10 canopy is the answer and the decision is made for you. If you have a choice, size up from what you need to fit.</p>

<h2>Match the size to what you're doing</h2>
<table>
  <thead><tr><th>Size</th><th>Footprint</th><th>Comfortably fits</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td><strong>10×10</strong></td><td>100 sq ft</td><td>One 6 ft table + 1–2 staff</td><td>The standard single vendor booth</td></tr>
    <tr><td><strong>10×15</strong></td><td>150 sq ft</td><td>1–2 tables + a small product display</td><td>A little more room to work and store stock</td></tr>
    <tr><td><strong>10×20</strong></td><td>200 sq ft</td><td>Two tables, a queue, or a full display wall</td><td>A double booth under one roof</td></tr>
  </tbody>
</table>

<h2>Capacity rules of thumb</h2>
<ul>
  <li><strong>Selling from one table?</strong> A 10×10 covers a single 6 ft table with room to stand and serve.</li>
  <li><strong>Running a line, demo or tasting?</strong> Step up to 10×15 or 10×20 so customers stay under shade while they wait.</li>
  <li><strong>Sharing the booth, or storing boxes and stock?</strong> Go bigger — vendors almost always fill the extra space.</li>
  <li><strong>Two staff working at once?</strong> 10×15 or 10×20 keeps you from bumping elbows behind the table.</li>
</ul>

<h2>Walls change the equation</h2>
<p>A printed <strong>back wall</strong> turns any size into a branded backdrop, and side walls add weather cover and privacy. The same three-wall cap applies here — full-height and half-height both count toward that cap — so plan the walls with the roof. See <a href="/blog/custom-canopy-tent-wall-options-explained">wall options explained</a>.</p>

<h2>A quick example</h2>
<p>A coffee roaster doing weekend markets from one table and a grinder chose a <strong>10×10</strong> with a printed back wall — enough for the table, a queue in front, and branding overhead. When they added a second market with a full tasting bar and two staff, they moved to a <strong>10×20</strong> so the line stayed under shade.</p>

<h2>Still unsure? Default to 10×10</h2>
<p>If you're tight on space or budget, the 10×10 is the safe standard and the most widely allowed booth size. You can always add walls for presence without going bigger.</p>

<h3>Frequently asked questions</h3>
<p><strong>Which size is most common?</strong> The 10×10 — it's what most events allocate by default and fits a single vendor table.</p>
<p><strong>Can I fit two tables under a 10×10?</strong> It's tight. For two tables plus staff, choose a 10×15 or 10×20.</p>
<p><strong>Do bigger tents cost more per unit?</strong> Yes, and walls are priced per wall. A quantity of three or more lowers each tent's price. See <a href="/blog/trade-show-display-cost">canopy pricing</a>.</p>

<p>Compare sizes and price yours: <a href="/products/canopy-tent-10x10">10×10</a>, <a href="/products/canopy-tent-10x15">10×15</a> or <a href="/products/canopy-tent-10x20">10×20</a>, or read the full <a href="/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents">size comparison</a>.</p>
`
  },
  {
    slug: '10x10-vs-10x15-vs-10x20-custom-canopy-tents',
    faqs: [
      { q: 'Which canopy size is the most common?', a: '10x10. It matches the standard single booth and the typical market pitch, and it is the size most events sell by default.' },
      { q: 'When is a 10x15 worth the extra?', a: 'When you need a longer table, room for a queue, or space to keep stock behind the counter without blocking the front. It is the middle option that stops a busy booth feeling cramped.' },
      { q: 'Is a 10x20 just two 10x10s?', a: 'In footprint terms it covers a double booth, but it works as one continuous space — product at one end and seating or demos at the other, under a single printed roof rather than two.' },
      { q: 'Do the walls change with the size?', a: 'The wall allowance stays the same — up to three printed walls in any mix of full and half height — but the walls themselves are made to match the frame size you order.' },
      { q: 'Is the build quality the same across sizes?', a: 'Yes. All three use the same heavy-duty aluminum hex frame with telescopic legs and the same 600D polyester top with dye-sublimated printing.' }
    ],
    title: '10x10 vs 10x15 vs 10x20 Custom Canopy Tents',
    excerpt:
      'A side-by-side comparison of the three custom canopy tent sizes — footprint, price, wall count and when each one makes sense.',
    tags: ['Buying Guide', 'Comparison'],
    seo: {
      title: '10x10 vs 10x15 vs 10x20 Canopy Tents',
      description:
        'Compare 10x10, 10x15 and 10x20 custom canopy tents — footprint, price (top only vs complete set), walls and best use. Apex dye-sublimation, US & Canada.'
    },
    coverUrl: '/images/showcase/canopy-harbor-realty.webp',
    publishedAt: '2026-08-02T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p>All three Apex canopies are the same commercial-grade, dye-sublimated tent on a heavy-duty aluminum hex frame. They differ in <strong>footprint, price and how much branding surface</strong> you get. Here's the side-by-side.</p>

<h2>At a glance</h2>
<table>
  <thead><tr><th>&nbsp;</th><th>10×10</th><th>10×15</th><th>10×20</th></tr></thead>
  <tbody>
    <tr><td>Footprint</td><td>100 sq ft</td><td>150 sq ft</td><td>200 sq ft</td></tr>
    <tr><td>Complete set (from)</td><td>$835</td><td>$1,375</td><td>$1,635</td></tr>
    <tr><td>Printed top only (from)</td><td>$510</td><td>$545</td><td>$915</td></tr>
    <tr><td>Wall price (each)</td><td>$275</td><td>$365</td><td>$365</td></tr>
    <tr><td>Best for</td><td>Single vendor booth</td><td>More room to work</td><td>Double booth</td></tr>
  </tbody>
</table>
<p>Prices are per unit and drop at 3+. "Complete set" = printed top + aluminum frame + carry bag; "printed top only" is the fabric top for a frame you already own.</p>

<h2>10×10 — the standard booth</h2>
<p>The size most events allocate by default. Fits one 6 ft table and two people, sets up in minutes, and packs down small. If you're new or unsure, this is the one.</p>

<h2>10×15 — more room to work</h2>
<p>Half again the width of a 10×10 — space for a second table, a product display, or two staff working without crowding. A good middle ground when a 10×10 feels tight but a double booth is overkill.</p>

<h2>10×20 — a double booth</h2>
<p>Effectively two booths under one roof, and the widest single-canopy span most shows allow. Ideal for a full display wall, a queue that needs shade, or sharing the space with a partner.</p>

<h2>Walls scale with size</h2>
<p>Walls are priced per wall and you can combine <strong>up to three total</strong> (full or half, same price), so a larger tent also gives you more branding surface. See <a href="/blog/custom-canopy-tent-wall-options-explained">wall options</a>.</p>

<h2>Which should you pick?</h2>
<ul>
  <li>Unsure, or tight on space → <strong>10×10</strong>.</li>
  <li>Need a second table or a display → <strong>10×15</strong>.</li>
  <li>Want maximum shade, branding and a double footprint → <strong>10×20</strong>.</li>
</ul>
<p>If the vendor packet does not spell out the footprint, <a href="/blog/how-to-choose-canopy-tent-size">how to choose a canopy tent size</a> starts from the space you are given, the tables, and how many people work the stand.</p>
<p>When the packet does say 15 feet across, the <a href="/sizes/10x15">10×15 size guide</a> is the page for the rectangle, the leg count and the ballast, not this comparison. Frame, fabric, walls and the budget sit in the <a href="/blog/custom-canopy-tent-buying-guide">canopy buying guide</a>. A lakefront pitch outside McCormick Place is a different URL again: <a href="/custom-canopy-tents-chicago">custom canopy tents in Chicago</a>.</p>
<p>The per-tent price is lower once the order reaches three units of any of these sizes.</p>

<h3>Frequently asked questions</h3>
<p><strong>Is the 10×15 worth it over a 10×10?</strong> If you run two tables or two staff, yes — the extra 50 sq ft removes the crowding without jumping to a full double booth.</p>
<p><strong>Can I buy just the printed top?</strong> Yes, on any size, if you already own a compatible frame. See <a href="/blog/trade-show-display-cost">pricing</a>.</p>
<p><strong>Are all three the same fabric and frame?</strong> Yes — dye-sublimated 600D polyester on a heavy-duty aluminum hex frame; only the size changes.</p>

<p>Build yours: <a href="/products/canopy-tent-10x10">10×10</a>, <a href="/products/canopy-tent-10x15">10×15</a> or <a href="/products/canopy-tent-10x20">10×20</a>. Not sure? <a href="/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents">What size should I buy?</a></p>
`
  },
  {
    slug: 'custom-canopy-tent-wall-options-explained',
    faqs: [
      { q: 'How many walls can I add to a canopy tent?', a: 'Up to three in total, in any mix of full and half height. The fourth side stays open, which is what keeps the booth accessible from the aisle.' },
      { q: 'What is the difference between a full wall and a half wall?', a: 'A full wall runs floor to roof and closes the side completely — useful for storage, weather or a printed backdrop. A half wall runs to about counter height, giving you a branded barrier that still lets people see and talk across it.' },
      { q: 'Which wall setup is most popular?', a: 'One full back wall plus two half walls at the sides. It gives a branded backdrop for photos, a counter line on both sides and an open front.' },
      { q: 'Should I use walls in windy conditions?', a: 'Be careful. Walls catch wind and turn the canopy into a sail, so in gusty conditions drop them and rely on the roof, with weights on every leg.' }
    ],
    title: 'Custom Canopy Tent Wall Options Explained',
    excerpt:
      'Full walls, half walls, back and side walls — what each does, what they cost, and the one rule that governs how many you can add.',
    tags: ['Guide', 'Walls'],
    seo: {
      title: 'Canopy Tent Wall Options Explained',
      description:
        'Full walls vs half walls, back and side walls for a custom canopy tent — what each does, per-size pricing, popular setups, and the 3-walls-total rule.'
    },
    coverUrl: '/images/showcase/canopy-nova-tech.webp',
    publishedAt: '2026-08-03T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p>A canopy top gives you shade and overhead branding. <strong>Walls</strong> do three more things: block wind and sun, add privacy and security, and give you a large printed backdrop right at eye level. Here's how they work.</p>

<h2>Full walls vs half walls</h2>
<ul>
  <li><strong>Full wall</strong> — floor-to-frame coverage. Maximum branding surface and the best choice for a back wall, weather protection or an enclosed booth.</li>
  <li><strong>Half wall</strong> — waist height. Defines the booth and adds a branded band without closing it off — ideal for counter service, sampling and open, welcoming layouts.</li>
</ul>
<p>Both cost the <strong>same per wall</strong>, so choose by function, not price.</p>

<h2>The one rule: up to 3 printed walls total</h2>
<p>A pop-up canopy has three coverable sides plus an open front, so you can add <strong>up to 3 printed walls total — in any combination of full-height and half-height</strong>. For example: one full back wall + two half side walls, or three full walls for a fully enclosed space. It is three walls total, not three of each.</p>

<h2>What walls cost</h2>
<table>
  <thead><tr><th>Size</th><th>Per wall (full or half)</th></tr></thead>
  <tbody>
    <tr><td>10×10</td><td>$275</td></tr>
    <tr><td>10×15</td><td>$365</td></tr>
    <tr><td>10×20</td><td>$365</td></tr>
  </tbody>
</table>

<h2>Popular setups</h2>
<ul>
  <li><strong>1 full back wall</strong> — the classic branded backdrop; keeps the booth open and inviting.</li>
  <li><strong>Back + 1 side</strong> — wind protection from one direction and a tidy corner booth.</li>
  <li><strong>1 back + 2 half sides</strong> — branding on three sides while staff can still serve over the half walls.</li>
  <li><strong>3 full walls</strong> — an enclosed, photo-ready, weather-tight space for cash handling or product security.</li>
</ul>

<h2>Weather and branding considerations</h2>
<p>Walls catch wind, so always run weights or sandbags on every leg when walls are up — most venues require them. For branding, remember the <strong>valance</strong> (the hanging skirt on the roof) is prime eye-level space too; walls and valance together give you a wraparound brand presence.</p>

<h3>Frequently asked questions</h3>
<p><strong>Can I add 3 full walls and 3 half walls?</strong> No — it's 3 walls total in any full/half mix. A tent has three coverable sides.</p>
<p><strong>Do full and half walls cost the same?</strong> Yes, per wall, so pick by function.</p>
<p><strong>Can I add walls later?</strong> It's easiest to order them with the tent so the print matches, but walls attach with hook-and-loop to a standard frame.</p>

<p>Add walls when you <a href="/products/canopy-tent-10x10">build your canopy</a>, or see <a href="/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents">what size to buy</a>.</p>
<p>Walls are one line on a larger order. The <a href="/blog/custom-canopy-tent-buying-guide">canopy buying guide</a> lines that up with the aluminum hex frame, the 600D top and the weight plan. Where lake wind makes those panels a sail, <a href="/custom-canopy-tents-chicago">custom canopy tents in Chicago</a> is the city page.</p>
`
  },
  {
    slug: 'how-to-prepare-artwork-for-a-custom-canopy-tent',
    faqs: [
      { q: 'What file format should I send?', a: 'A vector file (PDF, AI, EPS) is ideal because it scales without losing sharpness. High-resolution raster files work too, provided the resolution holds up at the finished print size.' },
      { q: 'What if I do not have a print-ready file?', a: 'Send what you have. Every order includes a free artwork proof, and our team will tell you before anything prints whether the file will hold up at full size or needs rework.' },
      { q: 'Why do logos need to stay away from the edges?', a: 'Because the fabric wraps the frame and seams fall in predictable places. Keeping logos and text inside the safe zone stops them being distorted at a fold or cut off at a seam.' },
      { q: 'Will the colours match my other printed material?', a: 'Dye sublimation is consistent between runs, but fabric and vinyl reproduce colour differently by nature. If exact matching matters, order your booth pieces together and check them on the same proof.' }
    ],
    title: 'How to Prepare Canopy Tent Artwork',
    excerpt:
      'File types, resolution, color and layout tips so your custom canopy tent prints sharp — plus what to do if your artwork is not ready.',
    tags: ['Guide', 'Artwork'],
    seo: {
      title: 'How to Prepare Canopy Tent Artwork',
      description:
        'Prepare print-ready artwork for a custom canopy tent — file formats, resolution/DPI, CMYK color, bleed and safe zones, plus the free proof and design service.'
    },
    coverUrl: '/images/showcase/canopy-harbor-realty.webp',
    publishedAt: '2026-08-04T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p class="answer-block"><strong>Short answer:</strong> Send vector art (PDF, AI or EPS) or the highest-resolution PNG/JPG you have, in full color and sized to the product, keeping important text away from seams and edges. Not print-ready? Add Apex's design service — and always check the free proof carefully before you approve it.</p>
<p>Dye sublimation prints edge to edge in full color, so a canopy is only as sharp as the file you send. A few minutes getting the artwork right saves a reprint — here's what matters.</p>

<h2>Get the file format right</h2>
<ul>
  <li><strong>Vector (best):</strong> print-ready PDF, AI or EPS. Vectors scale to tent size with zero loss — ideal for logos, text and solid shapes.</li>
  <li><strong>Raster (works):</strong> high-resolution PNG or TIFF. Supply the largest, highest-quality version you have.</li>
</ul>

<h2>Resolution and scale</h2>
<p>Because a canopy is large, low-resolution images look soft when blown up. Aim for at least <strong>150 DPI at full size</strong> for raster art. If you only have a small logo, send the vector — never upscale a tiny JPG and hope.</p>

<h2>Color</h2>
<p>Design in <strong>CMYK</strong> where you can, so on-screen color matches the print. Dye sublimation reproduces solid brand colors, gradients, photos and full-bleed backgrounds well. If exact brand-color matching matters, tell us in your order notes and we'll confirm it on the proof.</p>

<h2>Bleed, safe zones and seams</h2>
<ul>
  <li>Extend backgrounds to <strong>full bleed</strong> — past the trim edge — so there are no white slivers.</li>
  <li>Keep logos and key text <strong>centered and away from edges and seams</strong>.</li>
  <li>Remember the <strong>valance</strong> (the hanging skirt) is prime eye-level space — put your business name or tagline there.</li>
</ul>

<h2>Where you can print</h2>
<p>A canopy has several printable surfaces — the top (peak panels), the valance, and full or half walls, each its own surface. Decide how much to print before you design; see <a href="/blog/print-coverage-explained">print coverage explained</a>.</p>

<h2>Common mistakes to avoid</h2>
<ul>
  <li>Low-resolution logos pulled from a website.</li>
  <li>Text too close to seams or the valance fold.</li>
  <li>RGB files with neon colors that can't be printed exactly.</li>
  <li>Busy backgrounds that bury the logo from a distance — high contrast reads across a lot.</li>
</ul>

<h2>No print-ready file? Two options</h2>
<ol>
  <li><strong>Upload what you have</strong> — we review it and flag any issues on the free proof.</li>
  <li><strong>Add our design service (+$35)</strong> — our team builds the artwork from your logo and direction.</li>
</ol>
<p>Either way, <strong>nothing prints until you approve the proof</strong>.</p>

<h3>Frequently asked questions</h3>
<p><strong>What file format is best?</strong> Vector (PDF/AI/EPS). High-resolution PNG/TIFF also works.</p>
<p><strong>Will my colors print exactly?</strong> Close — design in CMYK and flag critical brand colors in your notes; we confirm on the proof.</p>
<p><strong>What if I don't have a designer?</strong> Add the $35 design service and we'll create the artwork for you.</p>

<p><a href="/products/canopy-tent-10x10">Configure your canopy and upload artwork →</a> or read <a href="/blog/print-coverage-explained">print coverage explained</a>.</p>
<p>Artwork is the last step, not the first. Size, frame, walls and budget are gathered in the <a href="/blog/custom-canopy-tent-buying-guide">canopy buying guide</a> so the file you upload matches the tent you actually ordered.</p>
`
  },
  {
    slug: 'print-coverage-explained',
    faqs: [
      { q: 'What does full-bleed printing mean on a canopy?', a: 'The graphic runs edge to edge across the printable surface with no unprinted border. Dye sublimation bonds the ink into the fabric, so the colour goes right to the seam rather than stopping short of it.' },
      { q: 'Do I have to print every surface?', a: 'No. Many exhibitors print the canopy top and one back wall, and leave the side walls plain or skip them entirely. Coverage is a budget and design decision, not a technical requirement.' },
      { q: 'Which surface matters most if I only print one?', a: 'The roof valance if you are seen from a distance in a market row, or the back wall if people mostly see you head-on from the aisle. Think about the angle your visitors actually approach from.' },
      { q: 'Will the print fade outdoors?', a: 'Dye sublimation bonds the ink into the fibre rather than laying it on top, which is why it resists cracking, peeling and fading through repeated outdoor use far better than a surface print.' }
    ],
    title: 'Canopy Print Coverage Explained: Top, Valance, Walls & Inside',
    excerpt:
      'What "print coverage" means on a custom canopy — the top, valance, walls and inside — and what to print where for the most impact.',
    tags: ['Guide', 'Printing'],
    seo: {
      title: 'Canopy Print Coverage Explained',
      description:
        'Understand canopy print coverage — the top, valance, walls and inside underside — and what to print on each surface for maximum branding.'
    },
    coverUrl: '/images/showcase/canopy-nova-tech.webp',
    publishedAt: '2026-08-05T12:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p>"Print coverage" simply means <strong>how much of the canopy carries your artwork</strong>. A canopy is not one surface — it's several, and each does a different job. Knowing what to print where gets you the most branding for your budget.</p>

<h2>The printable surfaces</h2>
<ul>
  <li><strong>Canopy top (peak panels)</strong> — the roof. Seen from a distance and in overhead photos. Great for a logo or a bold pattern.</li>
  <li><strong>Valance</strong> — the hanging skirt around the roof edge, right at eye level as people walk by. The single most valuable spot for your <strong>business name or tagline</strong>.</li>
  <li><strong>Walls (full or half)</strong> — the biggest continuous surfaces. Ideal for large graphics, product shots, QR codes and calls to action.</li>
  <li><strong>Inside / underside</strong> — the ceiling seen by anyone standing under the tent. A "wow" surface for a pattern, brand color or message that surrounds the customer.</li>
</ul>

<h2>What to print where</h2>
<table>
  <thead><tr><th>Surface</th><th>Best used for</th></tr></thead>
  <tbody>
    <tr><td>Valance</td><td>Business name + tagline (eye-level, read first)</td></tr>
    <tr><td>Top</td><td>Logo or pattern (distance + overhead photos)</td></tr>
    <tr><td>Walls</td><td>Big graphics, product imagery, offers, QR codes</td></tr>
    <tr><td>Inside</td><td>Immersive brand color or pattern overhead</td></tr>
  </tbody>
</table>

<h2>It's all full-bleed dye sublimation</h2>
<p>Every surface prints edge to edge in full color, with the ink bonded into the fabric — so it won't crack, peel or fade in the sun. There's no upcharge for "more colors"; coverage is about how many <em>surfaces</em> you print, not how complex the art is.</p>

<h2>How much coverage do you need?</h2>
<ul>
  <li><strong>Budget / essentials:</strong> valance + top. You're named at eye level and visible from a distance.</li>
  <li><strong>Most vendors:</strong> add a <strong>printed back wall</strong> — a full-height branded backdrop behind your table.</li>
  <li><strong>Maximum impact:</strong> top, valance, walls and the inside underside for a fully wrapped, photo-ready booth.</li>
</ul>

<h2>An example</h2>
<p>A realtor kept the top and valance to their logo and name, printed a full back wall with listings and a QR code, and left the inside a clean brand navy. From the aisle you read the name; at the table you scan the code; in photos the whole booth is on-brand.</p>

<h3>Frequently asked questions</h3>
<p><strong>Do more colors cost more?</strong> No — dye sublimation is full color by default. Cost scales with size and the number of surfaces/walls, not color count.</p>
<p><strong>What's the most important surface?</strong> The valance — it sits at eye level and is read first. Put your name there.</p>
<p><strong>Can I print the inside of the roof?</strong> Yes — the underside is a great surface for an immersive pattern or brand color.</p>

<p>Choose your coverage when you <a href="/products/canopy-tent-10x10">build your canopy</a>, and see <a href="/blog/how-to-prepare-artwork-for-a-custom-canopy-tent">how to prepare artwork</a>.</p>
<p>How many of those surfaces you can afford is a buying question. The <a href="/blog/custom-canopy-tent-buying-guide">canopy buying guide</a> keeps it next to the rate card, the three footprints and the ballast.</p>
`
  },
  {
    slug: 'feather-angled-vs-convex-vs-teardrop-flags',
    title: 'Feather Angled vs Convex vs Teardrop Flags',
    excerpt:
      'Compare the three Apex flag shapes — top profile, heights, wind behaviour, base options and price — to pick the right advertising flag.',
    tags: ['Buying Guide', 'Comparison', 'Flags'],
    seo: {
      title: 'Feather Angled vs Convex vs Teardrop Flags',
      description:
        'Compare Apex feather angled, feather convex and teardrop flags — shape, heights (7–14 ft), wind behaviour, bases and instant pricing from $140.'
    },
    coverUrl: '/images/flags/feather_angled_flag_taco_vista_large_cross_base.webp',
    publishedAt: '2026-08-20T00:00:00.000Z',
    updatedAt: '2026-08-20T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> pick a <strong>feather angled</strong> flag for maximum height and motion, a <strong>feather convex</strong> flag for the same feather look with a smoother curved top, and a <strong>teardrop</strong> flag when you want the shape that holds tightest in wind. All three are custom printed by dye sublimation, single or double sided, and start at <strong>$140</strong> with instant online pricing.</p>

<h2>At a glance</h2>
<table>
  <thead><tr><th>&nbsp;</th><th>Feather Angled</th><th>Feather Convex</th><th>Teardrop</th></tr></thead>
  <tbody>
    <tr><td>Top profile</td><td>Angled, pointed tip</td><td>Curved convex top</td><td>Rounded teardrop</td></tr>
    <tr><td>Heights</td><td>9, 10.5, 14 ft</td><td>9, 10.5, 14 ft</td><td>7, 9, 11.2 ft</td></tr>
    <tr><td>Wind behaviour</td><td>Tall, flies and flutters</td><td>Flies, cleaner top edge</td><td>Holds its shape best</td></tr>
    <tr><td>Print</td><td>Dye-sub, 1 or 2 sided</td><td>Dye-sub, 1 or 2 sided</td><td>Dye-sub, 1 or 2 sided</td></tr>
    <tr><td>Base</td><td colspan="3">Ground spike included · cross base +$31 · metal plate base +$35 · water bag +$20</td></tr>
    <tr><td>From</td><td>$140</td><td>$140</td><td>$140</td></tr>
  </tbody>
</table>
<p>Every flag includes a flexible pole and a carry bag; choose the base for your surface — spike for grass, cross or plate for hard floors, or a water bag for ballast outdoors.</p>

<h2>Feather Angled — height and motion</h2>
<p>The classic feather with an angled, pointed tip. It reads as the tallest profile and moves the most in a breeze, so it catches attention from across a lot — the popular pick for event entrances and roadside promotion.</p>

<h2>Feather Convex — a smoother curved top</h2>
<p>The same feather family, but the top edge curves over in a smooth convex arc instead of tapering to a point. It keeps the height and flutter of a feather flag with a slightly more contained, premium-looking outline.</p>

<h2>Teardrop — the most stable in wind</h2>
<p>A rounded teardrop profile bowed tight onto its pole. Because the fabric is held on more sides, it keeps its shape and flaps less in wind — the pick for exposed, windy spots. Teardrops come in 7, 9 and 11.2 ft.</p>

<h2>Which should you pick?</h2>
<ul>
  <li>Maximum height and eye-catching motion → <strong>Feather Angled</strong>.</li>
  <li>The feather look with a smoother, curved top → <strong>Feather Convex</strong>.</li>
  <li>Windy or exposed location, or you want the shape to stay readable → <strong>Teardrop</strong>.</li>
</ul>

<h2>What's included and how it's priced</h2>
<p>All flag shapes are instant-priced online: choose height, single or double sided, and base, upload your artwork (or add our design service), and the price updates live from $140. Every order includes a free artwork proof before printing.</p>

<p>Build yours: <a href="/products/feather-angled-flag">Feather Angled Flag</a>, <a href="/products/feather-convex-flag">Feather Convex Flag</a> or <a href="/products/teardrop-flag">Teardrop Flag</a>. See the whole range on the <a href="/flags">flags page</a>.</p>
`,
    faqs: [
      { q: 'Which flag is best for windy locations?', a: 'The teardrop. Its fabric is held on more sides, so it keeps its shape and flaps less than a feather flag in wind.' },
      { q: "What's the difference between angled and convex feather flags?", a: 'The angled flag tapers to a pointed tip at the top; the convex flag has a smooth curved top edge. Both are the same feather family and the same heights (9, 10.5 and 14 ft).' },
      { q: 'Can any flag be printed on both sides?', a: 'Yes — every shape is available single or double sided in full-color dye sublimation.' },
      { q: 'What base do I need?', a: 'A ground spike is included for grass. For hard surfaces choose a cross base (+$31) or a metal plate base (+$35). A water bag (+$20) adds ballast outdoors where a spike will not go in — fill it on site, empty it before transport.' },
      { q: 'How much do custom flags cost?', a: 'Flags start at $140 with instant online pricing; the price updates as you choose height, sides and base.' }
    ]
  },
  {
    slug: 'seg-modular-kit-a-vs-b-vs-c',
    title: 'SEG Modular Kit A vs B vs C',
    excerpt:
      'Compare the three Apex SEG modular lightbox booth kits — layout, structure, widths, counter and what each is best for.',
    tags: ['Buying Guide', 'Comparison', 'SEG'],
    seo: {
      title: 'SEG Modular Kit A vs B vs C',
      description:
        'Compare Apex SEG modular lightbox booth kits A, B and C — layout, backlit structure, 10–20 ft widths, counter and best use. Quoted per order.'
    },
    coverUrl: '/images/seg-kits/apex-seg-modular-kit-a-main.jpeg',
    publishedAt: '2026-08-20T00:00:00.000Z',
    updatedAt: '2026-08-20T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> <strong>Kit A</strong> is a straight backlit backwall with an overhead archway and a reception counter; <strong>Kit B</strong> adds a side privacy wall for a semi-enclosed space; <strong>Kit C</strong> uses two angled backlit walls for a more dynamic, open layout. All three are illuminated SEG (silicone-edge graphic) lightbox kits with replaceable graphics and a counter, and are <strong>quoted per order</strong>.</p>

<h2>At a glance</h2>
<table>
  <thead><tr><th>&nbsp;</th><th>Kit A</th><th>Kit B</th><th>Kit C</th></tr></thead>
  <tbody>
    <tr><td>Layout</td><td>Straight backwall</td><td>Backwall + side wall</td><td>Two angled walls</td></tr>
    <tr><td>Overhead archway</td><td>Yes</td><td>Yes</td><td>—</td></tr>
    <tr><td>Side privacy wall</td><td>—</td><td>Yes</td><td>Angled walls</td></tr>
    <tr><td>Counter</td><td>Reception counter</td><td>Display counter</td><td>Display counter</td></tr>
    <tr><td>Lighting</td><td colspan="3">Backlit SEG (silicone-edge) fabric graphics, replaceable</td></tr>
    <tr><td>Widths</td><td>10–20 ft</td><td>10–20 ft</td><td>10–20 ft (fewer size options)</td></tr>
    <tr><td>Pricing</td><td colspan="3">Quoted per order</td></tr>
  </tbody>
</table>

<h2>Kit A — classic backlit backwall</h2>
<p>A straight illuminated SEG backwall with an overhead archway and a reception counter. The clean, symmetrical layout that suits most booths and puts your brand on a large backlit surface.</p>

<h2>Kit B — add a semi-private corner</h2>
<p>The straight-backwall layout plus a side privacy wall, which closes off one side for a semi-private space to talk, demo or store gear. Includes a display counter.</p>

<h2>Kit C — angled, open presence</h2>
<p>Two angled backlit walls in place of a single straight backwall, for a more dynamic footprint that reads from multiple aisles. Includes a display counter. Kit C is offered in fewer size options than A and B.</p>

<h2>Which should you pick?</h2>
<ul>
  <li>A straightforward, large backlit backwall → <strong>Kit A</strong>.</li>
  <li>You want a semi-private meeting or demo corner → <strong>Kit B</strong>.</li>
  <li>You want an angled, open layout that catches multiple aisles → <strong>Kit C</strong>.</li>
</ul>

<h2>What's included and how it's priced</h2>
<p>Each kit is a snap-fit aluminum SEG frame with backlit fabric graphics, a counter and a transport bag; the graphics push into the frame and are replaceable, so you can reprint without rebuying the frame. Because size, backlighting and configuration vary, the kits are <strong>quoted per order</strong> rather than instant-priced — send your size and artwork for pricing and a free proof.</p>

<p>See each kit: <a href="/products/seg-modular-trade-show-kit-a">SEG Modular Kit A</a>, <a href="/products/seg-modular-trade-show-kit-b">SEG Modular Kit B</a> or <a href="/products/seg-modular-trade-show-kit-c">SEG Modular Kit C</a>, or read more about <a href="/seg-displays">SEG displays</a>.</p>
`,
    faqs: [
      { q: 'Are all three SEG kits backlit?', a: 'Yes. All three use backlit SEG (silicone-edge graphic) fabric panels for an illuminated lightbox finish.' },
      { q: "What's the main difference between the kits?", a: 'Kit A is a straight backwall with an overhead archway and a reception counter; Kit B adds a side privacy wall; Kit C uses two angled backlit walls. All three include a counter.' },
      { q: 'Can the graphics be replaced?', a: 'Yes — the SEG fabric graphics push into the frame and are replaceable, so you keep the frame and reprint the graphic when your branding changes.' },
      { q: 'How are the kits priced?', a: 'The SEG modular kits are quoted per order by size and configuration. Request a quote with your size and artwork for pricing and a free proof.' }
    ]
  },
  {
    slug: 'trade-show-display-setup-and-care-guide',
    title: 'Trade Show Display Setup & Care Guide',
    excerpt:
      'How to set up, pack down, clean and store trade show displays — canopies, banner stands, backdrops and table covers — so they look sharp show after show.',
    tags: ['Setup & Care', 'Guide'],
    seo: {
      title: 'Trade Show Display Setup & Care Guide',
      description:
        'Step-by-step setup, teardown, cleaning and storage for canopies, banner stands, backdrops and table covers — keep your displays looking new for years.'
    },
    coverUrl: '/images/showcase/canopy-harbor-realty.webp',
    publishedAt: '2026-08-21T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> most trade show displays set up tool-free in minutes, but they last far longer when you weight them properly, pack them down clean and dry, and store graphics rolled rather than folded. This guide walks through setup, teardown, cleaning and storage for each display type so your booth looks sharp show after show.</p>

<h2>Before you leave for the show</h2>
<p>A little preparation prevents most on-site problems. When your order arrives, open every box and check the contents against the packing list while there is still time to fix anything. If you have never assembled the display, do a full dry run at the office or at home — it is far easier to learn the frame in a quiet room than on a crowded show floor during move-in.</p>
<ul>
  <li>Confirm you received the frame, graphic, and any bases, feet, weights or carry bags.</li>
  <li>Do a practice setup and teardown so the real thing takes minutes, not stress.</li>
  <li>Note which case or bag each part lives in, so repacking is obvious.</li>
  <li>Charge or pack any lighting and bring spare zip ties and gaffer tape — the universal booth repair kit.</li>
</ul>
<p>Because every Apex order prints only after you approve a free artwork proof, what arrives is what you signed off — so pre-show checking is about hardware and logistics, not surprises in the print.</p>

<h2>Setting up a canopy tent</h2>
<p>Pop-up canopies use an accordion frame that expands in minutes. Spread the frame partway, seat the printed top over it before locking it fully open, then extend the legs to height. Work with a second person where you can — it is quicker and easier on the fabric.</p>
<p>The single most important step outdoors is weight. On the hard surfaces typical of parking lots, plazas and convention aprons you cannot use ground stakes, so add a weight bag to every leg. Wind is the number-one cause of canopy damage, and a gust under an unweighted top can lift the whole frame. If you have printed walls, a back wall plus side walls also cut the wind load while adding branding.</p>
<p>To pack down, reverse the process: collapse the legs, lift the top off (don’t drag it), fold the frame, and return the graphic to its bag. Never pack a wet top — see storage below.</p>

<h2>Setting up banner stands</h2>
<p>Retractable banner stands are the fastest display to deploy: unfold the base foot, pull the graphic up by the top rail, and slot in the support pole. The critical habit is on teardown — <strong>retract the graphic slowly and under control</strong>. Letting it snap back into the base is the most common way retractable banners get creased or jammed. Guide it down with one hand.</p>
<p>X-stand banners hook a grommeted graphic onto a lightweight X-frame; check the tension is even on all four corners so the print sits flat. Tabletop banners work the same way at a smaller scale for counters and reception desks.</p>

<h2>Setting up backdrops and table covers</h2>
<p>Step & repeat and tension-fabric backdrops assemble from a tube or extrusion frame that snaps together, then the fabric graphic slips or zips over it. Build the frame fully before fitting the graphic so the fabric ends up evenly tensioned and wrinkle-free. Adjustable frames let you dial the exact width — set it before you stretch the graphic on.</p>
<p>Table covers simply drape (pleated) or stretch (fitted) over a standard table; smooth the top and align the front panel so your logo sits centered and straight. Fitted stretch covers should be pulled down evenly on all sides for a tight, modern look.</p>

<h2>During the show</h2>
<p>Keep weight bags on outdoor canopy legs for the whole event, not just setup — afternoon wind can arrive fast. Do a quick daily walk-around: straighten table covers, re-tension any fabric that has relaxed, and wipe down surfaces at eye level where visitors notice smudges. Small touch-ups keep the booth looking intentional through a multi-day show.</p>

<h2>Packing down and cleaning</h2>
<p>The golden rule is simple: <strong>pack down clean and dry</strong>. Sealing a damp canopy top or fabric graphic in its bag is how mildew and musty smells start. If it rained, or the fabric is even slightly damp, let it air-dry fully before it goes back in the case — at the venue if you can, or spread out at home that evening.</p>
<ul>
  <li><strong>Fabric graphics (dye-sublimated):</strong> spot-clean with a damp cloth and mild soap; let dry fully before storing. Many fabric table covers are machine washable on a gentle cycle — check the product page for the specific item.</li>
  <li><strong>Vinyl banners and canopy tops:</strong> wipe with a damp cloth; avoid harsh solvents that can dull the print.</li>
  <li><strong>Frames and hardware:</strong> wipe off dust and grit so joints keep moving smoothly; check for loose fittings.</li>
  <li><strong>Graphics storage:</strong> roll large graphics rather than folding them where possible — folds can leave creases, especially in vinyl. Retractable graphics stay rolled inside their base.</li>
</ul>

<h2>Storing displays between shows</h2>
<p>Store everything dry, out of direct sun, and away from extreme heat. Long spells in a hot car or attic can soften some materials over time, and constant UV will eventually fade any print left exposed — so keep displays in their cases when they are not in use. Stand retractable banners upright, lay backdrop frames flat, and keep weight bags empty and dry (fill them with water or sand on site, then empty and dry them before storage).</p>
<p>Because Apex graphics are dye-sublimated — the ink is bonded into the fabric rather than sitting on top — colors hold up well to repeated handling and outdoor use. And when your message or branding changes, most systems let you reprint just the graphic and reuse the frame, which is the most economical way to keep a booth current.</p>

<h2>When to replace a graphic vs the whole display</h2>
<p>If the frame is sound but the print is dated, damaged or off-brand, replace the graphic only — retractable cassettes, SEG fabrics, canopy tops and table covers are all replaceable while you keep the hardware. Replace the frame itself only if joints are bent or broken. This graphic-first approach keeps costs down and waste low across the life of the booth.</p>

<h2>Common setup mistakes to avoid</h2>
<p>A handful of avoidable errors account for most damaged displays and stressful move-ins. Watch for these:</p>
<ul>
  <li><strong>Skipping weights outdoors.</strong> An unweighted canopy is one gust away from damage or injury. Weight every leg, every time, on every outdoor setup.</li>
  <li><strong>Letting a retractable snap shut.</strong> Guide the graphic down by hand; a fast retract creases the print and can jam the mechanism.</li>
  <li><strong>Packing away damp.</strong> Trapped moisture causes mildew and odour. Dry fabric and canopy tops fully before they go in the case.</li>
  <li><strong>Folding vinyl graphics.</strong> Roll where you can — sharp folds leave visible creases that are hard to remove.</li>
  <li><strong>Fitting the graphic before the frame is fully built.</strong> On backdrops, build and lock the frame first so the fabric ends up evenly tensioned and wrinkle-free.</li>
  <li><strong>No dry run.</strong> First-time assembly on the show floor wastes move-in time; practise once beforehand.</li>
  <li><strong>Forgetting the repair kit.</strong> Spare zip ties, gaffer tape and a multi-tool solve most on-site surprises.</li>
</ul>

<h2>Matching your setup to the venue and weather</h2>
<p>The same display asks for different handling depending on where you set it up. A few situational adjustments keep it looking sharp and protect the hardware.</p>
<p><strong>Indoor convention halls.</strong> Large venues often use union labor and an official freight contractor, and shipping to the advance warehouse before move-in is usually smoother than delivering to the floor on setup morning. Portable displays — retractable banners, fabric backdrops and table covers — can travel as a case or tube and set up without a crew, which saves both time and material-handling cost.</p>
<p><strong>Hot, high-UV climates.</strong> In cities like Las Vegas, Phoenix and Miami, a printed canopy earns its keep as shade, dye-sublimated graphics resist fading under strong sun, and weights are non-negotiable on hot, hard surfaces. Give fabric a moment to relax and re-tension after it comes out of a hot vehicle.</p>
<p><strong>Windy or coastal venues.</strong> Bump up the weight on every canopy leg, keep side walls ready to cut wind load, and check tension on fabric graphics through the day as gusts work them loose.</p>
<p><strong>Cold-weather and winter shows.</strong> Protect graphics from snow, road salt and damp in transit, and let anything cold and slightly damp reach room temperature and dry before you seal it away. Dye-sublimated fabric re-hangs crisp once it warms up indoors.</p>

<h2>Recommended products</h2>
<ul>
  <li><a href="/custom-canopies">Custom canopy tents</a> — with weight bags for any outdoor setup.</li>
  <li><a href="/banner-stands">Retractable &amp; X-stand banner stands</a> — replaceable graphics, tool-free setup.</li>
  <li><a href="/backdrops">Step &amp; repeat backdrops</a> — adjustable frames with re-tensionable fabric.</li>
  <li><a href="/table-covers">Table covers</a> — machine-washable fitted and pleated options.</li>
</ul>
<p>New to buying? Start with <a href="/blog/trade-show-display-cost">what a display costs</a> and the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a>.</p>
<p>Outdoor care in a windy city starts before setup day. <a href="/custom-canopy-tents-chicago">Custom canopy tents in Chicago</a> is where that shows up as a buying page, and <a href="/custom-banners-los-angeles">custom banners in Los Angeles</a> is the matching page when the graphic is a banner rather than a tent.</p>
`,
    faqs: [
      { q: 'How do I keep a canopy tent from blowing away?', a: 'Always put a weight bag on every leg for outdoor use — on hard surfaces you can’t use stakes, and wind is the main cause of canopy damage. Adding printed walls also reduces wind load.' },
      { q: 'What’s the most common way banner stands get damaged?', a: 'Letting a retractable graphic snap back into the base. Always retract it slowly and under control with one hand to avoid creases and jams.' },
      { q: 'Can I machine wash a fabric table cover?', a: 'Many fitted fabric table covers are machine washable on a gentle cycle — check the specific product page. Dye-sublimated fabric handles washing well; let it dry fully before storing.' },
      { q: 'Should I fold or roll my graphics for storage?', a: 'Roll large graphics where possible rather than folding them, since folds can leave creases (especially in vinyl). Retractable graphics stay rolled inside their base.' },
      { q: 'How do I stop my display smelling musty?', a: 'Never pack it away damp. If it got wet, air-dry the fabric or canopy top completely before sealing it in its case — trapped moisture causes mildew and odour.' },
      { q: 'Do I have to replace the whole display when my branding changes?', a: 'Usually no. Retractable stands, SEG backdrops, canopy tops and table covers can take a new graphic while you keep the frame. That is the cheaper way to refresh a booth.' }
    ]
  },
  {
    slug: 'trade-show-booth-design-guide',
    title: 'Trade Show Booth Design: Layout & Branding',
    excerpt:
      'How to design a trade show booth that stops traffic — focal point, layout and flow, branding hierarchy, height, lighting and color, for both 10×10 and larger spaces.',
    tags: ['Booth Design', 'Guide'],
    seo: {
      title: 'Trade Show Booth Design: Layout & Branding',
      description:
        'Design a booth that gets noticed: build a focal point, plan traffic flow, use a branding hierarchy, and get height, lighting and color right.'
    },
    coverUrl: '/images/showcase/backdrop-oakwood.webp',
    publishedAt: '2026-08-21T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> a booth that gets noticed does three things well — it reads in three seconds from across the aisle, it pulls people in with an open, easy-to-enter layout, and it uses a clear branding hierarchy so the eye lands on your message first. Get those right and even a 10×10 space can out-perform a larger, cluttered neighbor.</p>

<h2>Why booth design decides your show</h2>
<p>On a busy floor, attendees walk fast and scan constantly. Most decide whether to slow down at your booth in a couple of seconds, from ten or more feet away, before they read a single word of detail. That means design is not decoration — it is the difference between a booth people walk past and one they walk into. The goal of every design decision below is to win that first glance and then make it easy to engage.</p>

<h2>Start with one focal point (the three-second rule)</h2>
<p>The most common booth mistake is competing messages: a logo here, a tagline there, product shots everywhere, and nothing the eye can lock onto. Instead, choose <strong>one</strong> dominant element — usually a large backdrop with your name and a single clear value proposition — and let everything else support it. Ask a colleague to glance at a mock-up for three seconds and tell you what you do. If they can, your focal point works; if they hesitate, simplify.</p>
<p>A <a href="/backdrops">step &amp; repeat or fabric backdrop</a> is the natural home for this focal message because it sits at head height behind the booth and fills the sightline from the aisle. Keep the headline short, high-contrast and large enough to read from across the walkway. When that wall has to pack down for the next show, a <a href="/pop-up-displays">pop-up display</a> is the portable backwall.</p>

<h2>Plan layout and traffic flow</h2>
<p>People avoid booths that feel like a trap. An open, welcoming footprint — with a clear way in and room to stand without blocking the aisle — consistently outdraws a booth walled off behind a table. A few layout principles:</p>
<ul>
  <li><strong>Open the front.</strong> Pull tables to the side or back rather than barricading the entrance; leave an obvious entry point.</li>
  <li><strong>Create an aisle magnet.</strong> Put something eye-catching at the edge — a feather flag, a bright banner, or a demo — to stop traffic before it passes.</li>
  <li><strong>Give staff a place to stand that invites approach,</strong> not a barrier to stand behind.</li>
  <li><strong>Leave breathing room.</strong> Empty floor space reads as premium and lets people step in without feeling crowded.</li>
</ul>
<p>Corner and end-cap positions get traffic from more directions — design so your message reads from each open side, not just the back wall.</p>

<h2>Use a branding hierarchy</h2>
<p>Think of your booth in three layers, each with a job:</p>
<ul>
  <li><strong>The big message (backdrop):</strong> who you are and why to stop — read from the aisle.</li>
  <li><strong>Supporting messages (<a href="/banner-stands">banner stands</a>):</strong> two or three specifics — a product, an offer, a proof point — read as people approach.</li>
  <li><strong>Interaction layer (<a href="/table-covers">table cover</a>, demos, collateral):</strong> where conversations and hand-offs happen, read up close.</li>
</ul>
<p>When each layer carries the right amount of information for its viewing distance, the booth guides the eye naturally from "what is this?" to "tell me more" to "let's talk."</p>

<h2>Height, lighting and sightlines</h2>
<p>Height buys visibility. Tall elements — a backdrop, a feather flag, or a canopy for outdoor and sponsor space — lift your brand above the crowd so it is seen from farther away. Wherever rules allow, use vertical space rather than spreading everything at table height.</p>
<p>Lighting makes graphics pop and signals investment. Backlit SEG displays or simple spotlights on your backdrop lift color and draw the eye, especially in convention halls with flat overhead lighting. Even inexpensive clip lights on a banner or backdrop noticeably improve how a booth photographs and reads.</p>

<h2>Color and contrast</h2>
<p>Use your brand colors, but prioritize contrast for legibility: dark text on a light panel or light text on a dark panel reads far better at distance than mid-tone on mid-tone. Limit the palette — two or three colors plus a neutral usually beats a rainbow — and keep the headline text high-contrast. Dye-sublimated printing reproduces solid brand colors, gradients and photos cleanly, so you have room to be bold without losing sharpness.</p>

<h2>Designing a 10×10 booth</h2>
<p>A 10×10 rewards restraint. Anchor the back wall with a single-message backdrop, add one or two retractable banners for support, brand the table with a fitted cover, and keep the front open. Resist the urge to fill every inch — negative space and one strong focal point will out-perform a crowded stand every time. If you exhibit outdoors, a printed canopy extends the same branding to entrances and sponsor areas.</p>

<h2>Designing larger and double booths</h2>
<p>With a 10×20 or island space, use the extra room for flow and function, not just more graphics: create distinct zones (greeting, demo, meeting), keep clear pathways through the booth, and repeat your core message on multiple sides so it reads from every aisle. A larger footprint is a chance to let people spend time with you — design for dwell, not just impressions.</p>

<h2>Common booth-design mistakes</h2>
<ul>
  <li>Too many competing messages and no clear focal point.</li>
  <li>Tables barricading the front so the booth feels closed.</li>
  <li>Text too small or too low-contrast to read from the aisle.</li>
  <li>Everything at table height, with nothing using vertical space.</li>
  <li>No aisle magnet, so fast-moving traffic passes before noticing you.</li>
  <li>Cluttered floor with no room to step in and talk.</li>
</ul>

<h2>Design for your budget</h2>
<p>Good design is not the same as expensive design. If budget is tight, spend it where the eye lands first: a strong, well-designed backdrop does more than several smaller pieces, so prioritize that focal element and add supporting banners over time. Portable, reusable displays also stretch a budget across many shows — a fabric backdrop and retractable banners fold into a case, travel as luggage, and set up without paid labor, which keeps per-show costs low. On most of these systems a later campaign is a new graphic on the frame you already own, which costs less than buying the hardware again. Investing in one high-impact, reusable set almost always beats spending the same money on a booth that only works once.</p>

<h2>Test your design before you print</h2>
<p>The cheapest way to fix a booth is on screen, before anything is produced. Lay your design out at scale, step back, and run the three-second test: can someone tell what you do and why to stop, from across the room, in a glance? Check that headline text is large and high-contrast, that the focal message isn’t competing with clutter, and that logos and key words aren’t placed where a table or a person will block them. Every Apex order includes a free artwork proof, so you can confirm size, color, placement and spelling before it goes to production — use it. It’s far better to catch a too-small tagline or a low-contrast color on the proof than to discover it on the show floor.</p>

<h2>Bring your booth together</h2>
<p>Design the layers, then order them to match: a <a href="/backdrops">backdrop</a> for the big message, <a href="/banner-stands">banner stands</a> for support, a <a href="/table-covers">table cover</a> for the interaction zone, and a <a href="/custom-canopies">canopy</a> or <a href="/flags">flags</a> for outdoor visibility. Printing the whole set from one supplier keeps colors and branding consistent across every piece. See the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> to plan the rest, and the <a href="/blog/print-coverage-explained">print coverage guide</a> to get your artwork right.</p>
<p>A repeating-logo wall for a Chicago gala is <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a>. A hanging graphic for a Los Angeles hall or storefront is <a href="/custom-banners-los-angeles">custom banners in Los Angeles</a>.</p>
`,
    faqs: [
      { q: 'What makes a trade show booth stand out?', a: 'One clear focal point that reads in about three seconds from the aisle, an open and welcoming layout, height for visibility, good contrast and lighting, and a branding hierarchy that guides the eye from your headline to the details.' },
      { q: 'How do I design a 10×10 booth on a budget?', a: 'Keep it simple: a single-message backdrop, one or two retractable banners, a branded table cover, and an open front. Negative space plus one strong focal point beats a crowded booth.' },
      { q: 'Where should I put my main message?', a: 'On the backdrop at head height behind the booth, since that fills the sightline from the aisle. Keep the headline short, large and high-contrast.' },
      { q: 'Should I use lighting in my booth?', a: 'Yes where you can. Backlit displays or simple spotlights lift color and draw the eye under flat convention-hall lighting, and they make the booth photograph better.' },
      { q: 'How do I stop traffic that walks by quickly?', a: 'Add an aisle magnet at the edge of your space — a feather flag, a bright banner, or a live demo — so people notice and slow down before they pass.' },
      { q: 'How many colors should a booth use?', a: 'Usually two or three brand colors plus a neutral, prioritizing contrast so text reads at distance. A limited palette looks more professional than a busy, multi-color design.' }
    ]
  },
  {
    slug: 'banner-materials-explained',
    title: 'Banner Materials: Vinyl, Blockout, Mesh & Fabric',
    excerpt:
      'A plain-English guide to banner materials — 13oz vinyl, 18oz blockout, perforated mesh and 9oz fabric — with when to use each, plus hems, grommets and pole pockets.',
    tags: ['Printing Knowledge', 'Buying Guide'],
    seo: {
      title: 'Banner Materials: Vinyl, Blockout & Mesh',
      description:
        'Compare banner materials — 13oz vinyl, 18oz blockout, mesh and 9oz fabric — indoor vs outdoor, single vs double sided, finish and edge options.'
    },
    coverUrl: '/images/banners/13oz-vinyl-banner-burger-landscape.jpeg',
    publishedAt: '2026-08-21T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> pick <strong>13oz vinyl</strong> for everyday indoor/outdoor banners, <strong>18oz blockout</strong> when you need a true double-sided banner or maximum durability, <strong>mesh</strong> for fences and windy outdoor spots, and <strong>9oz wrinkle-free fabric</strong> for a premium, no-glare indoor look. This guide explains why, and how the finishing options change how you hang each one.</p>

<h2>What "oz" means on a banner</h2>
<p>Banner materials are described by weight per square yard — 13oz, 18oz, and so on. Heavier generally means thicker, tougher and more opaque, but also stiffer and pricier. The right weight is about the job, not just "more is better": a lightweight indoor banner and a heavy street banner have different needs. Below is how the common Apex banner materials compare and when each one is the right call.</p>

<h2>13oz scrim vinyl — the everyday workhorse</h2>
<p>Scrim vinyl is the most popular banner material for good reason: it is durable, weather-resistant, economical, and prints in vivid full color. A polyester scrim mesh sandwiched between vinyl layers gives it tear resistance, so it holds up to repeated indoor and outdoor use — storefronts, events, trade shows, promotions and step-and-repeat backdrops. For the majority of banners, <a href="/products/13oz-vinyl-banner">13oz vinyl</a> is the default choice.</p>
<p>Because standard vinyl is somewhat translucent, a single-sided 13oz banner can show a faint ghost of the print from behind. That is fine for a banner hung against a wall, but if it will be seen from both sides, look at blockout.</p>

<h2>18oz blockout — for double-sided and heavy duty</h2>
<p>Blockout vinyl has an <strong>opaque gray core</strong> layer that blocks light from passing through, so two different prints on opposite faces never bleed into each other. That makes <a href="/products/18oz-blockout-banner">18oz blockout</a> the right pick for true double-sided banners — hanging banners seen from both directions, street-pole banners, and any high-visibility spot where you want a crisp image on each side. It is also heavier and more tear-resistant than 13oz, so it suits long outdoor runs and demanding environments where durability matters most.</p>

<h2>Mesh — for wind and fences</h2>
<p>Perforated <a href="/products/mesh-banner">mesh vinyl</a> is riddled with tiny holes that let roughly a third of the wind pass straight through. That dramatically cuts the wind load that makes solid banners flap, strain their grommets and tear — which is exactly what you want on a fence line, scaffolding, a stadium rail or a building wrap. You trade a little color density for that airflow, but modern mesh still prints bold, readable graphics. If your banner lives outdoors in an exposed, windy location, mesh is usually the safest choice.</p>

<h2>9oz wrinkle-free fabric — the premium indoor look</h2>
<p>Fabric banners are dye-sublimated: the ink is bonded into a polyester fabric rather than sitting on a vinyl surface. The result is a rich, <strong>no-glare matte finish</strong> that photographs beautifully under lights — ideal for indoor branding, backdrops and photo walls where a vinyl sheen would reflect. <a href="/products/fabric-banner-9oz-wrinkle-free">9oz wrinkle-free fabric</a> also packs down and travels without creasing, and many fabric pieces are machine washable, so they stay presentable show after show. The trade-off is that fabric is less suited to harsh, wet outdoor use than vinyl.</p>

<h2>At a glance</h2>
<table>
  <thead><tr><th>Material</th><th>Best for</th><th>Indoor / outdoor</th><th>Double-sided</th><th>Finish</th></tr></thead>
  <tbody>
    <tr><td>13oz vinyl</td><td>Everyday banners</td><td>Both</td><td>Ghosting possible</td><td>Satin vinyl</td></tr>
    <tr><td>18oz blockout</td><td>Double-sided, heavy duty</td><td>Both</td><td>Yes (opaque core)</td><td>Matte vinyl</td></tr>
    <tr><td>Mesh</td><td>Fences &amp; wind</td><td>Outdoor</td><td>Single</td><td>Perforated</td></tr>
    <tr><td>9oz fabric</td><td>Premium indoor</td><td>Indoor</td><td>Single</td><td>No-glare matte</td></tr>
  </tbody>
</table>

<h2>Finishing: how you'll hang it</h2>
<p>Material is only half the decision — finishing determines how the banner mounts. Choose to match where it will hang:</p>
<ul>
  <li><strong>Hem:</strong> a folded, reinforced edge that keeps the banner from fraying and gives grommets something strong to bite into. Standard on most banners.</li>
  <li><strong>Grommets:</strong> metal eyelets for rope, zip ties or hooks. Common patterns are every two feet around all sides, top and bottom only, left and right only, or just the four corners.</li>
  <li><strong>Pole pockets:</strong> sewn sleeves (typically 2") along the top and/or bottom so a pole or rod slides through — the clean look for hanging and street-pole banners.</li>
  <li><strong>Velcro and rope</strong> options suit specific framing systems and heavy outdoor rigging.</li>
</ul>
<p>As a rule of thumb: grommets for tying to a fence or frame, pole pockets for a polished hanging banner, and mesh plus reinforced edges for windy outdoor sites.</p>

<h2>Sizing and artwork basics</h2>
<p>Banners are made to size to the inch, so measure the space first and order to fit rather than trimming later. For artwork, supply the highest-resolution file you have — vector for logos and text is ideal — and remember that a banner viewed from across a parking lot needs far larger type than one read at arm's length. Every Apex order includes a free proof so you can confirm size, color and layout before it prints.</p>

<h2>How long do banners last?</h2>
<p>Lifespan depends on the material and the environment more than any single number. Indoors, a vinyl or fabric banner can look new for years with light handling. Outdoors, expect UV, wind and weather to shorten that — but the right material stacks the odds in your favour: dye-sublimated graphics resist fading, blockout vinyl’s extra weight resists tearing on long runs, and mesh survives wind that would destroy a solid banner on a fence. Two habits extend any banner’s life: store it dry and rolled rather than folded, and don’t leave it exposed to sun and weather when it isn’t in use. When the message changes but the banner is still sound, you simply reprint — banners are made to order, so updating artwork is straightforward.</p>

<h2>Indoor vs outdoor: a quick decision guide</h2>
<p>If the banner lives <strong>indoors</strong> — trade show booths, lobbies, retail, photo walls — favour finish and look: 13oz vinyl for everyday signage, or 9oz fabric for a premium, no-glare surface that photographs cleanly under lights. If it lives <strong>outdoors</strong>, favour durability and wind behaviour: 13oz vinyl for general use, 18oz blockout for heavy-duty or double-sided street banners, and mesh anywhere wind is a factor, such as fences, scaffolding and building wraps. When in doubt for a mixed-use banner, 13oz vinyl is the safe, economical default; step up to blockout or mesh only when double-sided visibility or wind specifically calls for it.</p>

<h2>Which banner should you choose?</h2>
<ul>
  <li>General indoor/outdoor use → <a href="/products/13oz-vinyl-banner">13oz vinyl</a>.</li>
  <li>Seen from both sides, or built to last → <a href="/products/18oz-blockout-banner">18oz blockout</a>.</li>
  <li>Fences, wraps or windy spots → <a href="/products/mesh-banner">mesh</a>.</li>
  <li>Premium indoor branding and backdrops → <a href="/products/fabric-banner-9oz-wrinkle-free">9oz fabric</a>.</li>
</ul>
<p>All four are priced by the square foot with instant online pricing. See the whole range on the <a href="/banners">banners page</a>, or read the <a href="/blog/print-coverage-explained">print coverage guide</a> for artwork tips.</p>
<p>If the banner is for a Los Angeles hall, storefront or fence, the city buying page is <a href="/custom-banners-los-angeles">custom banners in Los Angeles</a>. The materials are the same four. The page adds the convention-center and shipping notes for that city.</p>
`,
    faqs: [
      { q: 'What is the most popular banner material?', a: '13oz scrim vinyl. It is durable, weather-resistant, economical and prints in vivid color, which makes it the default for most indoor and outdoor banners.' },
      { q: 'Which banner material is best for double-sided printing?', a: '18oz blockout vinyl. Its opaque gray core blocks light so two different prints on opposite faces don’t bleed together, giving a crisp image on each side.' },
      { q: 'What banner should I use on a fence or in wind?', a: 'Perforated mesh. The tiny holes let about a third of the wind through, cutting the wind load that tears solid banners — ideal for fences, scaffolding and building wraps.' },
      { q: 'When should I choose a fabric banner over vinyl?', a: 'For premium indoor branding, backdrops and photo walls. Dye-sublimated fabric has a no-glare matte finish that photographs well under lights and packs without creasing; vinyl is better for harsh outdoor use.' },
      { q: 'What’s the difference between grommets and pole pockets?', a: 'Grommets are metal eyelets you tie or hook through; pole pockets are sewn sleeves (usually 2") that a pole slides into for a clean hanging look. Choose based on how you’ll mount the banner.' },
      { q: 'Are banners printed to a custom size?', a: 'Yes — banners are made to size to the inch and priced by the square foot, so measure your space and order to fit rather than trimming later.' }
    ]
  },
  {
    slug: 'trade-show-booth-ideas',
    title: 'Trade Show Booth Ideas: 14 Ideas That Pull People In',
    excerpt:
      'Practical trade show booth ideas for 10x10 and 10x20 spaces, indoors and outdoors: getting noticed from the aisle, an open layout, conversation starters, photo walls and booths on a budget.',
    tags: ['Booth Design', 'Ideas'],
    seo: {
      title: 'Trade Show Booth Ideas for 10x10 Booths',
      description:
        '14 trade show booth ideas for 10x10 and 10x20 booths — get noticed from the aisle, open up the layout, start conversations and build a booth on a budget.'
    },
    coverUrl: '/images/showcase/backdrop-greenleaf.webp',
    publishedAt: '2026-10-03T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> the booth ideas that work do one of three things. They get you noticed from the aisle, they make it easy for people to step in, or they give people a reason to start talking. Below are 14 ideas grouped by the job they do, each built from displays you can reuse show after show. For the layout and branding rules behind them, see our <a href="/blog/trade-show-booth-design-guide">trade show booth design guide</a>.</p>

<h2>Ideas to get noticed from the aisle</h2>
<h3>1. Put one sentence at the top of your back wall</h3>
<p>Your backdrop is the largest graphic you own, and the top third is the only part nobody stands in front of. Use it for your name and one line about what you do, big enough to read from 20 ft away. A <a href="/backdrops">trade show backdrop</a> or a <a href="/tension-fabric-displays">tension fabric display</a> gives you a full 8 ft of height to work with.</p>
<h3>2. Add height at the corner with a flag</h3>
<p>Most booths stop at about 8 ft. A <a href="/flags">feather flag</a> at the front corner of your space puts your logo above the crowd, which is how people find you from the far end of a hall or an outdoor site.</p>
<h3>3. Put a banner stand right at the aisle edge</h3>
<p>A <a href="/banner-stands">retractable banner stand</a> placed at the edge of your space, facing the traffic, catches people before they reach you. Use it for a question or an offer, not your logo again. "Still printing booth graphics twice a year?" makes people slow down. A second logo doesn't.</p>
<h3>4. Light the wall</h3>
<p>Convention-hall lighting is flat. A backlit display, such as an <a href="/seg-displays">SEG lightbox wall</a>, glows instead of relying on the ceiling lights, and stands out most in a dim hall or at an evening event.</p>

<h2>Ideas that make it easy to walk in</h2>
<h3>5. Move the table to the side</h3>
<p>A table across the front of a 10x10 is a wall between you and every visitor. Turn it sideways along one edge so the front of the booth is open, and stand beside the table rather than behind it.</p>
<h3>6. Use half walls on an outdoor canopy</h3>
<p>On a <a href="/custom-canopies">custom canopy tent</a>, a full back wall plus half-height side walls gives you a branded booth that still feels open. Full walls on three sides close it in. Save those for storage or bad weather.</p>
<h3>7. Hide everything that isn't for sale</h3>
<p>Boxes, bags and coats make a booth look like a storeroom. A closed-back <a href="/table-covers">table cover</a> covers all four sides, so everything under the table stays out of sight.</p>

<h2>Ideas that start conversations</h2>
<h3>8. Run a live demo</h3>
<p>Movement draws people in. If your product can be shown working in under a minute, show it, on loop, at the front of the booth.</p>
<h3>9. Ask a question on the banner</h3>
<p>A question on your banner stand gives staff an easy way to open: "What did you think when you read that?" is easier to say than a cold hello.</p>
<h3>10. Run a quick game</h3>
<p>A short, well-designed game brings people to a stop and gives you a reason to collect their details. Our guide to <a href="/blog/trade-show-games">trade show games</a> covers which ones work and which ones block the aisle.</p>

<h2>Ideas for photos and social</h2>
<h3>11. Build a photo wall people want to stand in front of</h3>
<p>A <a href="/products/step-and-repeat-backdrop">step and repeat backdrop</a> tiles your logo so every photo taken in front of it carries your brand, even when it's cropped. Leave 8–10 ft of clear floor in front so people can step back and take the shot. For a Chicago gala or press call, that wall is also on <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a>.</p>
<h3>12. Make the table work in photos too</h3>
<p>Put your logo on the front panel of the table cover, centred and high enough to clear the knees of whoever is standing behind it. It's often the only branding in a close-up photo.</p>

<h2>Ideas for a booth on a budget</h2>
<h3>13. Buy in the right order</h3>
<p>If you can only buy one piece, buy the <a href="/products/standard-retractable-banner">retractable banner stand</a>. It is the cheapest thing that still stops people. Add a table cover second and a backdrop third. Our <a href="/trade-show-booth-packages">booth packages</a> group the pieces by budget, and every item can still be bought on its own.</p>
<h3>14. Reuse frames, reprint graphics</h3>
<p>Every display here takes a replaceable graphic on a reusable frame. Next year's new message is a reprint, not a new booth. Plan your campaign so the frame is a one-time cost.</p>

<h2>Ideas for a 10x20 booth</h2>
<p>A 10x20 gives you room to split the space. Put the back wall and demo at one end and a conversation area at the other, with a banner stand at each end of the aisle. A <a href="/products/canopy-tent-10x20">10x20 canopy tent</a> covers it outdoors. Indoors, a 20 ft tension fabric wall or an SEG kit spans the whole back as one graphic.</p>

<p>Ready to build yours? Browse all <a href="/trade-show-displays">trade show displays</a>, or send us your booth size and we'll send a free proof of how your artwork will look.</p>
`,
    faqs: [
      { q: 'What makes a trade show booth stand out?', a: 'One clear message at the top of the back wall, height at the corner from a flag, and an open front. Booths stand out when people can tell what you do from across the aisle in a few seconds.' },
      { q: 'How do I make a 10x10 booth look bigger?', a: 'Keep the front open by moving the table to one side, use a full-height backdrop so the space reads as a room, and hide storage under a closed-back table cover. Clutter is what makes small booths feel smaller.' },
      { q: 'What is the cheapest way to improve a trade show booth?', a: 'A retractable banner stand at the aisle edge with a question or offer on it. It is the lowest-cost display that still slows people down, and the graphic can be reprinted for the next show.' },
      { q: 'What are good outdoor booth ideas?', a: 'A custom canopy tent with a printed back wall and half side walls, a feather flag at the front corner for height, and a weight on every canopy leg. Outdoors, the flag is how people find you from across the site.' }
    ]
  },
  {
    slug: 'trade-show-games',
    title: 'Trade Show Games That Bring People to Your Booth',
    excerpt:
      'Trade show games that draw a crowd without blocking the aisle — what makes a booth game work, eight game ideas, prizes, and how to turn players into leads.',
    tags: ['Booth Design', 'Ideas'],
    seo: {
      title: 'Trade Show Games to Draw Booth Traffic',
      description:
        'Trade show games that bring people to your booth — what makes a booth game work, 8 game ideas, prize tips and how to turn players into qualified leads.'
    },
    coverUrl: '/images/showcase/banner-apex.webp',
    publishedAt: '2026-10-03T00:00:00.000Z',
    updatedAt: '2026-10-03T00:00:00.000Z',
    html: `
<p><strong>Short answer:</strong> the best trade show games take under a minute to play, connect to what you sell, and end with a natural reason to swap contact details. A game that draws a crowd but gives you nothing to talk about afterwards just costs you prizes.</p>

<h2>What makes a trade show game work</h2>
<ul>
  <li><strong>It's fast.</strong> Thirty to sixty seconds per player. A longer game builds a queue that blocks the aisle and annoys your neighbours.</li>
  <li><strong>It's relevant.</strong> The best games teach the player something about your product or the problem it solves, so the conversation afterwards starts halfway there.</li>
  <li><strong>It captures a lead.</strong> Scanning a badge or entering an email to play, or to claim the prize, is fair exchange. Keep it to one step.</li>
  <li><strong>It's visible from the aisle.</strong> People join a game they can see others playing. Put it at the front edge of the booth, not at the back.</li>
</ul>

<h2>8 trade show game ideas</h2>
<h3>1. Spin the prize wheel</h3>
<p>The classic, because it works: one spin, an instant result, and a natural moment to ask a question while the wheel slows down. Put mostly small prizes on the wheel and one big one people will talk about.</p>
<h3>2. Industry trivia</h3>
<p>Three quick questions about your industry, on a tablet or cards. Write questions whose answers point to the problem you solve. Then the answer is your opener.</p>
<h3>3. Guess the number</h3>
<p>A jar of items, a stack of products or a "how many hours does the average team spend on X" question. Entries require contact details, and you announce the winner after the show, which gives you a reason to follow up.</p>
<h3>4. Photo challenge at your backdrop</h3>
<p>Ask visitors to take a photo in front of your <a href="/products/step-and-repeat-backdrop">step and repeat backdrop</a> and post it with the show hashtag to enter a draw. It spreads your logo further than the show floor. Leave 8–10 ft of clear floor in front of the backdrop so there's room to take the shot.</p>
<h3>5. Target toss or mini putting green</h3>
<p>Physical games draw a crowd because people stop to watch. Keep the game inside your booth footprint and set a strict one-attempt rule so the line keeps moving.</p>
<h3>6. Scratch cards</h3>
<p>Hand them out at the aisle and redeem them at the table. The visitor has to step into the booth to find out what they won, which is the step most booths struggle to get.</p>
<h3>7. Beat the clock</h3>
<p>A timed challenge that uses your product, such as assembling, finding or sorting something, with a leaderboard on display. A leaderboard brings people back to check their rank, and gives you a second conversation.</p>
<h3>8. Booth-to-booth passport</h3>
<p>If the organiser runs a passport or stamp card across exhibitors, sign up for it. It sends traffic to your booth that you don't have to pull in yourself.</p>

<h2>Make the game visible</h2>
<p>A game only draws people if they can see it from the aisle. Use a <a href="/products/standard-retractable-banner">retractable banner stand</a> at the edge of your space to announce the game and the top prize in a few words, like "Spin to win — every spin wins." Keep your main message on the back wall, and put your logo on the front of the <a href="/table-covers">table cover</a> where the game is played, so it shows in every photo.</p>

<h2>Prizes that keep working after the show</h2>
<p>Small prizes should be things people keep and use. Branded <a href="/products/silicone-wristbands">silicone wristbands</a> and <a href="/products/custom-lanyards">custom lanyards</a> are cheap enough to give away all day and carry your logo long after the last day of the show. Save the big prize for something relevant to your buyers, so the people who play are the people you want to talk to.</p>

<h2>Mistakes to avoid</h2>
<ul>
  <li><strong>A queue across the aisle.</strong> Most shows don't allow it, and your neighbours won't thank you. Keep play inside your space.</li>
  <li><strong>Games that need explaining.</strong> If staff spend a minute on the rules, the game is too complicated.</li>
  <li><strong>No follow-up plan.</strong> Decide before the show what each player receives afterwards, and tag leads by how qualified they seemed.</li>
  <li><strong>Ignoring the rules.</strong> Raffles and prize draws can be regulated where you exhibit. Check the show's exhibitor rules and local requirements before offering a game of chance.</li>
</ul>

<p>Planning the rest of the booth? See our <a href="/blog/trade-show-booth-ideas">trade show booth ideas</a>, or browse all <a href="/trade-show-displays">trade show displays</a>.</p>
`,
    faqs: [
      { q: 'What are the best trade show games?', a: 'Games that take under a minute, connect to what you sell and include a one-step lead capture: a prize wheel, short industry trivia, a guess-the-number contest or a photo challenge at your backdrop.' },
      { q: 'Do trade show games actually generate leads?', a: 'They do when playing requires a badge scan or email, and when the game relates to your product so the conversation afterwards is about the visitor\'s needs, not just the prize.' },
      { q: 'What prizes work best at a trade show?', a: 'Cheap, useful items for everyone, such as branded wristbands or lanyards, plus one prize relevant to your buyers. A relevant top prize attracts the people you actually want to talk to.' },
      { q: 'Are raffles allowed at trade shows?', a: 'It depends on the show and the location. Many shows have rules on raffles and games of chance, and some places regulate prize draws, so check the exhibitor manual and local requirements first.' }
    ]
  },
  {
    slug: 'table-runner-size-guide',
    faqs: [
      { q: 'What size table runner do I need for a 6ft table?', a: 'A 72-inch (183 cm) runner sits flush on a 6ft table. For a 6 to 12 inch overhang at each end, use 84 to 96 inches (213 to 244 cm).' },
      { q: 'How long should a table runner be for an 8ft table?', a: 'A 96-inch (244 cm) runner sits flush on an 8ft table. For overhang, use 108 to 120 inches (274 to 305 cm).' },
      { q: 'What width table runner should I choose?', a: 'Pick the width by how much table you want branded and what will sit on it. Apex runners come in 14, 18, 24 and 30 inch widths, or a custom width.' },
      { q: 'Should a table runner hang over the edge of the table?', a: 'At the ends, a 6 to 12 inch overhang looks deliberate. At trade shows, flush is common because nothing hangs into the aisle.' },
      { q: 'What is the difference between a table runner and a tablecloth?', a: 'A runner is a strip along the top that leaves the edges visible. A tablecloth or table cover goes over the whole table and can close off the front and sides.' }
    ],
    title: 'Table Runner Size Guide: How to Choose the Right Length and Width',
    excerpt:
      'What size table runner fits a 6ft or 8ft table? Length, width, overhang and measuring, for trade show and event tables.',
    tags: ['Buying Guide', 'Table Covers'],
    seo: {
      title: 'Table Runner Size Guide: Length & Width',
      description:
        'Table runner size guide for trade show tables: what length fits a 6ft or 8ft table, how wide to go, overhang, inches and cm, and how to measure.'
    },
    coverUrl: '/images/table-covers/custom-table-runner-trade-show.webp',
    publishedAt: '2026-11-02T00:00:00.000Z',
    updatedAt: '2026-11-02T00:00:00.000Z',
    html: `
<p><strong>Match the runner length to the table, or add 6 to 12 inches at each end if you want it to hang over. Then pick a width that leaves some table visible on both sides.</strong> On a standard 6ft table that means a 72-inch runner sitting flush, or 84 to 96 inches with overhang. On an 8ft table it means 96 inches flush, or 108 to 120 inches with overhang.</p>
<h2>Table Runner Size Chart for Common Trade Show Tables</h2>
<p>A table runner is a long, narrow strip laid along the top of a table. Unlike a <a href="/table-covers">table cover</a>, it leaves the edges and front of the table visible. These numbers are simple arithmetic: the table length, plus any overhang on both ends.</p>
<table>
<thead>
<tr>
<th>Table length</th>
<th>Flush runner</th>
<th>With 6 to 12 in overhang at each end</th>
</tr>
</thead>
<tbody>
<tr>
<td>4 ft</td>
<td>48 in (122 cm)</td>
<td>60 to 72 in (152 to 183 cm)</td>
</tr>
<tr>
<td>6 ft</td>
<td>72 in (183 cm)</td>
<td>84 to 96 in (213 to 244 cm)</td>
</tr>
<tr>
<td>8 ft</td>
<td>96 in (244 cm)</td>
<td>108 to 120 in (274 to 305 cm)</td>
</tr>
</tbody>
</table>
<p>One inch is 2.54 cm, so you can convert any custom size yourself. Give your printer the final size in one unit and say which one.</p>
<h2>What Size Table Runner for a 6ft Table?</h2>
<p>A 6ft table is 72 inches (183 cm) long, so a 72-inch runner sits flush. For overhang, choose 84 to 96 inches (213 to 244 cm). Our <a href="/products/custom-table-runner">custom table runner</a> comes in a 72-inch length made for 6ft tables, or a custom length if you want overhang.</p>
<h2>What Size Table Runner for an 8ft Table?</h2>
<p>An 8ft table is 96 inches (244 cm) long, so a 96-inch runner sits flush. For overhang, use 108 to 120 inches (274 to 305 cm). The longer table gives a repeated logo more room, but it also shows an off-centre runner more clearly, so centre it before you set products out.</p>
<h2>How Long Should a Table Runner Be?</h2>
<p>There are two good answers, and they suit different jobs.</p>
<ul>
<li><strong>Flush, the same length as the table.</strong> Clean, and nothing hangs into the aisle where carts and bags can catch it. A practical default at trade shows.</li>
<li><strong>Overhang of 6 to 12 inches at each end.</strong> The classic event look. It reads as deliberate and gives a logo room to sit on the end of the table.</li>
</ul>
<p>If you are unsure, go flush. A runner that stops at the table edge looks intentional; one that drags on the floor does not.</p>
<h2>How Wide Should a Table Runner Be?</h2>
<p>Length is set by the table; width is a design choice. Our runners come in 14, 18, 24 and 30 inch widths, or a custom width. How each one tends to work on a table:</p>
<ul>
<li><strong>14 in (36 cm):</strong> a slim accent, best when products cover most of the table.</li>
<li><strong>18 in (46 cm):</strong> a balanced band with room for a brochure holder or a laptop beside it.</li>
<li><strong>24 in (61 cm):</strong> a strong brand band that leaves a narrower strip of table on each side.</li>
<li><strong>30 in (76 cm):</strong> close to the full depth of many folding tables. At this width, compare it with a full cover.</li>
</ul>
<p>Folding tables are usually around 30 inches deep, but depth varies by venue, so measure the one you will actually use.</p>
<h2>How to Measure Your Table for a Table Runner</h2>
<ol>
<li>Measure the table top <strong>length</strong> and <strong>depth</strong>, not the legs and not the booth.</li>
<li>Decide flush or overhang, and add the overhang to both ends of the length.</li>
<li>Choose a width, keeping in mind what will sit on the table.</li>
<li>Ask the show's exhibitor services which table you are getting. A rented table is not always the size on the listing.</li>
<li>Send the final length and width, in one unit, with your artwork.</li>
</ol>
<h2>Table Runner vs. Table Cover: What's the Difference?</h2>
<p>A runner is a strip along the top. A cover goes over the whole table and hangs down the sides. Choose a runner to add a branded accent and keep the table visible. Choose a cover to hide storage under the table and put your logo on the front. A tablecloth is a cover for sizing purposes: it is built to the table's length and drop.</p>
<p>If you choose a cover, sizing is stricter. A <a href="/products/stretch-table-covers">stretch table cover</a> is fitted to a 6ft or 8ft table and will not fit another size, while a draped <a href="/products/pleated-table-covers">pleated table cover</a> is more forgiving. Our guides on <a href="/blog/6ft-vs-8ft-table-cover">6 ft vs 8 ft table covers</a> and <a href="/blog/pleated-vs-stretch-table-cover">pleated vs stretch table covers</a> go deeper.</p>
<h2>Using a Runner and a Cover Together</h2>
<p>The cover sets the base colour and the front-of-table logo; the runner adds a second band on top. Order both to the same table so the lengths line up, and keep the runner the same length as the cover top or shorter. If the cover already carries a big logo on the front, put the runner logo once at the aisle end, or repeat it small, so the two do not compete.</p>
<h2>Before Your Artwork Prints</h2>
<ul>
<li><strong>Confirm the exact table.</strong> Get the length and depth from the venue or measure it.</li>
<li><strong>Decide where the logo lands.</strong> You can print it once at the front, repeat it along the length, or run a full design edge to edge. The free proof shows where it will sit.</li>
<li><strong>Plan for what goes on top.</strong> A laptop or brochure holder hides part of the band, so keep key artwork clear of where products will sit.</li>
<li><strong>Send print-ready files.</strong> A vector file (AI, EPS or PDF) with fonts converted to outlines, or a high-resolution CMYK image for a photographic design. We check every file at no charge and send a proof before printing.</li>
</ul>

<h3>Frequently asked questions</h3>
<p><strong>What size table runner do I need for a 6ft table?</strong> A 72-inch (183 cm) runner sits flush on a 6ft table. For a 6 to 12 inch overhang at each end, use 84 to 96 inches (213 to 244 cm).</p>
<p><strong>How long should a table runner be for an 8ft table?</strong> A 96-inch (244 cm) runner sits flush on an 8ft table. For overhang, use 108 to 120 inches (274 to 305 cm).</p>
<p><strong>What width table runner should I choose?</strong> Pick the width by how much table you want branded and what will sit on it. Apex runners come in 14, 18, 24 and 30 inch widths, or a custom width.</p>
<p><strong>Should a table runner hang over the edge of the table?</strong> At the ends, a 6 to 12 inch overhang looks deliberate. At trade shows, flush is common because nothing hangs into the aisle.</p>
<p><strong>What is the difference between a table runner and a tablecloth?</strong> A runner is a strip along the top that leaves the edges visible. A tablecloth or table cover goes over the whole table and can close off the front and sides.</p>

<h2>Next step</h2>
<p>Know your table size? See the <a href="/products/custom-table-runner">custom table runner</a> options, or compare full <a href="/table-covers">table covers</a>.</p>
`
  },
  {
    slug: 'business-card-size-guide',
    faqs: [
      { q: 'What is the standard size of a business card?', a: 'In the US and Canada, 3.5 x 2 inches (88.9 x 50.8 mm), used landscape or turned vertical.' },
      { q: 'What size is a business card in pixels?', a: '1050 x 600 pixels at 300 dpi for the finished card, or about 1088 x 638 pixels including a 1/16" bleed.' },
      { q: 'How much bleed should a business card have?', a: 'For our cards, 1/16" on all four sides, which makes the file 3.625 x 2.125 inches.' },
      { q: 'What is the difference between 14pt and 16pt business cards?', a: '16pt is the thicker stock. It feels more substantial and holds its shape better in a pocket than 14pt.' },
      { q: 'Should I choose a matte or glossy finish?', a: 'Matte avoids glare under booth lighting and can be written on. Our 16pt cards have a matte coating on both sides.' },
      { q: 'What is the minimum order?', a: '100 cards, up to 25,000 in a single run. Cards are quoted, and the quote confirms production and delivery timing.' }
    ],
    title: 'Business Card Size Guide: Standard Dimensions, Bleed and Paper Options',
    excerpt:
      'The standard US and Canadian business card is 3.5 x 2 inches. Here is that size in cm and pixels, plus bleed, safe margins and paper thickness.',
    tags: ['Buying Guide', 'Marketing Essentials'],
    seo: {
      title: 'Business Card Size Guide: Bleed & Paper',
      description:
        'Standard business card size is 3.5 x 2 inches. Dimensions in cm and pixels, how much bleed to add, safe margins, and 14pt vs 16pt paper explained.'
    },
    coverUrl: '/images/marketing/business-cards-16pt-matte-mockup.webp',
    publishedAt: '2026-11-02T00:00:00.000Z',
    updatedAt: '2026-11-02T00:00:00.000Z',
    html: `
<p><strong>The standard business card in the US and Canada is 3.5 x 2 inches (88.9 x 50.8 mm).</strong> Build your file a little larger than that, with bleed, keep text inside a safe margin, and choose a stock thick enough to survive a pocket. This guide covers each of those numbers.</p>
<h2>What Is the Standard Business Card Size?</h2>
<p>3.5 inches wide by 2 inches tall, landscape. A vertical card uses the same size turned on its side: 2 inches wide by 3.5 inches tall. Our <a href="/products/business-cards-16pt-matte">16pt matte business cards</a> are cut to this standard 3.5&quot; x 2&quot; size.</p>
<h2>Business Card Dimensions in Inches, cm and Pixels</h2>
<table>
<thead>
<tr>
<th>Measurement</th>
<th>Trim size (finished card)</th>
<th>With 1/16&quot; bleed on all sides</th>
</tr>
</thead>
<tbody>
<tr>
<td>Inches</td>
<td>3.5 x 2 in</td>
<td>3.625 x 2.125 in</td>
</tr>
<tr>
<td>Millimetres</td>
<td>88.9 x 50.8 mm</td>
<td>92.1 x 54.0 mm</td>
</tr>
<tr>
<td>Centimetres</td>
<td>8.89 x 5.08 cm</td>
<td>9.21 x 5.40 cm</td>
</tr>
<tr>
<td>Pixels at 300 dpi</td>
<td>1050 x 600 px</td>
<td>about 1088 x 638 px</td>
</tr>
</tbody>
</table>
<p>The pixel figures are the inch figures multiplied by 300, because print files for cards are set up at 300 dpi. A design built at screen resolution (72 or 96 dpi) at these pixel sizes will print soft.</p>
<h2>Business Card Bleed Size and Safe Margins</h2>
<p><strong>Bleed</strong> is extra artwork that runs past the edge of the card. The cutter works to a small tolerance, so a background built exactly to 3.5&quot; x 2&quot; can leave a thin white edge on one side. For our cards, add a 1/16&quot; (about 1.6 mm) bleed on all four sides, which makes the file 3.625&quot; x 2.125&quot;.</p>
<p><strong>Safe margin</strong> is the opposite: keep text and logos clear of the trim, inside the card, so nothing important is cut close. Anything that touches the edge should be background only.</p>
<p>Card files are different from large format. Banners and displays on our <a href="/artwork-guidelines">artwork guidelines</a> are built with no bleed, but business cards need it. When you order cards, the card spec is the one to follow.</p>
<h2>Business Card Size vs Credit Card Size</h2>
<p>They look similar but are not the same. A standard business card is 3.5 x 2 inches; a standard bank card is 3.370 x 2.125 inches (85.60 x 53.98 mm), slightly narrower and slightly taller. Do not use a credit card as a template for your artwork.</p>
<h2>Business Card Paper Options: 14pt vs 16pt</h2>
<p>&quot;pt&quot; is the thickness (caliper) of the stock. 16pt is noticeably thicker than the 14pt most desk and office printers run. A thicker card holds its shape in a pocket or a wallet through several days of a show.</p>
<p>Our cards are printed on <strong>95 bright, 16pt gloss C2S</strong> stock. C2S means coated on both sides.</p>
<h2>Business Card Finish Options: Matte vs Gloss</h2>
<p>The stock is gloss coated, and we apply a <strong>matte coating over both faces</strong>. The finished card reads matte: no shine under booth lighting, and a surface that takes a pen if someone wants to write a note on the back.</p>
<h2>One Side or Both?</h2>
<ul>
<li><strong>4/0, front only:</strong> full colour on the front, back left plain. A clean surface to write on.</li>
<li><strong>4/4, both sides:</strong> full colour on both faces, so the back can carry a QR code, your booth number or a second language.</li>
</ul>
<p>Both are printed in full colour CMYK.</p>
<h2>Square or Rounded Corners</h2>
<p>Square corners are standard. Rounded corners are cut from a template, so get the template before you design and keep anything important away from the corner radius.</p>
<h2>How to Set Up Your Business Card File for Print</h2>
<ol>
<li>Set the document to 3.625&quot; x 2.125&quot; (trim plus 1/16&quot; bleed on each side), or 3.5&quot; x 2&quot; with the bleed added in your design software.</li>
<li>Work in <strong>CMYK</strong> at <strong>300 dpi</strong>.</li>
<li>Extend backgrounds and colour blocks to the bleed edge.</li>
<li>Keep text and logos well inside the trim.</li>
<li>If you print both sides, set up the back to the same size and orientation.</li>
<li>Export a <strong>print-ready PDF</strong>.</li>
</ol>
<p>We check every file at no charge and send a free proof before printing.</p>
<h2>Matching Cards to the Rest of Your Booth</h2>
<p>Cards are the one piece of the booth that leaves with the visitor. Use the same logo file and brand colours as your <a href="/table-covers">table cover</a> and <a href="/products/standard-retractable-banner">retractable banner</a> so the card matches what people saw at your stand. For the rest of the small items to pack, see <a href="/marketing-essentials">marketing essentials</a> and the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a>.</p>
<h2>Common Business Card Size Mistakes to Avoid</h2>
<ul>
<li>Building the file at exactly 3.5&quot; x 2&quot; with a background that runs to the edge and no bleed.</li>
<li>Placing text right against the edge, where the trim can clip it.</li>
<li>Designing in RGB at screen resolution.</li>
<li>Using a credit card as the size reference.</li>
<li>Designing a rounded-corner card without the corner template.</li>
</ul>

<h3>Frequently asked questions</h3>
<p><strong>What is the standard size of a business card?</strong> In the US and Canada, 3.5 x 2 inches (88.9 x 50.8 mm), used landscape or turned vertical.</p>
<p><strong>What size is a business card in pixels?</strong> 1050 x 600 pixels at 300 dpi for the finished card, or about 1088 x 638 pixels including a 1/16&quot; bleed.</p>
<p><strong>How much bleed should a business card have?</strong> For our cards, 1/16&quot; on all four sides, which makes the file 3.625 x 2.125 inches.</p>
<p><strong>What is the difference between 14pt and 16pt business cards?</strong> 16pt is the thicker stock. It feels more substantial and holds its shape better in a pocket than 14pt.</p>
<p><strong>Should I choose a matte or glossy finish?</strong> Matte avoids glare under booth lighting and can be written on. Our 16pt cards have a matte coating on both sides.</p>
<p><strong>What is the minimum order?</strong> 100 cards, up to 25,000 in a single run. Cards are quoted, and the quote confirms production and delivery timing.</p>

<h2>Next step</h2>
<p>Ready to print? Request a quote for <a href="/products/business-cards-16pt-matte">16pt matte business cards</a>, from 100 to 25,000 cards.</p>
`
  },
  {
    slug: 'yard-sign-size-guide',
    faqs: [
      { q: 'What is the most common size for a yard sign?', a: '18 x 24 inches (45.7 x 61 cm), used in portrait or landscape.' },
      { q: 'What size yard sign can drivers read from the road?', a: 'Generally 24 x 36 inches or larger, with a short message and large, high-contrast letters.' },
      { q: 'What size are real estate yard signs?', a: 'Usually 18 x 24 or 24 x 18 inches on a wire stake, with larger signs for corner lots.' },
      { q: 'How do I convert yard sign dimensions from inches to centimetres?', a: 'Multiply by 2.54. An 18 x 24 inch sign is about 45.7 x 61 cm; a 24 x 36 inch sign is about 61 x 91.4 cm.' },
      { q: 'Can you print a custom yard sign size?', a: 'Yes. Our coroplast signs are cut to the size you enter, from 6 x 6 inches up to 48 x 96 inches. Pricing is by quote.' }
    ],
    title: 'Yard Sign Size Guide: Common Dimensions and Where to Use Each Size',
    excerpt:
      'Which yard sign size should you order? Common dimensions in inches and cm, what reads from a passing car, and how to mount a coroplast sign.',
    tags: ['Buying Guide', 'Rigid Signs'],
    seo: {
      title: 'Yard Sign Size Guide: Common Dimensions',
      description:
        'Yard sign size guide: common sizes like 18 x 24 and 24 x 36 inches, sizes in cm, what reads from the road, and how coroplast yard signs are mounted.'
    },
    coverUrl: '/images/signs/coroplast-signs-yard-sign-h-stake.webp',
    publishedAt: '2026-11-02T00:00:00.000Z',
    updatedAt: '2026-11-02T00:00:00.000Z',
    html: `
<p><strong>For most yard signs, 18 x 24 inches is the size people expect. Go up to 24 x 36 inches when the sign has to be read from a passing car or across a parking lot.</strong> Smaller signs suit walkways and directions; bigger signs suit roads. This guide covers the common sizes, how to pick one, and how a coroplast yard sign is made and mounted.</p>
<h2>Common Yard Sign Sizes and Dimensions</h2>
<p>These are the sizes you will see most often. They are general industry sizes, not limits: our <a href="/products/coroplast-signs">coroplast signs</a> are cut to whatever size you enter, from 6 x 6 inches up to 48 x 96 inches.</p>
<table>
<thead>
<tr>
<th>Size (inches)</th>
<th>Size (cm)</th>
<th>Typical use</th>
</tr>
</thead>
<tbody>
<tr>
<td>12 x 18 in</td>
<td>30.5 x 45.7 cm</td>
<td>Walkway, directional and small event signs</td>
</tr>
<tr>
<td>18 x 24 in</td>
<td>45.7 x 61 cm</td>
<td>The everyday yard sign: real estate, political, business and event signs</td>
</tr>
<tr>
<td>24 x 36 in</td>
<td>61 x 91.4 cm</td>
<td>Roadside signs that drivers need to read</td>
</tr>
<tr>
<td>48 x 96 in</td>
<td>122 x 244 cm</td>
<td>Full-sheet signs for site entrances and large events</td>
</tr>
</tbody>
</table>
<p>The cm figures are the inches multiplied by 2.54. Either orientation works; 24 x 18 (landscape) suits a name and a phone number, while 18 x 24 (portrait) suits a logo above a short message.</p>
<h2>How to Choose a Yard Sign Size</h2>
<p>Ask three questions:</p>
<ol>
<li><strong>How far away is the reader?</strong> Someone on the sidewalk is a few feet away. A driver may only see the sign for a few seconds from across the road.</li>
<li><strong>How much do you need to say?</strong> A name and an arrow fit on a small sign. A name, offer, phone number and website need more room, or fewer words.</li>
<li><strong>Where will it stand?</strong> A lawn, a fence, a booth upright or a parking lot each limit what size is practical to carry and fix.</li>
</ol>
<p>If you are between two sizes and the sign faces a road, go bigger.</p>
<h2>What Yard Sign Size Is Easiest to Read from the Road?</h2>
<p>Size matters less than letter height and how much text there is. A commonly quoted rule of thumb in signage is about 1 inch of letter height for every 10 feet of reading distance. Treat it as a starting point, not a measurement: contrast, font and the number of words matter as much.</p>
<p>For road-facing signs:</p>
<ul>
<li>Use 24 x 36 inches or larger.</li>
<li>Keep it to one message and one contact method.</li>
<li>Use dark text on a light background, or the reverse, with strong contrast.</li>
<li>Leave space around the text rather than filling every inch.</li>
</ul>
<h2>Real Estate and Political Yard Sign Sizes</h2>
<p>Real estate and political signs are usually 18 x 24 inches or 24 x 18 inches, mounted on a wire stake in a lawn. Some campaigns and agents step up to 24 x 36 inches for corner lots or busy roads. Check any local rules on sign size and placement before you order, because they vary by city and by property.</p>
<h2>Are Coroplast Signs Suitable for Yard Signs?</h2>
<p>Yes. Coroplast is the corrugated plastic most yard signs are made from. Ours is <strong>4mm corrugated plastic</strong>, printed direct with <strong>UV ink in a matte finish</strong>, so there is no laminated layer to lift at the edges.</p>
<ul>
<li><strong>Single or double sided.</strong> Single sided (4/0) prints one face. Double sided (4/4) prints both, so the sign reads from both directions along a street.</li>
<li><strong>Flute direction.</strong> The flutes run vertically as standard, which is the direction that lets the sign sit on an H-stake. Signs wider than 48 inches run horizontal flutes instead, so keep a staked sign 48 inches wide or less.</li>
<li><strong>Outdoors.</strong> It can be used outdoors. We do not publish a rated outdoor lifespan for this material, so treat it as event and short-run signage rather than permanent exterior signage.</li>
</ul>
<p>For a comparison with rigid PVC and aluminum, see <a href="/blog/coroplast-vs-pvc-vs-aluminum-signs">coroplast vs PVC vs aluminum signs</a>.</p>
<h2>How to Mount a Yard Sign</h2>
<p>Two optional finishing choices are available, and neither is included unless you add it:</p>
<ul>
<li><strong>10 x 30 inch steel H-stake.</strong> Pushes into the ground and holds the sign upright on a lawn or verge.</li>
<li><strong>No. 2 brass grommets.</strong> For tying or hanging the sign on a fence, rail or booth frame.</li>
</ul>
<p>For softer, roll-up signage on fences and walls, a <a href="/banners">vinyl or fabric banner</a> can be a better fit, and <a href="/flags">feather flags</a> add height where a yard sign sits too low to be seen.</p>
<h2>Preparing Yard Sign Artwork</h2>
<p>Coroplast signs follow our large-format <a href="/artwork-guidelines">artwork guidelines</a>:</p>
<ul>
<li>One single-page JPEG or PDF per face, in CMYK, at 150 dpi or higher for raster artwork.</li>
<li>Built to the ordered size, with no crop marks and no bleed.</li>
<li>A double sided sign needs two separate files, one for each face.</li>
<li>Maximum upload is 300MB.</li>
</ul>
<h2>Yard Signs at Trade Shows and Events</h2>
<p>The same coroplast sign works inside the venue as well as outside: directional signs pointing to a demo station, aisle markers, sponsor boards, and parking or check-in signs on H-stakes. Add them to your <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> so they are printed with the rest of the booth.</p>

<h3>Frequently asked questions</h3>
<p><strong>What is the most common size for a yard sign?</strong> 18 x 24 inches (45.7 x 61 cm), used in portrait or landscape.</p>
<p><strong>What size yard sign can drivers read from the road?</strong> Generally 24 x 36 inches or larger, with a short message and large, high-contrast letters.</p>
<p><strong>What size are real estate yard signs?</strong> Usually 18 x 24 or 24 x 18 inches on a wire stake, with larger signs for corner lots.</p>
<p><strong>How do I convert yard sign dimensions from inches to centimetres?</strong> Multiply by 2.54. An 18 x 24 inch sign is about 45.7 x 61 cm; a 24 x 36 inch sign is about 61 x 91.4 cm.</p>
<p><strong>Can you print a custom yard sign size?</strong> Yes. Our coroplast signs are cut to the size you enter, from 6 x 6 inches up to 48 x 96 inches. Pricing is by quote.</p>

<h2>Next step</h2>
<p>Know your size? Request a quote for <a href="/products/coroplast-signs">coroplast signs</a>, single or double sided, with an H-stake or grommets.</p>
`
  },
  {
    slug: 'a-frame-sign-size-guide',
    faqs: [
      { q: 'What is the standard size of an A-frame sign?', a: 'The two published panel sizes are 18 x 24 inches (46 x 61 cm) and 24 x 36 inches (61 x 91 cm). 24 x 36 is the default, because it is the size most businesses choose for a pavement sign read from a few steps away. Custom sizes are quoted.' },
      { q: 'What size A-frame sign is best for a sidewalk?', a: '24 x 36 inches. We do not publish a clearance figure; check the city, landlord or venue rules for how far the sign may sit into the walkway.' },
      { q: 'What size A-frame sign should I use for an event?', a: '18 x 24 inches for a counter, doorway or event table; 24 x 36 inches if it has to be read from further away, such as outside a venue door.' },
      { q: 'How much sidewalk clearance should I leave around an A-frame sign?', a: 'We do not publish a clearance measurement. Place it where it cannot be knocked into foot traffic, and follow the local or venue rule. That figure is not listed on the product page.' },
      { q: 'Are A-frame sign dimensions listed in inches or centimetres?', a: 'In inches, as US-first. The conversions above use 2.54 cm per inch. Give your printer one unit and say which one.' },
      { q: 'Can I change the graphics later?', a: 'Yes, on the A-frame: the panels sit in the frame, so a new offer is a new set of panels. On the sandwich board the artwork is printed onto the boards; replacement boards are quoted separately.' }
    ],
    title: 'A-Frame Sign Size Guide: How to Choose the Right Size',
    excerpt:
      '18 x 24 or 24 x 36 inch A-frame panels, sizes in cm, sidewalk vs event use, and how an A-frame differs from a sandwich board.',
    tags: ['Buying Guide', 'Rigid Signs'],
    seo: {
      title: 'A-Frame Sign Size Guide: 18x24 & 24x36',
      description:
        'A-frame sign size guide: choose 18 x 24 or 24 x 36 inch panels, see sizes in cm, match sidewalk vs event use, and learn how a sandwich board differs.'
    },
    coverUrl: '/images/signs/a-frame-sign-sizes.webp',
    publishedAt: '2026-11-17T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p><strong>For a pavement sign that has to be read from a few steps away, use a 24 x 36 inch (61 x 91 cm) panel. For a counter, doorway or event-table sign, use 18 x 24 inches (46 x 61 cm). A custom size is available if your frame or space needs something else.</strong> Those are the panel sizes on our <a href="/products/a-frame-sign">A-frame sign</a>. The default on the quote form is 24 x 36 inches.</p>
<h2>A-Frame Sign Sizes: 18x24, 24x36 and Custom</h2>
<p>An A-frame sign is a folding two-panel sidewalk sign: two faces hinged at the top, standing in an A shape, readable from both sides, and folding flat for storage. The size that matters is the <strong>printed panel</strong>, not the overall height of the open frame. We do not publish a standing height or footprint for the open frame, so order by the panel size.</p>
<table>
<thead>
<tr>
<th>Panel size</th>
<th>Inches</th>
<th>Centimetres</th>
<th>Typical use, as published on the product page</th>
</tr>
</thead>
<tbody>
<tr>
<td>Smaller panel</td>
<td>18&quot; x 24&quot;</td>
<td>46 x 61 cm</td>
<td>Counter, doorway or event-table sign</td>
</tr>
<tr>
<td>Default pavement size</td>
<td>24&quot; x 36&quot;</td>
<td>61 x 91 cm</td>
<td>A sign read from a few steps away on the pavement</td>
</tr>
<tr>
<td>Custom</td>
<td>Your measurements</td>
<td>Convert at 2.54 cm per inch</td>
<td>When your frame or space needs a different size</td>
</tr>
</tbody>
</table>
<p>One inch is 2.54 cm. The centimetre figures above are rounded to the nearest centimetre (18 x 2.54 = 45.72 cm, shown as 46; 24 x 2.54 = 60.96 cm, shown as 61; 36 x 2.54 = 91.44 cm, shown as 91). Give your printer the size in one unit and say which one.</p>
<h2>What Size A-Frame Sign Works Best on a Sidewalk?</h2>
<p>Use <strong>24 x 36 inches</strong> when the sign stands on the pavement and has to be read from a few steps away. That is the size most businesses choose on our A-frame page, and it is the default on the quote form.</p>
<p>We do not publish a sidewalk-clearance measurement, a wind rating, or a rule for how far the sign may sit from the kerb. Those limits come from the city, the landlord or the venue, not from the product listing. Place the sign where it cannot be knocked into foot traffic, and bring it in during strong wind. If it will stay out overnight or in a wet climate, say so on the quote so the right frame and panel material can be recommended. Frame material (metal, plastic or wood) is confirmed with the quote; we do not publish a weather rating for any of them.</p>
<h2>What Size A-Frame Sign Works Best at an Event?</h2>
<p>Use <strong>18 x 24 inches</strong> for a smaller counter, doorway or event-table sign. At registration, an open house or a trade-show aisle, that size sits on or beside a table without needing pavement-scale type.</p>
<p>If the sign has to be spotted from further up an aisle or outside a venue door, 24 x 36 inches is the better match. For booth planning more generally, see the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a>.</p>
<p>The sign folds flat, so either size packs with the rest of the booth kit. Weights, anchors and a lock are not included; tell us if you need them and they are quoted separately.</p>
<h2>A-Frame Sign vs Sandwich Board: Are They the Same?</h2>
<p>In everyday use they are the same shape, and people search for both names, plus &quot;sidewalk sign&quot;. In our range they are two products, split by how the graphic is carried:</p>
<ul>
<li>An <a href="/products/a-frame-sign">A-frame sign</a> is a <strong>frame with replaceable printed panels</strong>, so the offer, event or season can change without buying a new sign. Spare panels can be ordered with the first set.</li>
<li>A <a href="/products/sandwich-board-sign">sandwich board sign</a> has the <strong>artwork printed directly onto the boards</strong>, for a fixed message that stays on the sign.</li>
</ul>
<p>Both can be printed on one face or on both faces, with the same artwork or a different message on each side, and both fold flat. Sandwich board sizes are listed as small (counter, doorway), medium (pavement, the default), large (street frontage), or custom. We do not publish inch measurements for those sandwich-board size names, so do not treat small/medium/large as 18 x 24 or 24 x 36. The quote comes back with a proof drawn to scale.</p>
<p>If you also need a planted outdoor sign rather than a folding sidewalk sign, the <a href="/blog/yard-sign-size-guide">yard sign size guide</a> covers coroplast panels. That guide was still &quot;Discovered — currently not indexed&quot; at the 2026-11-11 inspection.</p>
<h2>How to Choose an A-Frame Sign Size</h2>
<ol>
<li>Measure the space you actually have, including any venue or city limit on how far a sign may sit into a walkway.</li>
<li>Decide how far away people will read it: a few steps of pavement points to 24 x 36 inches; a counter or table points to 18 x 24 inches.</li>
<li>If you already own a frame, measure the panel opening and choose custom if it is not one of the two listed sizes.</li>
<li>Decide whether the message will change. If it will, the A-frame with replaceable panels is the matching product.</li>
<li>Send artwork built to the finished panel size. The <a href="/artwork-guidelines">artwork guidelines</a> spell out the file spec: a single-page PDF or JPEG at 150 dpi in CMYK, fonts converted to outlines, no crop marks. Every file is checked at no charge and you get a free proof before anything is printed.</li>
</ol>
<p>A-frame signs are quoted rather than priced on the page. Production and delivery timing, and shipping across the United States and Canada, are confirmed with the quote. Printed <a href="/banners">banners</a> are a separate product if you need a larger outdoor graphic rather than a folding sidewalk sign.</p>

<h3>Frequently asked questions</h3>
<p><strong>What is the standard size of an A-frame sign?</strong> The two published panel sizes are 18 x 24 inches (46 x 61 cm) and 24 x 36 inches (61 x 91 cm). 24 x 36 is the default, because it is the size most businesses choose for a pavement sign read from a few steps away. Custom sizes are quoted.</p>
<p><strong>What size A-frame sign is best for a sidewalk?</strong> 24 x 36 inches. We do not publish a clearance figure; check the city, landlord or venue rules for how far the sign may sit into the walkway.</p>
<p><strong>What size A-frame sign should I use for an event?</strong> 18 x 24 inches for a counter, doorway or event table; 24 x 36 inches if it has to be read from further away, such as outside a venue door.</p>
<p><strong>How much sidewalk clearance should I leave around an A-frame sign?</strong> We do not publish a clearance measurement. Place it where it cannot be knocked into foot traffic, and follow the local or venue rule. That figure is not listed on the product page.</p>
<p><strong>Are A-frame sign dimensions listed in inches or centimetres?</strong> In inches, as US-first. The conversions above use 2.54 cm per inch. Give your printer one unit and say which one.</p>
<p><strong>Can I change the graphics later?</strong> Yes, on the A-frame: the panels sit in the frame, so a new offer is a new set of panels. On the sandwich board the artwork is printed onto the boards; replacement boards are quoted separately.</p>
`
  },
  {
    slug: 'feather-flag-size-guide',
    faqs: [
      { q: 'What size feather flag should I choose for an outdoor promotion?', a: 'Use the large 14 ft feather for a roadside or open field, and the small 9 ft feather for a storefront or closer viewing. We do not publish a more specific distance chart than that.' },
      { q: 'How tall are feather flags?', a: '9 ft, 10.5 ft and 14 ft. Teardrop flags are 7 ft, 9 ft and 11.2 ft.' },
      { q: 'Are feather flag dimensions measured with or without the pole?', a: 'We do not publish a split between pole height and flag height. The numbers above are the size labels on the product pages (Small, Medium and Large).' },
      { q: 'Which base should I use for a feather flag outdoors?', a: 'A spike base is included and suits grass. A cross base or metal plate base suits hard floors. A water bag adds ballast outdoors. No wind rating is published; bring common sense to an exposed site and consider the teardrop shape if the flag has to hold its form in wind.' },
      { q: 'Is a teardrop flag the same as a feather flag?', a: 'No. It is a different silhouette and a shorter size range, on the same style of pole kit and bases. See the shape comparison for how they look; use the table above for how tall they are.' }
    ],
    title: 'Feather Flag Size Guide: Heights and Base Options Explained',
    excerpt:
      'Feather flags come in 9, 10.5 and 14 ft; teardrop flags in 7, 9 and 11.2 ft. How to choose a height and a base for grass or hard ground.',
    tags: ['Buying Guide', 'Flags'],
    seo: {
      title: 'Feather Flag Size Guide: 9, 10.5 & 14 ft',
      description:
        'Feather flag sizes at Apex are 9, 10.5 and 14 ft; teardrop flags are 7, 9 and 11.2 ft. How to pick a height and a spike, cross, plate or water-bag base.'
    },
    coverUrl: '/images/flags/feather_angled_size_measurements_all_sizes.jpg',
    publishedAt: '2026-11-17T00:00:00.000Z',
    updatedAt: '2026-11-17T00:00:00.000Z',
    html: `
<p><strong>Apex feather flags come in three heights: 9 ft, 10.5 ft and 14 ft (about 2.7 m, 3.2 m and 4.3 m). Teardrop flags use a shorter range: 7 ft, 9 ft and 11.2 ft (about 2.1 m, 2.7 m and 3.4 m).</strong> Pick the height by how far away people will see it, and pick the base by the surface it will stand on. The <a href="/products/feather-angled-flag">feather angled flag</a> is the usual starting point; all feather shapes share this height range.</p>
<h2>Feather Flag Sizes: 9 ft, 10.5 ft and 14 ft</h2>
<p>These are the published size labels on the feather-flag product pages. One foot is 0.3048 m; the metre figures are rounded to one decimal place.</p>
<table>
<thead>
<tr>
<th>Size</th>
<th>Feather flags (angled and convex)</th>
<th>Teardrop flags</th>
</tr>
</thead>
<tbody>
<tr>
<td>Small</td>
<td>9 ft (2.7 m)</td>
<td>7 ft (2.1 m)</td>
</tr>
<tr>
<td>Medium</td>
<td>10.5 ft (3.2 m)</td>
<td>9 ft (2.7 m)</td>
</tr>
<tr>
<td>Large</td>
<td>14 ft (4.3 m)</td>
<td>11.2 ft (3.4 m)</td>
</tr>
</tbody>
</table>
<p>The product FAQ says to pick by viewing distance: the small size is for counters and storefronts, the large one for roadsides and open fields. We do not publish a recommended viewing-distance in metres or feet beyond that, and we do not publish a separate &quot;pole height&quot; and &quot;flag height&quot;. The figures above are the size labels on the product pages and on the size-chart images.</p>
<p>The 14 ft angled feather is the tallest flag in the range, which is why the product page calls it the usual pick for roadside and car-park siting.</p>
<h2>How to Choose a Feather Flag Size</h2>
<ol>
<li>Check the ceiling or any overhead limit first. Indoors, or under a low canopy, a 14 ft feather may not fit. The teardrop large size is 11.2 ft, and its small size is 7 ft.</li>
<li>Then decide how far away the flag has to read. Storefronts and counters point to the small size; roadsides and open fields point to the large size. Medium sits between the two.</li>
<li>Choose the shape after the height. Angled and convex feathers use the same 9, 10.5 and 14 ft sizes and the same pole kit. A <a href="/products/teardrop-flag">teardrop flag</a> uses the shorter 7, 9 and 11.2 ft range. For a side-by-side look at the silhouettes, see <a href="/blog/feather-angled-vs-convex-vs-teardrop-flags">feather angled vs convex vs teardrop flags</a>. This post does not repeat that comparison.</li>
</ol>
<p>The same hardware matrix applies to every shape: full-color dye sublimation, single- or double-sided printing, and a choice of a complete hardware kit or a graphic-only reprint. Instant pricing starts at $140 for a small, single-sided, graphic-only flag on the 6–8 business day production schedule, as published on the product pages. Shipping to the US and Canada is calculated at checkout.</p>
<h2>Feather Flag Base Types for Grass and Hard Ground</h2>
<p>The base is an add-on on the hardware package. Graphic-only orders ship without a pole or a base.</p>
<table>
<thead>
<tr>
<th>Base</th>
<th>Published use</th>
<th>Add-on price with hardware</th>
</tr>
</thead>
<tbody>
<tr>
<td>Spike base</td>
<td>Suits grass</td>
<td>Included ($0)</td>
</tr>
<tr>
<td>Cross base</td>
<td>Suits hard floors</td>
<td>+$31</td>
</tr>
<tr>
<td>Metal plate base</td>
<td>Suits hard floors</td>
<td>+$35</td>
</tr>
<tr>
<td>Water bag</td>
<td>Adds ballast outdoors</td>
<td>+$20</td>
</tr>
</tbody>
</table>
<p>Those prices and uses are from the product configurator and the shared hardware FAQ. We do not publish a wind rating, a required ballast weight, or a rule for when a water bag is mandatory. If the site is exposed, the teardrop's closed profile is the shape the product page recommends, because it holds its form instead of streaming out; that is a shape choice, not a substitute for a published wind rating.</p>
<p>A <a href="/products/canopy-tent-10x10">10x10 canopy tent</a> is a common partner outdoors when you need shade as well as height. Indoors, or in an aisle where a tall flag will not fit, a <a href="/products/standard-retractable-banner">standard retractable banner</a> sits on the floor at 33 x 81 inches and does not need a flagged-up ceiling height. Browse all shapes and bases on the <a href="/flags">flags</a> category page.</p>
<h2>Feather Flags and Teardrop Flags: Size Differences Only</h2>
<p>This is the size difference, not a redesign of the shape guide:</p>
<ul>
<li><strong>Feather flags</strong> (angled or <a href="/products/feather-convex-flag">convex</a>): 9, 10.5 and 14 ft, same pole kit and same bases. The only difference between angled and convex is the top edge. The angled top runs forward over the pole so the print hangs closer to flat on a still day; the convex top is a softer, rounded silhouette with slightly less print area at the top.</li>
<li><strong>Teardrop flags</strong>: 7, 9 and 11.2 ft. The shorter range is why the product page points to them for an exposed site, a narrow walkway, or indoor use under a low ceiling.</li>
</ul>
<p>Both families use replaceable graphics, so a new campaign is a reprint on the same hardware. Standard production is 6–8 business days after you approve the free artwork proof; rush production is 2–3 business days. That is production time, not delivery time.</p>

<h3>Frequently asked questions</h3>
<p><strong>What size feather flag should I choose for an outdoor promotion?</strong> Use the large 14 ft feather for a roadside or open field, and the small 9 ft feather for a storefront or closer viewing. We do not publish a more specific distance chart than that.</p>
<p><strong>How tall are feather flags?</strong> 9 ft, 10.5 ft and 14 ft. Teardrop flags are 7 ft, 9 ft and 11.2 ft.</p>
<p><strong>Are feather flag dimensions measured with or without the pole?</strong> We do not publish a split between pole height and flag height. The numbers above are the size labels on the product pages (Small, Medium and Large).</p>
<p><strong>Which base should I use for a feather flag outdoors?</strong> A spike base is included and suits grass. A cross base or metal plate base suits hard floors. A water bag adds ballast outdoors. No wind rating is published; bring common sense to an exposed site and consider the teardrop shape if the flag has to hold its form in wind.</p>
<p><strong>Is a teardrop flag the same as a feather flag?</strong> No. It is a different silhouette and a shorter size range, on the same style of pole kit and bases. See the <a href="/blog/feather-angled-vs-convex-vs-teardrop-flags">shape comparison</a> for how they look; use the table above for how tall they are.</p>
`
  },
  {
    slug: 'what-is-a-step-and-repeat',
    faqs: [
      { q: 'What is a step and repeat banner?', a: 'It is the printed graphic for a photo backdrop, with logos or artwork tiled so every picture taken in front of it carries the brand. On a frame, it is called a step and repeat backdrop or media wall.' },
      { q: 'What is the purpose of a step and repeat backdrop?', a: 'To brand event photographs — press, red-carpet, conferences, galas and activations — with a consistent logo grid. It is not the same job as a single-image booth back wall.' },
      { q: 'What size should a step and repeat banner be?', a: 'Apex publishes 8 x 8 ft and 10 x 8 ft, up to 120 x 96 inches. The 10 x 8 ft size is the standard display in the product FAQ. For choosing between them and laying out the logo grid, use the trade show backdrop size guide.' },
      { q: 'How do you set up a step and repeat banner?', a: 'The frame is portable and adjustable and packs into a carry bag when you order the kit that includes it. Leave 8 to 10 ft of clear floor in front of a 10 ft wall for photography, and check that an 8 ft-tall wall will clear the ceiling.' },
      { q: 'What material is used for a step and repeat backdrop?', a: 'A replaceable large-format fabric graphic on an adjustable portable frame.' }
    ],
    title: 'What Is a Step and Repeat? A Simple Guide for Events and Trade Shows',
    excerpt:
      'A step and repeat is a media wall with repeating logos behind event photos. What it is, what it is used for, and how the 8x8 and 10x8 fabric backdrops work.',
    tags: ['Buying Guide', 'Backdrops'],
    seo: {
      title: 'What Is a Step and Repeat Banner?',
      description:
        'A step and repeat is a media wall with repeating logos for event photos. What it is, how it is used, and how Apex 8x8 and 10x8 fabric backdrops work.'
    },
    coverUrl: '/images/displays/step-repeat-angled.jpeg',
    publishedAt: '2026-11-17T00:00:00.000Z',
    updatedAt: '2026-11-24T00:00:00.000Z',
    html: `
<p><strong>A step and repeat is a backdrop printed with a repeating grid of logos, set up as a wall for photographs at an event.</strong> Guests step in front of it, a photo is taken, and they repeat — that is where the name comes from. Every shot carries the brand, which is why press, red-carpet and sponsor events use one. Our version is a <a href="/products/step-and-repeat-backdrop">step and repeat backdrop</a>: a large-format fabric graphic on an adjustable, portable frame, in 8 x 8 ft or 10 x 8 ft (up to 120 x 96 inches).</p>
<h2>What Is a Step and Repeat Banner Used For?</h2>
<p>The names overlap, and they all point at the same kind of product:</p>
<ul>
<li>A <strong>step and repeat banner</strong> is the printed graphic with logos tiled across it.</li>
<li>A <strong>step and repeat backdrop</strong> is that graphic on its frame, ready to stand up.</li>
<li>A <strong>media wall</strong> or <strong>step and repeat wall</strong> is the same setup at a press event, sponsor launch or red carpet.</li>
</ul>
<p>Typical uses on the product page are event and press photography, red-carpet walls, conferences and galas, and brand activations. It is a photo backdrop first. If you need a single seamless image as the back wall of a booth, rather than a repeating logo grid, look at a <a href="/products/straight-tension-fabric-display">straight tension fabric display</a> instead. The <a href="/backdrops">backdrops</a> category page walks through that split.</p>
<h2>How Does a Step and Repeat Backdrop Work?</h2>
<p>Three pieces do the job:</p>
<ol>
<li><strong>The graphic.</strong> A large-format fabric print, replaceable, with your logos or artwork spaced evenly across the surface so they read in every photo.</li>
<li><strong>The frame.</strong> An adjustable, portable frame system. It packs into a carry bag with the graphic when you order the kit that includes the frame.</li>
<li><strong>The layout.</strong> The logo grid is the design. The existing <a href="/blog/trade-show-backdrop-size-guide">trade show backdrop size guide</a> covers how large the logos should be and how much wall a 10 x 8 ft display covers. This post does not repeat that sizing advice. The short version from the product FAQ: stagger the rows so a person standing in the centre never blocks a whole column, and size the logos so they stay readable once a photo is cropped. The free proof shows how that layout will read.</li>
</ol>
<p>You can order the frame plus the printed graphic, or the graphic on its own if you already have a compatible frame. A new campaign is a reprint, not a new backdrop.</p>
<h2>Step and Repeat Sizes and Materials, Briefly</h2>
<p>Apex offers two published sizes on an adjustable portable frame:</p>
<ul>
<li><strong>8 x 8 ft</strong> (96 x 96 inches, about 2.4 x 2.4 m)</li>
<li><strong>10 x 8 ft</strong> (120 x 96 inches, about 3.0 x 2.4 m), which is the standard display called out in the product FAQ</li>
</ul>
<p>The graphic is large-format fabric. For how to choose between those sizes, how much floor to leave in front of the wall, and how to space the logos, use the <a href="/blog/trade-show-backdrop-size-guide">trade show backdrop size guide</a>. That guide is already indexed. One figure from the product FAQ, so you can plan the room: allow 8 to 10 ft of clear floor in front of a 10 ft wall so a photographer can step back far enough.</p>
<p>Instant pricing is on the <a href="/products/step-and-repeat-backdrop">product page</a>. As a measured rate-card example, an 8 x 8 ft backdrop with frame on the 6–8 business day schedule is $440, and a 10 x 8 ft with frame is $465; graphic-only and rush options are listed there. Every order includes a free artwork proof. Standard production is 6–8 business days after proof approval; rush is 2–3 business days. Shipping to the US and Canada is calculated at checkout.</p>
<h2>How to Set Up a Step and Repeat Wall at an Event</h2>
<p>The product and category copy describe a tool-free, portable frame that packs into a case. For press and red-carpet use, leave enough clear floor in front for a photographer to step back — about 8 to 10 ft in front of a 10 ft wall. Check ceiling height too: at about 8 ft tall these clear most rooms, but not every low-ceilinged hotel suite.</p>
<p>At a trade show the same wall can stand at the back of the booth. The <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> is the planning companion. Put the name and one line about what you do in the top third, where it clears the heads of people standing in the booth, and keep the bottom third quieter, because a table and staff will cover it. That booth-layout advice is from the <a href="/backdrops">backdrops</a> category page.</p>
<p>Send artwork that matches the finished size. The <a href="/artwork-guidelines">artwork guidelines</a> and the free proof are the checks before anything is printed.</p>
<h2>Step and Repeat Backdrop vs a Standard Trade Show Backdrop</h2>
<p>A step and repeat is one kind of trade show backdrop: a repeating-logo media wall, built to show up in photographs. A <a href="/tension-fabric-displays">tension fabric display</a> is a single seamless graphic over a lightweight aluminium tube frame, 8, 10 or 20 ft wide at roughly 8 ft tall, and is the better choice when you want one image as a booth back wall rather than a repeating pattern.</p>
<p>If you are choosing between those two, the existing comparison article is <a href="/blog/step-and-repeat-vs-tension-fabric-backdrop">/blog/step-and-repeat-vs-tension-fabric-backdrop</a>. It was still &quot;Discovered — currently not indexed&quot; at the 2026-10-28 inspection, but the two category hubs and both product pages above are indexed and cover the same distinction.</p>
<p>A Chicago association gala or a hospitality suite at McCormick Place uses the same wall. The city page is <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a>.</p>

<h3>Frequently asked questions</h3>
<p><strong>What is a step and repeat banner?</strong> It is the printed graphic for a photo backdrop, with logos or artwork tiled so every picture taken in front of it carries the brand. On a frame, it is called a step and repeat backdrop or media wall.</p>
<p><strong>What is the purpose of a step and repeat backdrop?</strong> To brand event photographs — press, red-carpet, conferences, galas and activations — with a consistent logo grid. It is not the same job as a single-image booth back wall.</p>
<p><strong>What size should a step and repeat banner be?</strong> Apex publishes 8 x 8 ft and 10 x 8 ft, up to 120 x 96 inches. The 10 x 8 ft size is the standard display in the product FAQ. For choosing between them and laying out the logo grid, use the <a href="/blog/trade-show-backdrop-size-guide">trade show backdrop size guide</a>.</p>
<p><strong>How do you set up a step and repeat banner?</strong> The frame is portable and adjustable and packs into a carry bag when you order the kit that includes it. Leave 8 to 10 ft of clear floor in front of a 10 ft wall for photography, and check that an 8 ft-tall wall will clear the ceiling.</p>
<p><strong>What material is used for a step and repeat backdrop?</strong> A replaceable large-format fabric graphic on an adjustable portable frame.</p>
`
  },
  {
    slug: 'custom-lanyard-size-guide',
    faqs: [
      { q: 'What is the standard size of a lanyard?', a: 'In our range the published standard is a 36 inch (91 cm) loop. Widths are 5/8 inch, 3/4 inch or 1 inch (1.6, 1.9 or 2.54 cm). A longer or shorter drop is confirmed on the proof if the badge holder needs it.' },
      { q: 'What width should I choose for a custom lanyard?', a: 'Choose from the three published widths: 5/8 inch, 3/4 inch or 1 inch. The 1 inch width gives the imprint the most room; 5/8 inch is the slimmer strap. There is no published rule that ties one width to a specific event type.' },
      { q: 'How long should a lanyard be to hold an ID badge?', a: 'Start with the 36 inch standard loop. We do not publish a separate badge-holder drop chart. If the holder needs a longer or shorter drop, tell us on the quote and we confirm it on the proof.' },
      { q: 'What materials are commonly used for custom lanyards?', a: 'Polyester, nylon, woven and tubular, plus full-colour dye sublimation, as listed on the product page. Polyester or nylon is the usual choice for a one- or two-colour imprint; woven or tubular is described as the heavier feel. Dye sublimation is the print method for gradients or photography, not a separate fabric.' },
      { q: 'Which printing method is best for a lanyard design?', a: 'Use a one- or two-colour imprint on polyester or nylon when the logo is a simple colour set. Use full-colour dye sublimation when the artwork has gradients, photography, or more than a couple of colours. Print one side, or both sides if the design should still read when the lanyard twists.' }
    ],
    title: 'Custom Lanyard Size Guide: Widths, Lengths, Print Options',
    excerpt:
      '5/8, 3/4 or 1 inch widths, a 36 inch standard loop, sizes in cm, and how to match material and printing to the artwork.',
    tags: ['Buying Guide', 'Marketing Essentials'],
    seo: {
      title: 'Custom Lanyard Size Guide: Widths',
      description:
        'Custom lanyard size guide: choose 5/8, 3/4 or 1 inch widths, the 36 inch standard loop, see sizes in cm, and match material and print to the artwork.'
    },
    coverUrl: '/images/marketing/custom-lanyards-widths.webp',
    publishedAt: '2026-11-25T00:00:00.000Z',
    updatedAt: '2026-11-25T00:00:00.000Z',
    html: `
<p><strong>The standard custom lanyard in our range is a 36 inch (91 cm) loop in a 5/8 inch, 3/4 inch or 1 inch (1.6, 1.9 or 2.54 cm) width.</strong> Those are the sizes published on our <a href="/products/custom-lanyards">custom lanyards</a> page. If a badge holder needs a longer or shorter drop, that is confirmed on the proof rather than picked from a second published length list.</p>
<h2>Custom Lanyard Sizes: A Quick Size Guide</h2>
<p>A lanyard is the strap a badge, ID card or exhibitor pass hangs from. The two measurements that matter on our product page are <strong>width</strong> (how wide the strap is) and <strong>loop length</strong> (published as a 36 inch standard loop). We do not publish a separate neck-drop figure, a thickness, or a weight for the finished lanyard, so order by the width and the 36 inch loop, and tell us if the drop needs to change.</p>
<table>
<thead>
<tr>
<th>What is published</th>
<th>Inches</th>
<th>Centimetres</th>
</tr>
</thead>
<tbody>
<tr>
<td>Narrower width</td>
<td>5/8&quot;</td>
<td>1.6 cm</td>
</tr>
<tr>
<td>Mid width</td>
<td>3/4&quot;</td>
<td>1.9 cm</td>
</tr>
<tr>
<td>Wider width</td>
<td>1&quot;</td>
<td>2.54 cm</td>
</tr>
<tr>
<td>Standard loop length</td>
<td>36&quot;</td>
<td>91 cm</td>
</tr>
</tbody>
</table>
<p>The inch-to-centimetre factor for this table is 2.54. The centimetre figures above are rounded to the nearest 0.1 cm except for the 1 inch width, which is exact (5/8 × 2.54 = 1.5875 cm, shown as 1.6; 3/4 × 2.54 = 1.905 cm, shown as 1.9; 36 × 2.54 = 91.44 cm, shown as 91). Name the unit in the same instruction so the proof is drawn to the size you meant.</p>
<p>Quantities run from 100 to 10,000. The lanyards ship printed and finished with the attachment you choose. A badge holder or ID card is not included.</p>
<h2>Standard Lanyard Width and Length</h2>
<p><strong>Width</strong> is the choice most people make first, because it changes how much room the imprint has and how the strap feels against the neck.</p>
<ul>
<li><strong>5/8 inch</strong> is the narrower published width. It leaves a slimmer strap and a smaller area for the imprint.</li>
<li><strong>3/4 inch</strong> sits in the middle of the three published widths.</li>
<li><strong>1 inch</strong> is the wider published width, with the most room for a logo or a line of text.</li>
</ul>
<p><strong>Length</strong> is published as a <strong>36 inch standard loop</strong>. That is the default on the product page. We do not publish a chart that converts the loop length into a drop measurement, and we do not publish separate adult, child or &quot;badge-only&quot; lengths. If the badge holder needs a longer or shorter drop, say so on the quote and it is confirmed on the proof.</p>
<h2>Lanyard Dimensions in Inches and Centimetres</h2>
<p>Trade show and event work in the United States usually specifies lanyards in inches, which is why the product page lists 5/8&quot;, 3/4&quot;, 1&quot; and 36&quot;. The same sizes can be written in centimetres, as in the table above, if a Canadian or metric artwork file needs them. Do not mix units in the same instruction (for example, a 1 inch width with a 91 cm loop) without saying that both refer to the published standard size.</p>
<p>We do not publish a tolerance, a stretch figure, or a finished circumference for the worn loop, so treat the numbers above as the sizes you order, not as a worn-fit chart.</p>
<h2>How to Choose a Lanyard Size for Your Event</h2>
<ol>
<li>Pick a <strong>width</strong> from the three published options. Use 1 inch when the logo or wordmark needs more horizontal room; use 5/8 inch when you want a slimmer strap.</li>
<li>Start from the <strong>36 inch standard loop</strong>. Only ask for a different drop if the badge holder or the way the pass is worn needs it.</li>
<li>Choose an <strong>attachment</strong>: swivel hook, bulldog clip, split ring or cell phone loop. A breakaway safety clasp can be added to any of them, which is worth considering at a staffed booth where a lanyard might catch on equipment.</li>
<li>Decide whether the imprint is on <strong>one side or both</strong>. A double-sided imprint repeats the design, or a second message, along the length so it still reads when the lanyard twists.</li>
</ol>
<p>If you are also planning the rest of the booth kit, the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> covers the other pieces that usually sit alongside badges and passes. The product page says ordering lanyards with a canopy or a backdrop is how booth staff match the branding behind them. That backdrop can be a <a href="/products/step-and-repeat-backdrop">step and repeat backdrop</a>.</p>
<h2>Wide vs Narrow Lanyards: Which Width Should You Choose?</h2>
<p>&quot;Narrow&quot; and &quot;wide&quot; in this range simply mean the ends of the published width list: <strong>5/8 inch</strong> versus <strong>1 inch</strong>, with <strong>3/4 inch</strong> in between. We do not publish a rule that one width is required for a given event type, logo size or badge style. The practical difference is imprint area and how bulky the strap feels. If the artwork has a short wordmark or a simple icon, any of the three widths can carry it. If the artwork is a longer line of text, the 1 inch width gives it more room.</p>
<p>There is no published minimum logo size for each width. The free proof is where you see whether the imprint reads clearly at the width you chose.</p>
<h2>Lanyard Materials: What Are the Options?</h2>
<p>The product page lists <strong>polyester</strong>, <strong>nylon</strong>, <strong>woven</strong> and <strong>tubular</strong>, and the same material menu includes full-colour <strong>dye sublimation</strong>. Polyester or nylon is the option for a clean one- or two-colour imprint, and woven or tubular is the heavier feel. Dye sublimation is the printing method for artwork with gradients or photography, not a fifth fabric. We do not publish a fabric weight, a thread count, a water rating or a softness grade for any of them, so do not treat one material as &quot;indoor only&quot; or &quot;outdoor only&quot; unless that is confirmed on the quote.</p>
<p>Choose the material for feel and for the kind of imprint the artwork needs, then confirm both on the proof.</p>
<h2>Lanyard Printing Options and Design Considerations</h2>
<ul>
<li><strong>One- or two-colour imprint</strong> on polyester or nylon, when the logo is a simple colour set.</li>
<li><strong>Full-colour dye sublimation</strong> when the artwork has gradients or photography, or more than a couple of colours.</li>
<li><strong>One side or both sides.</strong> A single-side imprint is standard. A double-sided imprint is the option when the lanyard should still read after it twists.</li>
</ul>
<p>Artwork for a one- or two-colour imprint is a print-ready vector file (AI, EPS or PDF) with fonts outlined. Dye-sublimated full-colour artwork can be supplied as high-resolution CMYK art instead. Every file is checked at no charge and a free proof is sent before printing. Related handouts, such as <a href="/products/business-cards-16pt-matte">16pt matte business cards</a>, have their own size rules — see the <a href="/blog/business-card-size-guide">business card size guide</a> if you are ordering cards at the same time. Other marketing print lives on the <a href="/marketing-essentials">marketing essentials</a> category page.</p>
<p>We do not publish a maximum imprint length, a pantone-matching guarantee, or a wash or fade rating, so those details stay on the quote and the proof.</p>
<h2>What Lanyard Length Works Best for Adults and ID Badges?</h2>
<p>The length we publish for this product is the <strong>36 inch standard loop</strong>, and it is the length to start from for adult staff and attendee badges. We do not publish a separate adult length, a child length, or a recommended drop for a given badge-holder size. If the holder, the pass, or the way people wear the lanyard needs a longer or shorter drop, put that on the quote and confirm it on the proof before the run is printed.</p>
<p>The attachment does not change the published loop length. It only changes how the badge or pass connects: swivel hook, bulldog clip, split ring or cell phone loop. Add the breakaway clasp when there is a chance the lanyard could catch.</p>
<h3>Frequently asked questions</h3>
<p><strong>What is the standard size of a lanyard?</strong> In our range the published standard is a 36 inch (91 cm) loop. Widths are 5/8 inch, 3/4 inch or 1 inch (1.6, 1.9 or 2.54 cm). A longer or shorter drop is confirmed on the proof if the badge holder needs it.</p>
<p><strong>What width should I choose for a custom lanyard?</strong> Choose from the three published widths: 5/8 inch, 3/4 inch or 1 inch. The 1 inch width gives the imprint the most room; 5/8 inch is the slimmer strap. There is no published rule that ties one width to a specific event type.</p>
<p><strong>How long should a lanyard be to hold an ID badge?</strong> Start with the 36 inch standard loop. We do not publish a separate badge-holder drop chart. If the holder needs a longer or shorter drop, tell us on the quote and we confirm it on the proof.</p>
<p><strong>What materials are commonly used for custom lanyards?</strong> Polyester, nylon, woven and tubular, plus full-colour dye sublimation, as listed on the product page. Polyester or nylon is the usual choice for a one- or two-colour imprint; woven or tubular is described as the heavier feel. Dye sublimation is the print method for gradients or photography, not a separate fabric.</p>
<p><strong>Which printing method is best for a lanyard design?</strong> Use a one- or two-colour imprint on polyester or nylon when the logo is a simple colour set. Use full-colour dye sublimation when the artwork has gradients, photography, or more than a couple of colours. Print one side, or both sides if the design should still read when the lanyard twists.</p>
`
  },
  {
    slug: 'brochure-size-guide',
    faqs: [
      { q: 'What size brochure should I order?', a: 'Order by flat size, not folded size. The six published flat sizes are 8.5 x 11, 8.5 x 14, 9 x 12, 11 x 17, 17 x 22 and 11 x 25.5 inches. The finished piece is smaller once it is folded, and that folded size is confirmed on the proof.' },
      { q: 'What are the brochure sizes in centimetres?', a: 'Rounded to the nearest centimetre: 22 x 28, 22 x 36, 23 x 30, 28 x 43, 43 x 56 and 28 x 65 cm, in the same order as the inch list above. The factor is 2.54 cm per inch. State the unit beside the size.' },
      { q: 'What fold options are available?', a: 'Folding is included, but we do not publish a fixed list of fold layouts for this product. Send the fold you want with the artwork and we confirm it on the proof before the job runs.' },
      { q: 'Do I need scoring on a brochure?', a: 'Scoring is optional. It creases the sheet before folding and helps stop the fibre cracking on this 80lb uncoated stock, especially when the fold runs through a solid or dark area of the design.' },
      { q: 'Should I order a brochure or a flyer?', a: 'Order a brochure when you need a folded piece with more than one panel. Order a flyer when you want a flat, unfolded sheet. Both use the same 80lb enviro uncoated stock; the size lists and the finishing are different.' }
    ],
    title: 'Brochure Size Guide: Flat Sizes, Folds, and How to Choose',
    excerpt:
      'Six flat brochure sizes from 8.5 x 11 to 11 x 25.5 inches, sizes in cm, how folds and scoring work, and when to order a flyer instead.',
    tags: ['Buying Guide', 'Marketing Essentials'],
    seo: {
      title: 'Brochure Size Guide: 6 Flat Sizes',
      description:
        'Brochure size guide: six flat sizes from 8.5x11 to 11x25.5 inches, centimetre conversions, how folds and scoring work, and how a brochure differs from a flyer.'
    },
    coverUrl: '/images/marketing/brochures-80lb-uncoated-folded-stack.jpeg',
    publishedAt: '2026-11-25T00:00:00.000Z',
    updatedAt: '2026-11-25T00:00:00.000Z',
    html: `
<p><strong>Our brochures are ordered by flat size: 8.5 x 11, 8.5 x 14, 9 x 12, 11 x 17, 17 x 22, or 11 x 25.5 inches (about 22 x 28, 22 x 36, 23 x 30, 28 x 43, 43 x 56, or 28 x 65 cm).</strong> Those are the sizes before folding, published on our <a href="/products/brochures-80lb-uncoated">80lb enviro uncoated brochures</a> page. The finished, folded piece is smaller. We do not publish a fixed list of fold layouts, so the fold you want is sent with the artwork and confirmed on the proof.</p>
<h2>Brochure Sizes: The Six Flat Options</h2>
<p>A brochure on this product is a folded sheet: the fold is what gives you more panels than a single flyer. The size you pick on the quote is the <strong>flat sheet</strong>, not the folded packet. All six sizes are printed on 80lb enviro stock (the mill states 30% post-consumer recycled content — that is the only recycled-content claim on the product page), uncoated, in full colour on one side (4/0) or both sides (4/4).</p>
<table>
<thead>
<tr>
<th>Flat size (as published)</th>
<th>Inches</th>
<th>Centimetres (rounded)</th>
<th>What the figure is</th>
</tr>
</thead>
<tbody>
<tr>
<td>Smallest letter-size sheet</td>
<td>8.5&quot; x 11&quot;</td>
<td>22 x 28 cm</td>
<td>Size before folding</td>
</tr>
<tr>
<td>Legal-length sheet</td>
<td>8.5&quot; x 14&quot;</td>
<td>22 x 36 cm</td>
<td>Size before folding</td>
</tr>
<tr>
<td>9 x 12 sheet</td>
<td>9&quot; x 12&quot;</td>
<td>23 x 30 cm</td>
<td>Size before folding</td>
</tr>
<tr>
<td>Tabloid sheet</td>
<td>11&quot; x 17&quot;</td>
<td>28 x 43 cm</td>
<td>Size before folding</td>
</tr>
<tr>
<td>17 x 22 sheet</td>
<td>17&quot; x 22&quot;</td>
<td>43 x 56 cm</td>
<td>Size before folding</td>
</tr>
<tr>
<td>Long 11 x 25.5 sheet</td>
<td>11&quot; x 25.5&quot;</td>
<td>28 x 65 cm</td>
<td>Size before folding</td>
</tr>
</tbody>
</table>
<p>Centimetre figures in this table use 2.54 cm per inch. They are rounded to the nearest centimetre (8.5 × 2.54 = 21.59 cm, shown as 22; 9 × 2.54 = 22.86 cm, shown as 23; 11 × 2.54 = 27.94 cm, shown as 28; 14 × 2.54 = 35.56 cm, shown as 36; 17 × 2.54 = 43.18 cm, shown as 43; 22 × 2.54 = 55.88 cm, shown as 56; 25.5 × 2.54 = 64.77 cm, shown as 65). Put the flat size in one unit on the order and name that unit.</p>
<p>Quantities run from 25 to 100,000. The brochures arrive cut to size, folded and boxed. A folder, sleeve or insert is not included. Optional bundling splits them into counted stacks.</p>
<h2>What Size Brochure Is Easier to Take Away?</h2>
<p>We do not publish a &quot;best size for a show bag&quot; or a &quot;best size for a pocket&quot; chart, so treat the six flat sizes as the options you can order, then judge the <strong>folded</strong> result on the proof. As a starting point:</p>
<ul>
<li>The <strong>smaller flat sheets</strong> (8.5 x 11, 8.5 x 14, 9 x 12 inches) fold down into a more compact leave-behind. The product page describes the range as folding down to fit a bag.</li>
<li>The <strong>larger flat sheets</strong> (11 x 17, 17 x 22, 11 x 25.5 inches) give you more panel area for specification detail, but only after you know how the sheet will be folded.</li>
</ul>
<p>If the piece should stay flat, with no fold at all, that is a different product: <a href="/products/flyers-80lb-uncoated">80lb enviro uncoated flyers</a> ship flat on the same stock, in a different size list. Do not order a brochure if you need an unfolded sheet.</p>
<h2>How Brochure Folds Work (and What We Do Not Publish)</h2>
<p>Folding is part of the finishing, and the brochures arrive already folded. <strong>We do not publish a fixed list of fold layouts for this product.</strong> A tri-fold, half-fold or any other layout is not a published menu item here, even if a past job used one. Send the fold you want with the artwork and it is confirmed on the proof before anything runs.</p>
<p>Because the finished size depends on that fold, this guide does not list a folded width and height for each flat size. Publishing those figures would mean inventing a fold catalogue the product page does not have. The proof is drawn to the flat size with the fold marks you asked for, so you can see the finished packet before it prints.</p>
<h2>Scoring: When the Fold Needs a Crease First</h2>
<p>Scoring presses a crease into the sheet before it is folded. On a heavier uncoated stock, the fibre can crack along a fold that has not been scored, which shows as a broken white line through the printed colour. Scoring is optional, and the product page says it is worth adding when the fold runs through a solid or dark area of the design.</p>
<p>Scoring does not change the flat size you order. It only prepares the sheet so the fold you already chose is cleaner.</p>
<h2>Brochure vs Flyer: Which Size Range Do You Need?</h2>
<p>Both products use the same 80lb enviro uncoated stock. The difference is the finishing and the size list:</p>
<ul>
<li>A <a href="/products/brochures-80lb-uncoated">brochure</a> is folded, and you order one of six <strong>flat</strong> sizes from 8.5 x 11 to 11 x 25.5 inches.</li>
<li>A <a href="/products/flyers-80lb-uncoated">flyer</a> is shipped flat, in six sizes from 3.5 x 8.5 to 17 x 22 inches, including 8.5 x 5.5, 4.25 x 11, 8.5 x 11, 11 x 17 and 17 x 22.</li>
</ul>
<p>Use a brochure when you need more than one panel to answer a question properly. Use a flyer when you want a single flat sheet a visitor can write on at the booth (the flyer page notes that 4/0 leaves the back blank for that). If you are also handing out cards, the <a href="/blog/business-card-size-guide">business card size guide</a> covers <a href="/products/business-cards-16pt-matte">16pt matte business cards</a>. All three sit in <a href="/marketing-essentials">marketing essentials</a>.</p>
<h2>Artwork: Build to the Flat Size, Not the Folded Size</h2>
<p>For this product, send a print-ready PDF in CMYK at 300 dpi, with a <strong>1/16 inch (about 1.6 mm) bleed on all four sides</strong>. Build the file to the <strong>flat size</strong>, not the folded size, and mark where the folds go. Keep anything you cannot afford to lose away from the trim and the fold lines.</p>
<p>That bleed rule is specific to this brochure (and to the matching flyers). The site-wide <a href="/artwork-guidelines">artwork guidelines</a> for large-format displays such as canopies, banners and backdrops say not to add bleed on those products — do not apply that large-format rule to a brochure file. Every file is checked at no charge, and a free proof goes out before printing.</p>
<p>If the rest of the booth still needs a checklist, see the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a>.</p>
<h2>How to Choose a Brochure Size</h2>
<ol>
<li>Pick the <strong>flat size</strong> from the six published options, based on how much panel area the content needs.</li>
<li>State the <strong>fold</strong> you want with the artwork. There is no published fold menu, so the proof is where that layout is locked in.</li>
<li>Add <strong>scoring</strong> if the fold runs through a solid or dark area.</li>
<li>Choose <strong>4/0 or 4/4</strong>, and build the file to the flat size with 1/16 inch bleed and the fold marks shown.</li>
</ol>
<p>We do not publish production or delivery dates on the product page; timing is confirmed with the quote. Shipping covers the United States and Canada.</p>
<h3>Frequently asked questions</h3>
<p><strong>What size brochure should I order?</strong> Order by flat size, not folded size. The six published flat sizes are 8.5 x 11, 8.5 x 14, 9 x 12, 11 x 17, 17 x 22 and 11 x 25.5 inches. The finished piece is smaller once it is folded, and that folded size is confirmed on the proof.</p>
<p><strong>What are the brochure sizes in centimetres?</strong> Rounded to the nearest centimetre: 22 x 28, 22 x 36, 23 x 30, 28 x 43, 43 x 56 and 28 x 65 cm, in the same order as the inch list above. The factor is 2.54 cm per inch. State the unit beside the size.</p>
<p><strong>What fold options are available?</strong> Folding is included, but we do not publish a fixed list of fold layouts for this product. Send the fold you want with the artwork and we confirm it on the proof before the job runs.</p>
<p><strong>Do I need scoring on a brochure?</strong> Scoring is optional. It creases the sheet before folding and helps stop the fibre cracking on this 80lb uncoated stock, especially when the fold runs through a solid or dark area of the design.</p>
<p><strong>Should I order a brochure or a flyer?</strong> Order a brochure when you need a folded piece with more than one panel. Order a flyer when you want a flat, unfolded sheet. Both use the same 80lb enviro uncoated stock; the size lists and the finishing are different.</p>
`
  },
  {
    slug: 'pop-up-display-size-guide',
    faqs: [
      { q: 'What size pop-up display do I need for a 10x10 booth?', a: 'The published starting point is a 10 ft (305 cm) wall along the back of a standard 10x10. Choose a height from 6.6, 7.4 or 8.2 ft after you check the venue\'s height limit.' },
      { q: 'What size pop-up display do I need for a 10x20 booth?', a: 'The published starting point is a 20 ft (610 cm) wall. The same three heights apply. If the organisers have given you a wall length between 10 and 20 ft, the published intermediate widths are 13 ft and 16.4 ft.' },
      { q: 'How tall is a pop-up display?', a: 'The kits are published at 6.6, 7.4 or 8.2 ft tall (201, 226 or 250 cm). We do not publish a ceiling-clearance rule, so confirm the venue height before you choose.' },
      { q: 'Is a pop-up display the same as a tension fabric display?', a: 'No. A pop-up, as described on the category page, uses an accordion or modular frame with panel graphics. A tension fabric display uses one stretch graphic over a tube frame. Size each product from its own page; the widths in this guide are the kit widths published on the pop-up displays page.' },
      { q: 'How large is the packed kit?', a: 'A full kit with graphics is published at about 72 to 80 lb, in a carry bag of roughly 43 x 14 x 8 inches. Plan on a cart, and on checked freight rather than a shoulder carry.' }
    ],
    title: 'Pop Up Display Size Guide: 10x10 or 10x20 Booths',
    excerpt:
      'Match a 10 ft or 20 ft pop-up backwall to a 10x10 or 10x20 booth, with published kit widths and heights in feet and centimetres.',
    tags: ['Buying Guide', 'Displays'],
    seo: {
      title: 'Pop Up Display Size Guide: 10 & 20 ft',
      description:
        'Pop up display size guide: match a 10 ft or 20 ft backwall to a 10x10 or 10x20 booth, see kit widths and heights in feet and cm, and compare straight vs curved.'
    },
    coverUrl: '/images/og/seg-kits__apex-seg-modular-kit-a-main.jpg',
    publishedAt: '2026-11-25T00:00:00.000Z',
    updatedAt: '2026-11-25T00:00:00.000Z',
    html: `
<p><strong>Match the backwall to the booth: a 10 ft (305 cm) wall fills the back of a standard 10x10, and a 20 ft (610 cm) wall spans a 10x20.</strong> That rule is published on our <a href="/pop-up-displays">pop up displays</a> page. The modular kits stocked there also come in 13 ft and 16.4 ft widths (396 and 500 cm), at 6.6, 7.4 or 8.2 ft tall (201, 226 or 250 cm), so the wall can be sized to the space you have actually booked.</p>
<h2>Pop Up Display Sizes: Widths and Heights</h2>
<p>On that category page, a pop-up display is described as a portable backwall — an accordion-style frame that expands into a straight or curved wall, with fabric or printed graphic panels across the front. The same page then lists the kits actually stocked: modular SEG (silicone-edge graphic) kits, quoted per order, in the widths and heights below. This guide uses those published kit dimensions. We do not publish a separate size chart for a classic accordion-frame pop-up with magnetic or hook-and-loop panels, so do not invent panel counts or &quot;3x3&quot; / &quot;4x3&quot; frame sizes from this article.</p>
<table>
<thead>
<tr>
<th>Published kit width</th>
<th>Feet</th>
<th>Centimetres (rounded)</th>
<th>Typical match, as published</th>
</tr>
</thead>
<tbody>
<tr>
<td>Standard 10x10 back wall</td>
<td>10 ft</td>
<td>305 cm</td>
<td>Back of a 10x10 booth</td>
</tr>
<tr>
<td>Intermediate width</td>
<td>13 ft</td>
<td>396 cm</td>
<td>When the booked space is between 10 and 20 ft</td>
</tr>
<tr>
<td>Intermediate width</td>
<td>16.4 ft</td>
<td>500 cm</td>
<td>When the booked space is between 10 and 20 ft</td>
</tr>
<tr>
<td>Standard 10x20 back wall</td>
<td>20 ft</td>
<td>610 cm</td>
<td>Spans a 10x20 booth</td>
</tr>
</tbody>
</table>
<table>
<thead>
<tr>
<th>Published kit height</th>
<th>Feet</th>
<th>Centimetres (rounded)</th>
</tr>
</thead>
<tbody>
<tr>
<td>Lower height</td>
<td>6.6 ft</td>
<td>201 cm</td>
</tr>
<tr>
<td>Mid height</td>
<td>7.4 ft</td>
<td>226 cm</td>
</tr>
<tr>
<td>Taller height</td>
<td>8.2 ft</td>
<td>250 cm</td>
</tr>
</tbody>
</table>
<p>One foot is 12 inches, and each inch is 2.54 cm, so a foot is 30.48 cm. The centimetre figures are rounded to the nearest centimetre (10 × 30.48 = 304.8 cm, shown as 305; 13 × 30.48 = 396.24 cm, shown as 396; 16.4 × 30.48 = 499.872 cm, shown as 500; 20 × 30.48 = 609.6 cm, shown as 610; 6.6 × 30.48 = 201.168 cm, shown as 201; 7.4 × 30.48 = 225.552 cm, shown as 226; 8.2 × 30.48 = 249.936 cm, shown as 250). Put the width and the height in one unit, and say which unit it is. Keep the 16.4 ft width as 16.4, not 16.</p>
<h2>What Size Pop Up Display for a 10x10 or 10x20 Booth?</h2>
<p>Start with the booth you have booked, not with a preferred graphic size.</p>
<ul>
<li>For a <strong>10x10 booth</strong>, the published starting point is a <strong>10 ft</strong> wall along the back.</li>
<li>For a <strong>10x20 booth</strong>, the published starting point is a <strong>20 ft</strong> wall.</li>
</ul>
<p>If the organisers have given you a different back-wall length, the 13 ft and 16.4 ft kit widths are the published options between those two standards. We do not publish a size for an 8x8, 10x15 or island booth on this category page, so do not treat those footprints as a listed kit width. Measure the booked wall, then pick the published width that fits it.</p>
<p>Height is a separate choice: <strong>6.6, 7.4 or 8.2 ft</strong>. We do not publish a hall-ceiling clearance chart, a hanging-point height, or a rule for which height a given venue allows. Check the venue's height limit first, then choose one of the three published heights that stays under it.</p>
<p>For layout help around the rest of the booth, see the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> and the <a href="/blog/trade-show-booth-design-guide">trade show booth design guide</a>.</p>
<h2>Straight or Curved: The Other Size Decision</h2>
<p>Width and height are not the only shape choice. The category page asks you to decide <strong>straight or curved</strong> first:</p>
<ul>
<li>A <strong>straight</strong> wall maximises flat graphic area for text and product shots.</li>
<li>A <strong>curved</strong> wall reads softer from an angle and hides the booth corners.</li>
</ul>
<p>We do not publish a radius, a depth, or a footprint difference between the straight and curved versions, so do not plan the aisle clearance from a figure that is not on the page. If the booth is shallow, say so on the quote and confirm the standing depth on the proof.</p>
<h2>How These Kits Are Built (and How That Affects Size)</h2>
<p>The kits on the pop-up displays page use modular, tool-free snap-fit construction with SEG fabric graphics — a sewn silicone edge that presses into the frame groove — and integrated LED illumination. Kit A adds an illuminated archway and a display counter; the differences between Kit A, B and C are covered in the <a href="/blog/seg-modular-kit-a-vs-b-vs-c">SEG modular kit A vs B vs C</a> guide, and Kit A itself is listed as <a href="/products/seg-modular-trade-show-kit-a">Trade Show SEG Modular Kit A</a>.</p>
<p>Graphics are full-colour dye sublimation on flame-retardant 200g backlit fabric, and they are replaceable. Because the panels are backlit, the category page notes that solid dark areas stay dark and fine reversed type can bloom — the free proof is where you check that. This post does not add artwork sizes beyond the published widths and heights; build the graphic to the size you are quoted.</p>
<p>A full kit with graphics weighs about <strong>72 to 80 lb</strong> (about 33 to 36 kg) and packs into a carry bag of roughly <strong>43 x 14 x 8 inches</strong> (109 x 36 x 20 cm). Plan for a cart rather than a shoulder carry. We do not publish a packed weight for the frame alone, or a shipping-case size besides that bag figure.</p>
<h2>Pop Up vs Tension Fabric vs a Retractable Banner</h2>
<p>Size a pop-up as a <strong>backwall</strong>. That is a different job from a banner stand in the aisle or a fabric wall on a tube frame:</p>
<ul>
<li>A <a href="/tension-fabric-displays">tension fabric display</a> uses one stretch graphic over a tube frame. The pop-up page describes that option as lighter and fully seamless, and says to pick pop-up for speed and durability, or fabric for the lightest, most seamless wall. Use the tension-fabric category and the <a href="/blog/trade-show-backdrop-size-guide">trade show backdrop size guide</a> when you are sizing that kind of wall, not the kit widths above.</li>
<li>A retractable banner is a narrow stand, not a booth-width backwall. If you need an aisle graphic, see <a href="/blog/what-size-retractable-banner">what size retractable banner to buy</a> rather than stretching a banner-stand size across a 10 ft wall.</li>
</ul>
<p>Do not use this size guide to pick a <a href="/custom-canopies">custom canopy tent</a>. A pop-up canopy tent is a different product and a different keyword.</p>
<h2>How to Choose a Pop Up Display Size</h2>
<ol>
<li>Confirm the <strong>booth footprint</strong> you have booked (10x10, 10x20, or another width).</li>
<li>Pick a published <strong>width</strong>: 10 ft for a standard 10x10 back wall, 20 ft for a 10x20, or 13 / 16.4 ft if the booked wall falls between them.</li>
<li>Pick a published <strong>height</strong>: 6.6, 7.4 or 8.2 ft, after you know the venue's height limit.</li>
<li>Choose <strong>straight or curved</strong>.</li>
<li>If you need an archway, side panels or a counter, use the kit comparison to choose Kit A, B or C, and request a quote — these kits are quoted per order, not priced from a rate card.</li>
</ol>
<p>We do not publish production or delivery dates on the category page; timing is confirmed with the quote. These kits ship across the United States and Canada.</p>
<h3>Frequently asked questions</h3>
<p><strong>What size pop-up display do I need for a 10x10 booth?</strong> The published starting point is a 10 ft (305 cm) wall along the back of a standard 10x10. Choose a height from 6.6, 7.4 or 8.2 ft after you check the venue's height limit.</p>
<p><strong>What size pop-up display do I need for a 10x20 booth?</strong> The published starting point is a 20 ft (610 cm) wall. The same three heights apply. If the organisers have given you a wall length between 10 and 20 ft, the published intermediate widths are 13 ft and 16.4 ft.</p>
<p><strong>How tall is a pop-up display?</strong> The kits are published at 6.6, 7.4 or 8.2 ft tall (201, 226 or 250 cm). We do not publish a ceiling-clearance rule, so confirm the venue height before you choose.</p>
<p><strong>Is a pop-up display the same as a tension fabric display?</strong> No. A pop-up, as described on the category page, uses an accordion or modular frame with panel graphics. A tension fabric display uses one stretch graphic over a tube frame. Size each product from its own page; the widths in this guide are the kit widths published on the pop-up displays page.</p>
<p><strong>How large is the packed kit?</strong> A full kit with graphics is published at about 72 to 80 lb, in a carry bag of roughly 43 x 14 x 8 inches. Plan on a cart, and on checked freight rather than a shoulder carry.</p>
`
  },
  {
    slug: 'custom-banner-size-guide',
    faqs: [
      { q: 'How large can a custom banner be printed?', a: 'Vinyl and mesh banners print up to 50 ft (15.2 m) on one side, at any size you enter. The 9oz fabric banner runs up to 8 ft (244 cm) on one side. Price is by the square foot, so you are not limited to stock sizes.' },
      { q: 'What size should I order for a booth or an event banner?', a: 'Order the width and height of the space the banner will hang in — a booth frame, a table or the back of a canopy are the placements listed on the category page. There is no separate published "booth size" list. If you need a standing aisle graphic instead, use a retractable banner stand and its size guide.' },
      { q: 'Do vinyl banners come in standard sizes?', a: 'You can enter any width and height, up to the material maximum. Price is by the square foot, and the quote is for the exact size rather than a rounded stock format. We do not publish a required set of standard SKUs.' },
      { q: 'How are hanging banners finished?', a: 'Vinyl and mesh include a welded hem and grommets every 2 ft (61 cm), ready to tie off. The fabric banner has sewn hemmed edges for indoor hanging. Ties, ropes and frames are not listed as part of the banner.' },
      { q: 'Which size and material should I use on an outdoor fence?', a: 'Measure the run, then choose mesh when the banner will sit on an exposed fence, because the perforations let roughly 30 percent of the wind pass through. The published longest side is still 50 ft. Tie off every grommet, not only the corners.' },
      { q: 'How do I prepare artwork for a custom banner size?', a: 'Build a single-page PDF or JPEG to the finished size you entered, in CMYK, at 150 dpi or higher for raster art, with fonts outlined and with no crop marks or bleed. We check the file at no charge and send a free proof before printing.' }
    ],
    title: 'Custom Banner Size Guide: Vinyl, Fabric, and Outdoor Sizes',
    excerpt:
      'Enter any width and height, up to 50 ft for vinyl or 8 ft for fabric, with hems, grommets, and how to size indoor and outdoor banners.',
    tags: ['Buying Guide', 'Banners'],
    seo: {
      title: 'Custom Banner Size Guide: Sizes',
      description:
        'Custom banner size guide: enter any width and height, up to 50 ft for vinyl or 8 ft for fabric. Hems, grommets, and how to size indoor and outdoor banners.'
    },
    coverUrl: '/images/og/banners__13oz-vinyl-banner-burger-landscape.jpg',
    publishedAt: '2026-12-02T00:00:00.000Z',
    updatedAt: '2026-12-02T00:00:00.000Z',
    html: `
<p><strong>A custom banner is printed to the exact width and height you enter.</strong> On our <a href="/banners">custom banners</a> page, vinyl and mesh banners can run up to 50 ft (15.2 m) on one side, and the 9oz fabric banner can run up to 8 ft (244 cm) on one side. Price is by the square foot, so an odd size is quoted at the same rate as a familiar one and is not rounded up to a stock format.</p>
<h2>Custom Banner Sizes: What Is Published</h2>
<p>The size you order is the finished size you enter. We do not publish a catalogue of required widths and heights, a default &quot;standard banner,&quot; or a separate graphic-area size that deducts the hem. Enter the hanging width and the hanging height of the space, in one unit, and say which unit you used.</p>
<table>
<thead>
<tr>
<th>What is published</th>
<th>Limit</th>
<th>Also written as</th>
</tr>
</thead>
<tbody>
<tr>
<td>Vinyl or mesh, longest side</td>
<td>50 ft</td>
<td>15.2 m</td>
</tr>
<tr>
<td>9oz fabric banner, longest side</td>
<td>8 ft</td>
<td>244 cm</td>
</tr>
<tr>
<td>Vinyl and mesh grommet spacing</td>
<td>every 2 ft</td>
<td>every 61 cm</td>
</tr>
</tbody>
</table>
<p>The metre and centimetre figures are the published foot measurements converted at 12 inches to a foot and 2.54 cm to an inch, then rounded (50 × 12 × 2.54 = 1,524 cm, shown as 15.2 m; 8 × 12 × 2.54 = 243.84 cm, shown as 244 cm; 2 × 12 × 2.54 = 60.96 cm, shown as 61 cm).</p>
<p>A welded hem and grommets every 2 ft are included on the vinyl and mesh options, so the banner is finished ready to tie off. The fabric banner has sewn hemmed edges instead, which the category page describes as the finish for indoor hanging and travel. We do not publish a hem width, a grommet diameter, or a rule that you should order a larger size to make room for the finish, so treat the size you enter as the finished banner.</p>
<h2>How to Measure the Space for a Custom Banner</h2>
<ol>
<li>Measure the <strong>width and height of the opening or the hanging run</strong>, not the booth width and not a nearby wall you are not using.</li>
<li>Confirm the <strong>material maximum</strong>. Vinyl and mesh can take one side up to 50 ft. The 9oz fabric banner stops at 8 ft on one side, so a long fence run is not a fabric size.</li>
<li>Decide whether the banner is <strong>single-sided or double-sided</strong>. A true double-sided print is the <a href="/products/18oz-blockout-banner">18oz blockout banner</a>, which has an opaque core so two prints do not show through each other.</li>
<li>Plan the <strong>fixings</strong>. Vinyl and mesh arrive with a welded hem and grommets every 2 ft. On a fence or an exposed run, tie off every grommet rather than only the corners. We do not publish a rope, bungee or frame kit as part of the banner, so the ties or hardware are separate.</li>
</ol>
<p>If the banner will hang from a booth frame, a table or the back of a canopy — the placements listed on the category page — measure that span. If what you actually want is a floor graphic that stands in the aisle, that is a <a href="/banner-stands">banner stand</a>, not a hanging banner; size those from the <a href="/blog/what-size-retractable-banner">retractable banner size guide</a>.</p>
<h2>Vinyl, Mesh or Fabric: How Material Changes the Size Decision</h2>
<p>Material is a separate choice from size, and it is covered in full in <a href="/blog/banner-materials-explained">banner materials explained</a>. The size limits and finishes that matter when you measure are:</p>
<ul>
<li><strong><a href="/products/13oz-vinyl-banner">13oz vinyl</a></strong> is the indoor and outdoor default on the category page: 13oz scrim vinyl, full colour, UV-stable ink, any size you enter up to 50 ft on one side, welded hem and grommets every 2 ft.</li>
<li><strong><a href="/products/18oz-blockout-banner">18oz blockout</a></strong> is the heavier vinyl with an opaque grey centre. Choose it when both faces must stay opaque. The same 50 ft longest-side limit and the same welded hem and grommets apply on the category page.</li>
<li><strong><a href="/products/mesh-banner">Mesh</a></strong> is perforated so roughly 30 percent of the wind can pass through. It is the fence, scaffolding and building-wrap option. The category page still lists the 50 ft longest-side limit and grommets every 2 ft; the reason to pick mesh is the load, not a different maximum size.</li>
<li><strong><a href="/products/fabric-banner-9oz-wrinkle-free">9oz wrinkle-free fabric</a></strong> is dye-sublimated polyester with a no-glare matte finish and sewn hems. It is listed for indoor hanging, where vinyl can glare under lights. Its published longest side is 8 ft, which is the size constraint that matters here.</li>
</ul>
<p>We do not publish a thickness, a weight per finished banner, or a wind-speed rating, so do not treat one material as &quot;safe up to X mph.&quot; For a long outdoor run the category page points to 18oz for its weight or mesh for airflow, and to tying off every grommet.</p>
<h2>Indoor Banners, Outdoor Banners and Event Banners</h2>
<p>The same four materials cover the indoor, outdoor and event jobs described on the category page. The size rule does not change: enter the width and height of the space, then stay inside the material maximum.</p>
<ul>
<li><strong>Indoors</strong>, wind is not the issue and lighting is. The fabric banner is the no-glare option under spotlights. Its 8 ft longest-side limit is the one to check against a hanging beam, a booth header or a wall run.</li>
<li><strong>Outdoors</strong>, the failure point the category page names is almost never the print — it is the wind. A solid banner on an exposed fence acts like a sail, which is why mesh exists. 13oz vinyl remains the everyday indoor and outdoor default. For a long outdoor run, choose 18oz for its weight or mesh for airflow.</li>
<li><strong>At an event</strong>, a hanging banner is one of those four materials, printed to the width and height of the space, and hung from a booth frame, a table or the back of a canopy. Most booths use a hanging banner plus a retractable stand or a step and repeat, not all three. Add the hanging size to the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> so it is ordered with the rest of the kit.</li>
</ul>
<p>A <a href="/products/coroplast-signs">yard sign</a> is the ground sign on an H-stake, not a hanging banner. If the choice is between a staked sign, a hanging banner and a sidewalk frame, that is a different decision than size.</p>
<h2>Hems, Grommets and How the Banner Is Finished</h2>
<p>Vinyl and mesh are finished with a welded hem and grommets every 2 ft, and that finish is included. The fabric banner is finished with sewn hemmed edges. We do not publish a diagram of grommet placement on the short side, a count of grommets for a given length, or an option to omit them, so do not assume a grommet in a specific corner until it is confirmed on the proof.</p>
<p>Price is by the square foot, with a minimum charge per banner. The configurator on the category page quotes the exact size you enter.</p>
<h2>Artwork: Build to the Size You Entered</h2>
<p>Build the file to the finished width and height you are ordering. Our <a href="/artwork-guidelines">artwork guidelines</a> for banners ask for a single-page PDF or JPEG, in CMYK, at 150 dpi or higher for raster artwork, with fonts outlined, no crop marks and no bleed, and a maximum upload of 300MB. Working files such as AI or EPS need exporting to a single-page PDF with fonts outlined first. Every file is checked at no charge, and a free proof is sent before printing. Nothing goes to production until the proof is approved.</p>
<p>For vinyl banners, artwork approved before 12pm PST goes into production the same business day, and artwork approved before 4pm PST goes into production the next business day. Shipping is separate, and the charge depends on destination, size and weight. Custom banners ship across the United States and Canada. There is no storefront and no will-call pickup; the order ships to a business, venue or hotel address.</p>
<p>We do not publish a recommended letter height for a given viewing distance on the banners pages, so do not treat any rule of thumb in this guide as a measured spec. If type has to read from a distance, keep the message short and confirm it on the proof.</p>
<h2>How to Choose a Custom Banner Size</h2>
<ol>
<li>Measure the hanging width and height of the actual space.</li>
<li>Pick the material for the job (indoor light, double-sided, or wind), then check that material's longest-side limit: 50 ft for vinyl or mesh, 8 ft for fabric.</li>
<li>Enter those exact measurements. You are not limited to stock formats.</li>
<li>Plan to use the included grommets on vinyl and mesh, and to tie off every one on an exposed run.</li>
<li>Send artwork built to the ordered size, and approve the free proof before the banner is printed.</li>
</ol>
<p>If the graphic has to stand on the floor in an aisle, switch to a retractable stand and use that size guide instead of this one.</p>
<h3>Frequently asked questions</h3>
<p><strong>How large can a custom banner be printed?</strong> Vinyl and mesh banners print up to 50 ft (15.2 m) on one side, at any size you enter. The 9oz fabric banner runs up to 8 ft (244 cm) on one side. Price is by the square foot, so you are not limited to stock sizes.</p>
<p><strong>What size should I order for a booth or an event banner?</strong> Order the width and height of the space the banner will hang in — a booth frame, a table or the back of a canopy are the placements listed on the category page. There is no separate published &quot;booth size&quot; list. If you need a standing aisle graphic instead, use a retractable banner stand and its size guide.</p>
<p><strong>Do vinyl banners come in standard sizes?</strong> You can enter any width and height, up to the material maximum. Price is by the square foot, and the quote is for the exact size rather than a rounded stock format. We do not publish a required set of standard SKUs.</p>
<p><strong>How are hanging banners finished?</strong> Vinyl and mesh include a welded hem and grommets every 2 ft (61 cm), ready to tie off. The fabric banner has sewn hemmed edges for indoor hanging. Ties, ropes and frames are not listed as part of the banner.</p>
<p><strong>Which size and material should I use on an outdoor fence?</strong> Measure the run, then choose mesh when the banner will sit on an exposed fence, because the perforations let roughly 30 percent of the wind pass through. The published longest side is still 50 ft. Tie off every grommet, not only the corners.</p>
<p><strong>How do I prepare artwork for a custom banner size?</strong> Build a single-page PDF or JPEG to the finished size you entered, in CMYK, at 150 dpi or higher for raster art, with fonts outlined and with no crop marks or bleed. We check the file at no charge and send a free proof before printing.</p>
`
  },
  {
    slug: 'how-to-design-a-custom-table-runner',
    faqs: [
      { q: 'Can I get a table runner with my logo?', a: 'Yes. Send your logo as a vector file (AI, EPS or PDF) with fonts outlined, and we print it full colour on the runner. You can place it once at the front, repeat it along the length, or print a full design edge to edge. The free proof shows where it will land.' },
      { q: 'Where should the logo sit on a trade show table runner?', a: 'Start with a single logo at the aisle end if the rest of the table will be covered by products or if a table cover already carries a front-panel mark. Choose a repeat when you want the branding to still read around those objects. There is no published placement grid; confirm the position on the proof.' },
      { q: 'Can I use a table runner and a table cover together?', a: 'Yes. The cover brands the sides and can hide storage; the runner adds a band on the top. Order both to the same table length. If the cover already has a large front logo, keep the runner mark smaller or place it once at the aisle end so the two do not compete.' },
      { q: 'What artwork file do you need?', a: 'A print-ready vector file (AI, EPS or PDF) with fonts converted to outlines, or a high-resolution CMYK image for a photographic design. We check every file at no charge and send a free proof before printing.' },
      { q: 'How do I clean a printed table runner?', a: 'Fabric and finish are confirmed with your quote, so the product page does not publish a wash method. Ask for the care note when the fabric for your runner is confirmed. Do not assume the machine-wash instructions for pleated or stretch table covers apply to the runner.' },
      { q: 'Do you ship custom table runners to the United States and Canada?', a: 'Yes. Delivery cost and timing are confirmed with the quote. Production timing is also confirmed with the quote, not as a published same-day cutoff on this product.' }
    ],
    title: 'How to Design a Custom Table Runner: Logo Placement and Artwork',
    excerpt:
      'Place your logo once at the front, repeat it along the length, or print edge to edge — then approve a proof that shows where it lands.',
    tags: ['Buying Guide', 'Table Covers'],
    seo: {
      title: 'Table Runner Logo Placement Guide',
      description:
        'Design a custom table runner: place a logo once at the front, repeat it along the length, or print edge to edge. Artwork, proof, and pairing with a table cover.'
    },
    coverUrl: '/images/table-covers/custom-table-runner-trade-show.webp',
    publishedAt: '2026-12-02T00:00:00.000Z',
    updatedAt: '2026-12-02T00:00:00.000Z',
    html: `
<p><strong>A custom table runner can carry your logo once at the front of the table, repeated along the length, or as a full design edge to edge.</strong> Those are the three print layouts published on our <a href="/products/custom-table-runner">custom table runner</a> page. The quote comes back with a free proof that shows where the logo lands, and nothing is printed until that proof is approved.</p>
<p>This is a design and artwork guide, not a sizing chart. For length and width — 72 inch (183 cm) or 96 inch (244 cm) lengths for 6 ft and 8 ft tables, widths of 14, 18, 24 or 30 inches (36, 46, 61 or 76 cm), or a custom size — use the <a href="/blog/table-runner-size-guide">table runner size guide</a>.</p>
<h2>The Three Print Layouts</h2>
<p>The print is full colour. Fabric and finish are confirmed with the quote, so this page does not pick a fabric for you or publish a wash method.</p>
<h3>Logo once at the front</h3>
<p>Place a single logo (or a short wordmark) at the aisle end of the table, where someone walking up first sees it. This is the cleanest layout when the rest of the runner stays plain, and it is the layout to start from when a <a href="/table-covers">table cover</a> already carries a large logo on the front panel. Keep the logo high enough on the band that a brochure holder or a laptop will not sit on top of it.</p>
<h3>Logo repeated along the length</h3>
<p>Repeat the same mark down the runner so the branding still reads when products, a literature stand or a demo occupy part of the top. Spacing is not published as a fixed grid on the product page, so do not assume a set number of repeats per foot. Mark how you want it to repeat on the quote, and confirm the spacing on the proof.</p>
<h3>A full design edge to edge</h3>
<p>Run colour, a pattern or a photograph across the whole runner. This is the layout when the runner itself is the graphic, not only a vehicle for a small mark. Keep any essential type or logo away from the area you already know will sit under products. Edge-to-edge still has to fit the length and width you order; it does not change the published sizes.</p>
<p>The product page lists trade show tables, vendor and craft-fair tables, and conference, registration and sponsor tables as the usual jobs. The same three layouts apply to each of them. The right choice depends on how much of the top will stay visible, not on the event type.</p>
<h2>Plan for What Sits on the Table</h2>
<p>A runner is a strip laid along the top, and it is meant to sit under products or a brochure holder. That is useful, but it also hides part of the design.</p>
<ul>
<li>Sketch the objects that will live on the table — a laptop, a literature stand, samples, a card bowl — before you send artwork.</li>
<li>Keep the main logo and any line of text out of those footprints. A repeated logo has a better chance of still reading if one repeat is covered; a single front logo has no second chance if a display sits on it.</li>
<li>If you are not sure which table the venue will supply, confirm the length with exhibitor services before the proof is approved. A design built for a 72 inch runner will not be the same placement on a 96 inch runner.</li>
</ul>
<p>We do not publish a safe &quot;logo zone&quot; in inches, a minimum logo size, or a type-size chart, so the proof is where you see whether the mark reads at the width you chose.</p>
<h2>Using a Runner With a Table Cover</h2>
<p>A runner works on its own or on top of a table cover. A cover (a draped <a href="/products/pleated-table-covers">pleated throw</a> or a fitted <a href="/products/stretch-table-covers">stretch cover</a>) goes over the whole table and hangs down the sides, which hides storage and puts a logo on the front panel. A runner is only the band on the top. The product FAQ is direct: choose a cover to hide storage and brand the whole table; choose a runner to add a branded accent and keep the table visible.</p>
<p>When you use both, order them to the same table so the lengths line up. If the cover already has a large front-panel logo, a single logo at the aisle end of the runner, or a small repeat, is less likely to compete than a second large mark. Care is not the same for both products: pleated and stretch covers are published as dye-sublimated, machine-washable polyester; the runner's fabric and finish, and any care note, are confirmed with the quote. Do not assume the cover wash method applies to the runner.</p>
<p>For cover sizes and the draped-versus-fitted choice, see <a href="/blog/6ft-vs-8ft-table-cover">6 ft vs 8 ft table covers</a> and <a href="/blog/pleated-vs-stretch-table-cover">pleated vs stretch table covers</a>. For whether the runner should sit flush or hang over the ends, stay on the size guide.</p>
<h2>Artwork Files and the Free Proof</h2>
<p>Send a print-ready vector file (AI, EPS or PDF) with fonts converted to outlines. A high-resolution CMYK image works for a photographic or edge-to-edge design. Every file is checked at no charge, and a free proof is sent before anything is printed. The proof is the place you confirm:</p>
<ul>
<li>which of the three layouts you chose</li>
<li>where the logo sits relative to the front edge and the sides</li>
<li>that nothing important falls under the objects you plan to set on the table</li>
</ul>
<p>If the first proof is not right, say what should move — further toward the aisle, smaller repeats, more clear space in the centre — and wait for a revised proof. Production and delivery timing are confirmed with the quote. Runners ship across the United States and Canada.</p>
<p>The product-page file list (AI, EPS or PDF, or a high-resolution CMYK image) is the one to follow for this product. The site-wide <a href="/artwork-guidelines">artwork guidelines</a> still apply for colour (build in CMYK; convert Pantone and spot colours before sending) and for the free proof. If exact brand-colour matching matters, say so on the quote so it can be confirmed on the proof. We do not publish a guaranteed pantone match, a minimum dpi for the runner, or a bleed requirement on this product, so do not add crop marks or a bleed unless the proof asks for them.</p>
<h2>How to Brief the Design Before You Order</h2>
<ol>
<li>Confirm the <strong>table length and the runner width</strong> from the size guide, or ask for a custom size.</li>
<li>Pick one of the <strong>three layouts</strong>: logo once at the front, a repeat along the length, or a full design edge to edge.</li>
<li>Note <strong>what will sit on the table</strong>, and keep the main mark clear of those areas.</li>
<li>If you are also ordering a cover, decide which piece carries the large logo so the two do not compete.</li>
<li>Send the artwork in the formats above, then approve the proof before the runner is printed.</li>
</ol>
<p>If you are building the rest of the booth at the same time, add the runner to the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> so it is quoted with the banner stand or the cover.</p>
<h3>Frequently asked questions</h3>
<p><strong>Can I get a table runner with my logo?</strong> Yes. Send your logo as a vector file (AI, EPS or PDF) with fonts outlined, and we print it full colour on the runner. You can place it once at the front, repeat it along the length, or print a full design edge to edge. The free proof shows where it will land.</p>
<p><strong>Where should the logo sit on a trade show table runner?</strong> Start with a single logo at the aisle end if the rest of the table will be covered by products or if a table cover already carries a front-panel mark. Choose a repeat when you want the branding to still read around those objects. There is no published placement grid; confirm the position on the proof.</p>
<p><strong>Can I use a table runner and a table cover together?</strong> Yes. The cover brands the sides and can hide storage; the runner adds a band on the top. Order both to the same table length. If the cover already has a large front logo, keep the runner mark smaller or place it once at the aisle end so the two do not compete.</p>
<p><strong>What artwork file do you need?</strong> A print-ready vector file (AI, EPS or PDF) with fonts converted to outlines, or a high-resolution CMYK image for a photographic design. We check every file at no charge and send a free proof before printing.</p>
<p><strong>How do I clean a printed table runner?</strong> Fabric and finish are confirmed with your quote, so the product page does not publish a wash method. Ask for the care note when the fabric for your runner is confirmed. Do not assume the machine-wash instructions for pleated or stretch table covers apply to the runner.</p>
<p><strong>Do you ship custom table runners to the United States and Canada?</strong> Yes. Delivery cost and timing are confirmed with the quote. Production timing is also confirmed with the quote, not as a published same-day cutoff on this product.</p>
`
  },
  {
    slug: 'yard-signs-vs-banners-vs-a-frame-signs',
    faqs: [
      { q: 'When should I use a yard sign instead of a banner?', a: 'Use a yard sign when the graphic has to stand in the ground or work as a light rigid board for directionals, aisle markers, sponsor boards, or parking and check-in. Use a hanging banner when the graphic has to span a fence, a storefront, a booth frame or a canopy back, especially any run wider than 48 × 96 inches.' },
      { q: 'Can a yard sign be used outdoors?', a: 'Yes, for an event or a short run. The sheet is 4mm coroplast and the ink is UV printed direct to it. A rated outdoor lifespan is not published, and these are not permanent exterior signs. An optional 10 × 30 inch steel H-stake holds one in the ground.' },
      { q: 'What is the difference between an A-frame sign and a yard sign?', a: 'A yard sign is a coroplast sheet that stands on an H-stake or hangs from grommets. An A-frame is a folding two-panel sidewalk sign that stands on the pavement, reads from both sides, and folds flat. The A-frame also has replaceable panels, so the message can change without a new frame.' },
      { q: 'Which option is best for a fence?', a: 'A mesh banner. It is perforated so roughly 30 percent of the wind can pass through, and vinyl or mesh can run up to 50 ft on one side. Tie off every grommet, not only the corners. A yard sign can hang on a fence with optional grommets, but only up to 48 × 96 inches, and it is a rigid sheet.' },
      { q: 'Can I use more than one of these at the same event?', a: 'Yes. They do different jobs. A typical split is H-stake yard signs for parking and check-in, a hanging banner on the booth or canopy, and an A-frame at the entrance. Order each one to the size and finish published on its own page.' },
      { q: 'Do these signs ship to the United States and Canada?', a: 'Yes. Yard signs, banners and A-frame signs all ship to both countries. Banner shipping is calculated from destination, size and weight. Yard sign shipping is calculated separately at checkout. A-frame delivery cost and timing are confirmed with the quote.' }
    ],
    title: 'Yard Signs vs Banners vs A-Frame Signs: Which One Do You Need?',
    excerpt:
      'Staked coroplast yard signs, hanging vinyl or mesh banners, and folding A-frame sidewalk signs — how to pick the one that fits the spot.',
    tags: ['Buying Guide', 'Rigid Signs'],
    seo: {
      title: 'Yard Signs vs Banners vs A-Frames',
      description:
        'Yard signs, hanging banners, or A-frame signs: compare staked coroplast, hanging vinyl or mesh, and sidewalk frames, then pick the sign that fits the spot.'
    },
    coverUrl: '/images/og/signs__coroplast-signs-booth-directional.jpg',
    publishedAt: '2026-12-02T00:00:00.000Z',
    updatedAt: '2026-12-02T00:00:00.000Z',
    html: `
<p><strong>A yard sign stands in the ground, a banner hangs, and an A-frame stands on the pavement.</strong> Those are three different jobs, even when the message on them is the same. This guide compares the three options we sell — <a href="/products/coroplast-signs">custom yard signs</a> (4mm coroplast on an optional H-stake), <a href="/banners">custom banners</a> (vinyl, blockout, mesh or fabric, finished ready to hang), and <a href="/products/a-frame-sign">A-frame signs</a> (a folding sidewalk frame with replaceable panels) — so you can pick the one that fits the spot. Sizes, materials and artwork still live in the dedicated guides linked below; this page is the choice between products.</p>
<h2>Quick Comparison</h2>
<table>
<thead>
<tr>
<th>&nbsp;</th>
<th>Yard sign</th>
<th>Hanging banner</th>
<th>A-frame sign</th>
</tr>
</thead>
<tbody>
<tr>
<td>What it is</td>
<td>A 4mm coroplast sheet that stands on a stake or hangs from grommets</td>
<td>A printed vinyl, mesh or fabric graphic you tie or hang</td>
<td>A folding two-panel sidewalk frame with printed inserts</td>
</tr>
<tr>
<td>Typical place</td>
<td>Lawn, verge, parking or check-in; also booth directionals and aisle markers</td>
<td>Booth frame, table, canopy back, fence, wrap or wall</td>
<td>Pavement outside a door, event entrance or registration</td>
</tr>
<tr>
<td>How it stands</td>
<td>Optional 10 × 30 inch (25 × 76 cm) steel H-stake, or No. 2 brass grommets; neither is included unless you add it</td>
<td>Vinyl and mesh: welded hem and grommets every 2 ft (61 cm). Fabric: sewn hems</td>
<td>The frame stands in an A and folds flat. No weights, anchors or lock unless you ask for them</td>
</tr>
<tr>
<td>Sides</td>
<td>Single sided (4/0, back left white) or double sided (4/4)</td>
<td>Single sided, or true double-sided on 18oz blockout</td>
<td>Both faces printed, same or different artwork</td>
</tr>
<tr>
<td>Outdoor use</td>
<td>Event and short-run outdoor use; no rated outdoor lifespan is published</td>
<td>13oz vinyl is the indoor/outdoor default; mesh for wind on a fence; fabric is listed for indoor hanging</td>
<td>Indoor or outdoor; bring it in during strong wind</td>
</tr>
<tr>
<td>Size range</td>
<td>Cut to the size you enter, from 6 × 6 in up to 48 × 96 in (15 × 15 cm up to 122 × 244 cm)</td>
<td>Any width and height you enter; vinyl and mesh up to 50 ft (15.2 m) on one side, fabric up to 8 ft (244 cm)</td>
<td>Panels 18 × 24 in or 24 × 36 in (46 × 61 cm or 61 × 91 cm), or a custom size</td>
</tr>
</tbody>
</table>
<p>The centimetre and metre figures are the published inch and foot sizes converted at 2.54 cm to an inch and rounded (10 × 2.54 = 25.4 cm, shown as 25 cm; 30 × 2.54 = 76.2 cm, shown as 76 cm; 6 × 2.54 = 15.24 cm, shown as 15 cm; 48 × 2.54 = 121.92 cm, shown as 122 cm; 96 × 2.54 = 243.84 cm, shown as 244 cm; 18 × 2.54 = 45.72 cm, shown as 46 cm; 24 × 2.54 = 60.96 cm, shown as 61 cm; 36 × 2.54 = 91.44 cm, shown as 91 cm).</p>
<h2>When a Yard Sign Is the Right Choice</h2>
<p>Choose a yard sign when the message has to stand in the ground, or when you need a light rigid board you can carry in with a booth kit. Ours are 4mm corrugated plastic, printed direct with UV ink in a matte finish, and cut to the size you enter.</p>
<p>Listed uses on the product page are booth directional signs, aisle markers, sponsor boards, and parking or check-in signs on an H-stake outside the venue. Double sided is the option when an aisle or a driveway should read from both directions; the artwork then has to be two files, one per face.</p>
<p>Mounting is optional finishing, not a default: add the 10 × 30 inch steel H-stake to stand the sign in the ground, or No. 2 brass grommets to hang or tie it to a frame or a fence. The sign ships flat, with no frame, post or wall fixings unless you specify them.</p>
<p>Outdoors, treat these as event and short-run signs. The ink is UV printed direct to the sheet, so there is no laminated surface layer to lift at the edges, but a rated outdoor lifespan is not published, and they are not specified as permanent exterior panels. For size and lettering, use the <a href="/blog/yard-sign-size-guide">yard sign size guide</a>. If the question is coroplast versus PVC or aluminum, that is the <a href="/blog/coroplast-vs-pvc-vs-aluminum-signs">rigid sign materials comparison</a>, not this page. Other rigid options live on <a href="/rigid-signs">rigid signs</a>.</p>
<h2>When a Hanging Banner Is the Right Choice</h2>
<p>Choose a banner when the graphic has to span a width a yard sign cannot — a fence, a storefront, a booth header, a canopy back or a wall. <a href="/banners">Custom banners</a> print to the exact width and height you enter, priced by the square foot, up to 50 ft on one side for vinyl or mesh, and up to 8 ft on one side for fabric.</p>
<ul>
<li><strong>13oz scrim vinyl</strong> is the everyday indoor and outdoor default.</li>
<li><strong>18oz blockout</strong> is the choice for a true double-sided banner, because the opaque core stops the two prints showing through each other.</li>
<li><strong>Mesh</strong> is the fence and wrap option; its perforations let roughly 30 percent of the wind pass through.</li>
<li><strong>9oz wrinkle-free fabric</strong> is the indoor, no-glare matte option, with sewn hems rather than grommets.</li>
</ul>
<p>On an exposed fence, a solid banner acts like a sail, which is why mesh exists, and why the category page says to tie off every grommet rather than only the corners. A yard sign with grommets can hang on a fence too, but only up to 48 × 96 inches, and it is a rigid sheet, not a long run of fabric or vinyl.</p>
<p>For how to enter the size, use the <a href="/blog/custom-banner-size-guide">custom banner size guide</a>. For the material choice, use <a href="/blog/banner-materials-explained">banner materials explained</a>. If what you want is a floor graphic that stands in an aisle, that is a retractable banner stand, not a hanging banner.</p>
<h2>When an A-Frame Sign Is the Right Choice</h2>
<p>Choose an A-frame when the sign has to stand on a pavement or at an entrance and come back inside at the end of the day. It is two printed panels on a hinged frame, readable from both sides, and it folds flat for the show case or the storeroom.</p>
<p>24 × 36 inches is the pavement size meant to be read from a few steps away; 18 × 24 inches suits a counter, doorway or event table. A custom panel size is quoted when those two do not fit. Both faces can carry the same artwork or two different messages. The panels are replaceable inserts, so a new offer or a new event is a new set of panels rather than a new frame. Spare panels can be added to the first order if you rotate messages.</p>
<p>It can be used indoors or outdoors. Place it where it cannot be knocked into foot traffic, and bring it in during strong wind. If it will stay out overnight or in a wet climate, say so on the quote so the frame and panel material can be recommended. Weights, anchors and a lock are not included unless you ask for them.</p>
<p>In everyday use, &quot;A-frame&quot; and &quot;sandwich board&quot; describe the same shape. In our range, the A-frame is the frame with replaceable panels; the <a href="/products/sandwich-board-sign">sandwich board sign</a> has the artwork printed directly onto the boards for a fixed message. For panel sizes, use the <a href="/blog/a-frame-sign-size-guide">A-frame sign size guide</a>.</p>
<h2>How to Choose</h2>
<ol>
<li><strong>Look at the ground and the wind.</strong> A lawn, a verge or a parking lane is a yard sign on an H-stake. A fence, a wrap or a long hanging run is a banner, and mesh if the run is exposed. A pavement outside a door is an A-frame, brought in when the wind comes up.</li>
<li><strong>Look at the width you need.</strong> A yard sign tops out at 48 × 96 inches. A vinyl or mesh banner can run up to 50 ft on one side. An A-frame is a panel you read from a few steps away, not a wide wall.</li>
<li><strong>Look at how often the message changes.</strong> A-frame panels are replaceable. A yard sign or a banner is a new print when the artwork changes. A sandwich board is the fixed-message version of the sidewalk shape.</li>
<li><strong>Look at both sides.</strong> Double-sided coroplast, 18oz blockout, and both faces of an A-frame are the three ways a message reads from two directions. They are not interchangeable: one stands in the ground, one hangs, and one stands on the pavement.</li>
</ol>
<p>Many events use more than one. Parking and check-in on H-stakes, a hanging banner on the booth or the canopy, and an A-frame at the entrance is a common split of jobs, not a reason to force one product to do all three. Put each of them on the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> so they are quoted together.</p>
<p>Production timing is not the same on all three: coroplast artwork approved before 6am PST ships the same business day (next business day if approved later; over 300 pieces adds one business day), vinyl banner artwork approved before 12pm PST goes into production the same business day (before 4pm PST, the next business day), and A-frame timing is confirmed with the quote. Shipping for all three is to the United States and Canada, and the charge depends on the destination.</p>
<h3>Frequently asked questions</h3>
<p><strong>When should I use a yard sign instead of a banner?</strong> Use a yard sign when the graphic has to stand in the ground or work as a light rigid board for directionals, aisle markers, sponsor boards, or parking and check-in. Use a hanging banner when the graphic has to span a fence, a storefront, a booth frame or a canopy back, especially any run wider than 48 × 96 inches.</p>
<p><strong>Can a yard sign be used outdoors?</strong> Yes, for an event or a short run. The sheet is 4mm coroplast and the ink is UV printed direct to it. A rated outdoor lifespan is not published, and these are not permanent exterior signs. An optional 10 × 30 inch steel H-stake holds one in the ground.</p>
<p><strong>What is the difference between an A-frame sign and a yard sign?</strong> A yard sign is a coroplast sheet that stands on an H-stake or hangs from grommets. An A-frame is a folding two-panel sidewalk sign that stands on the pavement, reads from both sides, and folds flat. The A-frame also has replaceable panels, so the message can change without a new frame.</p>
<p><strong>Which option is best for a fence?</strong> A mesh banner. It is perforated so roughly 30 percent of the wind can pass through, and vinyl or mesh can run up to 50 ft on one side. Tie off every grommet, not only the corners. A yard sign can hang on a fence with optional grommets, but only up to 48 × 96 inches, and it is a rigid sheet.</p>
<p><strong>Can I use more than one of these at the same event?</strong> Yes. They do different jobs. A typical split is H-stake yard signs for parking and check-in, a hanging banner on the booth or canopy, and an A-frame at the entrance. Order each one to the size and finish published on its own page.</p>
<p><strong>Do these signs ship to the United States and Canada?</strong> Yes. Yard signs, banners and A-frame signs all ship to both countries. Banner shipping is calculated from destination, size and weight. Yard sign shipping is calculated separately at checkout. A-frame delivery cost and timing are confirmed with the quote.</p>
`
  },
  {
    slug: 'how-to-design-a-step-and-repeat-backdrop',
    faqs: [
      { q: 'How should I lay out logos on a step and repeat backdrop?', a: 'Space the logos evenly across the surface, stagger the rows so a person standing in the centre never blocks a whole column, keep logos large enough to stay readable once a photo is cropped, and keep the pattern away from the extreme edges where the frame wraps. The free proof shows the grid before it prints.' },
      { q: 'Can a step and repeat backdrop show more than one logo?', a: 'Yes. We can repeat a single logo or alternate two logos or pieces of artwork across the surface.' },
      { q: 'How big should the logos be on a step and repeat?', a: 'There is no published logo size. The balance described on our backdrops page is that logos that are too large leave only one or two in a cropped shot, while logos that are too small disappear at a distance. Check the size on the free proof.' },
      { q: 'What artwork file do you need for a step and repeat?', a: 'A single-page JPEG or PDF, up to 300MB, in CMYK with spot colours converted, at 150 dpi or higher for raster art, built to the ordered size, with fonts outlined and with no bleed or crop marks.' },
      { q: 'Can I change the sponsor logos later?', a: 'Yes. The large-format fabric graphic is replaceable and the frame is reusable, so a new sponsor list is a reprint rather than a new backdrop. You can order the graphic only if you already have a compatible frame.' },
      { q: 'How long does a step and repeat backdrop take to produce?', a: 'Production is 6–8 business days after proof approval, or 2–3 business days on rush. Shipping is calculated separately and depends on the delivery address.' }
    ],
    title: 'How to Design a Step and Repeat Backdrop: Sponsor Logos, Layout and Artwork',
    excerpt:
      'Plan sponsor logos, stagger the rows, keep logos clear of the frame edges and the floor, and prepare artwork for the free proof.',
    tags: ['Buying Guide', 'Backdrops'],
    seo: {
      title: 'Step and Repeat Backdrop Design',
      description:
        'Design a step and repeat backdrop: plan sponsor logos, stagger the rows, keep logos clear of the frame edges and the floor, and prepare artwork for the proof.'
    },
    coverUrl: '/images/og/displays__step-repeat-angled.jpg',
    publishedAt: '2026-12-15T00:00:00.000Z',
    updatedAt: '2026-12-15T00:00:00.000Z',
    html: `
<p><strong>A step and repeat design is a grid of logos spaced evenly across a fabric wall, so that a photo taken anywhere in front of it still shows at least one full logo.</strong> On our <a href="/products/step-and-repeat-backdrop">step and repeat backdrop</a>, you can repeat a single logo or alternate two logos or pieces of artwork across the surface. We space them so at least one full logo lands in a tight photo, and the free proof shows the grid before anything prints.</p>
<p>This is an artwork and layout guide. For what a step and repeat is and where it is used, read <a href="/blog/what-is-a-step-and-repeat">what is a step and repeat</a>. For choosing between the 8 x 8 ft and 10 x 8 ft sizes and the floor space in front of the wall, use the <a href="/blog/trade-show-backdrop-size-guide">trade show backdrop size guide</a>.</p>
<h2>Step and Repeat Design: What the Layout Has to Do</h2>
<p>A step and repeat is photographed, often from close up, and the photo is often cropped. That is why the layout matters more than on a sign that is only read from a distance. The job of the grid is simple: wherever a guest stands, and however tightly the photo is framed, the brand or the sponsor logos should still be in the shot.</p>
<p>Three layout rules are published on our product and <a href="/backdrops">backdrops</a> pages:</p>
<ul>
<li><strong>Stagger the rows.</strong> Offset each row from the one above so a person standing in the centre never blocks a whole column of logos.</li>
<li><strong>Size the logos for the crop.</strong> Too large, and only one or two logos land in a cropped shot. Too small, and the brand disappears at a distance. The <a href="/backdrops">backdrops</a> page describes this balance.</li>
<li><strong>Keep the pattern away from the extreme edges.</strong> The frame wraps at the edges, so logos placed right at the edge can be partly hidden.</li>
</ul>
<p>We do not publish a fixed logo size, a set number of repeats per row, or a spacing measurement in inches, so the proof is where you see whether the grid reads at the size you chose.</p>
<h2>Planning a Sponsor Logo Wall</h2>
<p>Sponsor walls are a common use for a repeating layout. Before the artwork is built, collect the decisions that change the grid:</p>
<ol>
<li><strong>One logo or several.</strong> A single brand repeats one logo. An event with sponsors can alternate logos across the surface; the product FAQ confirms that a single logo can be repeated or two logos or pieces of artwork can alternate.</li>
<li><strong>Which logos go where.</strong> If there are several sponsors, list them and agree which ones alternate before the layout is drawn.</li>
<li><strong>Logo files.</strong> Ask each sponsor for a clean vector logo where possible. Our artwork FAQ for this product accepts a single-page JPEG or PDF; working files such as AI or EPS need exporting to a single-page PDF with fonts outlined.</li>
<li><strong>Colours.</strong> Build in CMYK and convert Pantone and spot colours before sending, as the artwork FAQ says. If exact brand-colour matching matters, say so in the order notes so it can be confirmed on the proof.</li>
</ol>
<p>We do not publish a maximum number of sponsor logos on one backdrop. If the list is long, check on the proof that each logo is still large enough to read once a photo is cropped.</p>
<h2>Where People and the Room Cover the Wall</h2>
<p>People stand in front of a step and repeat, and the lower part of the wall is often hidden by legs, a podium or furniture. Plan the grid with that in mind:</p>
<ul>
<li>Keep important logos out of the very bottom of the wall if the event uses a podium, a step or furniture in front of it.</li>
<li>Remember that a 10 ft wall needs about 8 to 10 ft of clear floor in front so a photographer can step back far enough to frame it properly.</li>
<li>Check the ceiling. At about 8 ft tall these walls clear most rooms, but not every low-ceilinged hotel suite.</li>
</ul>
<p>If the wall is going to be the back of a trade show booth rather than a photo wall, the <a href="/backdrops">backdrops</a> page gives a different layout rule: put your name and one line about what you do in the top third, and keep the bottom third quiet because a table and staff will cover it. For a booth back wall with one seamless image instead of a repeating pattern, a <a href="/products/straight-tension-fabric-display">straight tension fabric display</a> is the alternative; the comparison is in <a href="/blog/step-and-repeat-vs-tension-fabric-backdrop">step and repeat vs tension fabric backdrop</a>.</p>
<h2>Frame and Graphic: What Changes When You Redesign</h2>
<p>The graphic is replaceable large-format fabric, and the frame is reusable. That means a new campaign or a new sponsor list is a reprint of the graphic, not a new backdrop. You can order the frame with the printed graphic, or the graphic only if you already have a compatible frame. The frame and graphic pack into a carry bag when you order the kit that includes the frame.</p>
<p>If you plan to reuse the wall across events with different sponsor line-ups, keep each approved artwork file so the next reprint starts from a known layout.</p>
<h2>Artwork File Checklist</h2>
<p>The artwork FAQ on the product page lists what to send:</p>
<ul>
<li>JPEG or PDF, single page only, up to 300MB.</li>
<li>CMYK. Convert Pantone and spot colours before sending.</li>
<li>150 dpi for raster images, which is ample for large format.</li>
<li>Build artwork to the ordered size. Scaled artwork is detected and fitted, but building to size gives the most predictable result.</li>
<li>No bleed and no crop marks.</li>
<li>Convert live fonts to outlines.</li>
</ul>
<p>The site-wide <a href="/artwork-guidelines">artwork guidelines</a> cover the same file rules. Every file is checked at no charge, and a free proof is sent before printing. Nothing goes to production until you approve the proof. Use the proof to check the stagger, the logo size, the edges and anything that will sit in front of the wall.</p>
<p>Production is 6–8 business days after proof approval, with a 2–3 day rush. Shipping is calculated separately at checkout and depends on destination, size and weight. Orders ship across the United States and Canada.</p>
<h2>Step and Repeat Design Checklist</h2>
<ol>
<li>Decide whether the wall repeats <strong>one logo</strong> or <strong>alternates two logos or pieces of artwork</strong>.</li>
<li>Plan a <strong>staggered grid</strong> so a person in the centre does not block a whole column.</li>
<li>Keep logos <strong>large enough to survive a crop</strong>, but not so large that only one or two fit in a tight photo.</li>
<li>Keep the pattern <strong>away from the extreme edges</strong> where the frame wraps.</li>
<li>Note <strong>what will stand in front of the wall</strong>, and keep key logos clear of it.</li>
<li>Send a <strong>single-page PDF or JPEG in CMYK</strong>, built to the ordered size, and approve the free proof.</li>
</ol>
<p>If you are planning the rest of the booth at the same time, add the backdrop to the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a>. Events in Chicago can also see <a href="/step-and-repeat-backdrop-chicago">step and repeat backdrops in Chicago</a>.</p>
<h3>Frequently asked questions</h3>
<p><strong>How should I lay out logos on a step and repeat backdrop?</strong> Space the logos evenly across the surface, stagger the rows so a person standing in the centre never blocks a whole column, keep logos large enough to stay readable once a photo is cropped, and keep the pattern away from the extreme edges where the frame wraps. The free proof shows the grid before it prints.</p>
<p><strong>Can a step and repeat backdrop show more than one logo?</strong> Yes. We can repeat a single logo or alternate two logos or pieces of artwork across the surface.</p>
<p><strong>How big should the logos be on a step and repeat?</strong> There is no published logo size. The balance described on our backdrops page is that logos that are too large leave only one or two in a cropped shot, while logos that are too small disappear at a distance. Check the size on the free proof.</p>
<p><strong>What artwork file do you need for a step and repeat?</strong> A single-page JPEG or PDF, up to 300MB, in CMYK with spot colours converted, at 150 dpi or higher for raster art, built to the ordered size, with fonts outlined and with no bleed or crop marks.</p>
<p><strong>Can I change the sponsor logos later?</strong> Yes. The large-format fabric graphic is replaceable and the frame is reusable, so a new sponsor list is a reprint rather than a new backdrop. You can order the graphic only if you already have a compatible frame.</p>
<p><strong>How long does a step and repeat backdrop take to produce?</strong> Production is 6–8 business days after proof approval, or 2–3 business days on rush. Shipping is calculated separately and depends on the delivery address.</p>
`
  },
  {
    slug: 'single-sided-vs-double-sided-feather-flags',
    faqs: [
      { q: 'What is the difference between single-sided and double-sided feather flags?', a: 'A single-sided flag prints the front in full colour, and the reverse shows a mirrored print-through. A double-sided flag prints two separate faces with a blockout layer between them, so each side reads correctly.' },
      { q: 'When should I choose a double-sided feather flag?', a: 'Choose double-sided at an entrance where people approach from both ways, on a roadside seen from both lanes, or when the flag carries text that must not read backwards.' },
      { q: 'Is a single-sided feather flag blank on the back?', a: 'No. The reverse shows a mirrored print-through of the front design. Text on the back reads backwards.' },
      { q: 'Can teardrop flags be printed double-sided?', a: 'Yes. The angled feather, convex feather and teardrop flags are all available with single- or double-sided printing in full-colour dye sublimation.' },
      { q: 'Does single-sided or double-sided change the pole or base?', a: 'No. The hardware options are the same: the flexible pole kit and a base, or the graphic only. A spike base is included for grass; a cross base, metal plate or water bag suits hard floors or adds ballast.' },
      { q: 'What artwork should I send for a feather flag?', a: 'A single-page JPEG or PDF, up to 300MB, in CMYK with spot colours converted, at 150 dpi or higher for raster art, built to the ordered size, with fonts outlined and with no bleed or crop marks. For double-sided flags, say which artwork goes on each face.' }
    ],
    title: 'Single-Sided vs Double-Sided Feather Flags: Which Print Option Do You Need?',
    excerpt:
      'Single-sided flags show a mirrored print-through on the back; double-sided flags print two faces with a blockout layer. How to choose for your site.',
    tags: ['Buying Guide', 'Flags'],
    seo: {
      title: 'Single vs Double-Sided Feather Flags',
      description:
        'Single-sided feather flags show a mirrored print-through on the back; double-sided flags print two faces with a blockout layer. How to choose for your site.'
    },
    coverUrl: '/images/og/flags__feather_angled_flag_taco_vista_large_cross_base.jpg',
    publishedAt: '2026-12-15T00:00:00.000Z',
    updatedAt: '2026-12-15T00:00:00.000Z',
    html: `
<p><strong>A single-sided feather flag prints the front in full colour, and the back shows a mirrored print-through of that design. A double-sided feather flag prints two separate faces with a blockout layer between them, so each side reads correctly.</strong> Both are printed by full-colour dye sublimation on our <a href="/products/feather-angled-flag">angled feather flag</a>, <a href="/products/feather-convex-flag">convex feather flag</a> and <a href="/products/teardrop-flag">teardrop flag</a>.</p>
<p>This guide covers only the sides choice. For heights, see the <a href="/blog/feather-flag-size-guide">feather flag size guide</a>. For choosing between the angled, convex and teardrop shapes, see <a href="/blog/feather-angled-vs-convex-vs-teardrop-flags">feather angled vs convex vs teardrop flags</a>.</p>
<h2>Single-Sided vs Double-Sided Feather Flags at a Glance</h2>
<table>
<thead>
<tr>
<th>&nbsp;</th>
<th>Single-sided</th>
<th>Double-sided</th>
</tr>
</thead>
<tbody>
<tr>
<td>Front</td>
<td>Printed in full colour</td>
<td>Printed in full colour</td>
</tr>
<tr>
<td>Back</td>
<td>Mirrored print-through of the front design</td>
<td>A second printed face that reads correctly</td>
</tr>
<tr>
<td>Between the faces</td>
<td>Not applicable</td>
<td>A blockout layer</td>
</tr>
<tr>
<td>Print method</td>
<td>Full-colour dye sublimation</td>
<td>Full-colour dye sublimation</td>
</tr>
<tr>
<td>Suits</td>
<td>Traffic that passes from one direction</td>
<td>Entrances where people approach from both ways, or text that must not read backwards</td>
</tr>
</tbody>
</table>
<p>The descriptions are from the product FAQ and the <a href="/flags">flags</a> category page. We do not publish a weight difference, a wind difference or a lifespan difference between single-sided and double-sided flags, so do not choose between them on those grounds.</p>
<h2>What a Single-Sided Feather Flag Looks Like from Behind</h2>
<p>On a single-sided flag, the front is printed in full colour and the reverse shows a mirrored print-through. The <a href="/flags">flags</a> page says this is fine when traffic passes from one direction. A logo or a short word can still be recognisable from behind, but any text reads backwards.</p>
<p>Single-sided can suit:</p>
<ul>
<li>a flag placed where people mostly see the front, such as a storefront or a booth edge facing the aisle</li>
<li>a design made mostly of shapes, where a mirrored reverse is not a problem</li>
<li>a site where the flag is only approached from one side</li>
</ul>
<h2>What a Double-Sided Feather Flag Adds</h2>
<p>On a double-sided flag, two separate faces are printed with a blockout layer between them, so each side reads correctly. The <a href="/flags">flags</a> page says this is worth it at an entrance where people approach from both ways, or when the flag carries text that must not read backwards.</p>
<p>Double-sided can suit:</p>
<ul>
<li>an event entrance or car park where people walk or drive past from both directions</li>
<li>a roadside flag seen by traffic in both lanes</li>
<li>a flag with a phone number, web address or short message that needs to read correctly from either side</li>
</ul>
<p>If the two faces should carry different artwork, say so when you order and confirm it on the proof. The product pages describe double-sided as two separate faces, but they do not publish a rule about whether the faces must match.</p>
<h2>How to Choose</h2>
<ol>
<li><strong>Map the directions people approach from.</strong> One direction points to single-sided. Two directions points to double-sided.</li>
<li><strong>Look at the text.</strong> If the flag carries words, a phone number or a web address, and people will see the back, double-sided keeps the text readable.</li>
<li><strong>Check the site.</strong> Entrances, car parks and roadsides are often seen from both ways. A booth edge or a storefront may only need the front.</li>
<li><strong>Choose the shape and height separately.</strong> Sides, shape and height are separate options. Heights and bases are covered in the <a href="/blog/feather-flag-size-guide">feather flag size guide</a>.</li>
</ol>
<p>The sides choice does not change the hardware. Flags can be ordered with the flexible pole kit and a base, or as the graphic only if you already have compatible hardware. A spike base is included for grass; a cross base, a metal plate or a water bag is the choice for pavement and hard floors.</p>
<h2>Artwork for Single-Sided and Double-Sided Flags</h2>
<p>The artwork FAQ on the flag product pages lists:</p>
<ul>
<li>JPEG or PDF, single page only, up to 300MB.</li>
<li>CMYK. Convert Pantone and spot colours before sending.</li>
<li>150 dpi for raster images, which is ample for large format.</li>
<li>Build artwork to the ordered size. Scaled artwork is detected and fitted.</li>
<li>No bleed and no crop marks.</li>
<li>Convert live fonts to outlines.</li>
</ul>
<p>For a double-sided flag, make clear which artwork goes on which face, and check both faces on the free proof. The site-wide <a href="/artwork-guidelines">artwork guidelines</a> cover the same file rules. Every file is checked at no charge, and a free proof is sent before printing.</p>
<p>Production is 6–8 business days standard after proof approval, or 2–3 business days on rush. That is production time, not delivery. Shipping is calculated separately at checkout. Flags ship across the United States and Canada.</p>
<h3>Frequently asked questions</h3>
<p><strong>What is the difference between single-sided and double-sided feather flags?</strong> A single-sided flag prints the front in full colour, and the reverse shows a mirrored print-through. A double-sided flag prints two separate faces with a blockout layer between them, so each side reads correctly.</p>
<p><strong>When should I choose a double-sided feather flag?</strong> Choose double-sided at an entrance where people approach from both ways, on a roadside seen from both lanes, or when the flag carries text that must not read backwards.</p>
<p><strong>Is a single-sided feather flag blank on the back?</strong> No. The reverse shows a mirrored print-through of the front design. Text on the back reads backwards.</p>
<p><strong>Can teardrop flags be printed double-sided?</strong> Yes. The angled feather, convex feather and teardrop flags are all available with single- or double-sided printing in full-colour dye sublimation.</p>
<p><strong>Does single-sided or double-sided change the pole or base?</strong> No. The hardware options are the same: the flexible pole kit and a base, or the graphic only. A spike base is included for grass; a cross base, metal plate or water bag suits hard floors or adds ballast.</p>
<p><strong>What artwork should I send for a feather flag?</strong> A single-page JPEG or PDF, up to 300MB, in CMYK with spot colours converted, at 150 dpi or higher for raster art, built to the ordered size, with fonts outlined and with no bleed or crop marks. For double-sided flags, say which artwork goes on each face.</p>
`
  },
  {
    slug: 'custom-lanyard-attachments-guide',
    faqs: [
      { q: 'What lanyard attachment options are available?', a: 'Swivel hook, bulldog clip, split ring or a cell phone loop. A breakaway safety clasp can be added to any of them. No badge holder or ID card is included.' },
      { q: 'What is a breakaway lanyard clasp?', a: 'It is an optional safety clasp that can be added to any of the four attachments. It is worth considering for a staffed booth where a lanyard might catch on equipment, and it is only included where you add it to the order.' },
      { q: 'Which lanyard attachment should I choose for a badge holder?', a: 'Our product page does not publish a chart that matches attachments to badge holders. Check how your holder or pass connects, and ask on the quote which attachment fits it. The choice is confirmed before printing.' },
      { q: 'Does the attachment change the lanyard size?', a: 'No. Widths are 5/8 inch, 3/4 inch or 1 inch on a 36 inch standard loop, whichever attachment you choose. A longer or shorter drop can be confirmed on the proof if the badge holder needs it.' },
      { q: 'What is the minimum order for custom lanyards?', a: '100 lanyards, and we print up to 10,000 in a single run.' },
      { q: 'Do you ship custom lanyards to the United States and Canada?', a: 'Yes. Pricing is by quote, and production and delivery timing are confirmed with the quote.' }
    ],
    title: 'Custom Lanyard Attachments Guide: Swivel Hook, Bulldog Clip, Split Ring or Cell Phone Loop',
    excerpt:
      'Swivel hook, bulldog clip, split ring or cell phone loop, plus the optional breakaway clasp: how to match a lanyard attachment to your badge or pass.',
    tags: ['Buying Guide', 'Marketing Essentials'],
    seo: {
      title: 'Custom Lanyard Attachments Guide',
      description:
        'Compare custom lanyard attachments: swivel hook, bulldog clip, split ring and cell phone loop, plus the optional breakaway clasp, and match one to your badge.'
    },
    coverUrl: '/images/marketing/custom-lanyards-printed.webp',
    publishedAt: '2026-12-15T00:00:00.000Z',
    updatedAt: '2026-12-15T00:00:00.000Z',
    html: `
<p><strong>Our <a href="/products/custom-lanyards">custom lanyards</a> are finished with one of four attachments: a swivel hook, a bulldog clip, a split ring or a cell phone loop. A breakaway safety clasp can be added to any of them.</strong> The attachment is what connects the lanyard to a badge, ID card or exhibitor pass, so it is worth choosing alongside the width, material and print.</p>
<p>This guide covers attachments only. For widths, the 36 inch standard loop, materials and printing, see the <a href="/blog/custom-lanyard-size-guide">custom lanyard size guide</a>.</p>
<h2>The Four Lanyard Attachments</h2>
<table>
<thead>
<tr>
<th>Attachment</th>
<th>What it is on our product page</th>
</tr>
</thead>
<tbody>
<tr>
<td>Swivel hook</td>
<td>One of the four attachment styles offered</td>
</tr>
<tr>
<td>Bulldog clip</td>
<td>One of the four attachment styles offered</td>
</tr>
<tr>
<td>Split ring</td>
<td>One of the four attachment styles offered</td>
</tr>
<tr>
<td>Cell phone loop</td>
<td>One of the four attachment styles offered</td>
</tr>
</tbody>
</table>
<p>Our product page lists these four attachment styles but does not publish a description of how each one opens, closes or connects, or a recommendation that ties one attachment to a specific badge type. Choose the attachment that fits the badge holder, pass or item you plan to hang, and confirm it on the quote and the free proof. If you are not sure which attachment suits your badge, ask on the quote.</p>
<h2>Matching the Attachment to What You Hang</h2>
<p>The product page describes lanyards as what a badge, ID card or exhibitor pass hangs from, and lists booth staff and registered attendees as the people they are specified for. Before you choose an attachment, check:</p>
<ol>
<li><strong>What hangs from it.</strong> A badge holder, an ID card, an exhibitor pass, or something else.</li>
<li><strong>How it connects.</strong> Look at the hole, slot or clip point on the holder or pass, and ask on the quote which attachment fits it.</li>
<li><strong>How often it comes off.</strong> Staff badges worn all day and passes handed out at registration may be used differently.</li>
<li><strong>Whether it might catch.</strong> If the lanyard could catch on equipment, consider the breakaway clasp.</li>
</ol>
<p>We do not publish a compatibility chart for badge holders, so confirm the fit on the quote rather than assuming one attachment fits every holder.</p>
<h2>The Optional Breakaway Safety Clasp</h2>
<p>A breakaway safety clasp can be added to any of the four attachments. The product page says it is worth considering for a staffed booth where a lanyard might catch on equipment. The clasp is only included where you add it to the order.</p>
<h2>Attachments and the Rest of the Lanyard Spec</h2>
<p>The attachment does not change the other published choices:</p>
<ul>
<li><strong>Widths:</strong> 5/8 inch, 3/4 inch or 1 inch, on a 36 inch standard loop. A longer or shorter drop can be confirmed on the proof if the badge holder needs it.</li>
<li><strong>Materials:</strong> polyester or nylon for a clean one- or two-colour imprint, woven or tubular for a heavier feel, or full-colour dye sublimation for artwork with gradients or photography.</li>
<li><strong>Sides:</strong> one side, or both. A double-sided imprint repeats the design, or a second message, along the length so it still reads when the lanyard twists.</li>
<li><strong>Quantities:</strong> 100 to 10,000.</li>
</ul>
<p>Lanyards ship printed and finished with the attachment you choose. A badge holder or ID card is not included. Pricing is by quote, and production and delivery timing are confirmed with the quote.</p>
<h2>Artwork and the Proof</h2>
<p>Send a print-ready vector file (AI, EPS or PDF) with fonts outlined. Dye-sublimated full-colour artwork can be supplied as high-resolution CMYK art instead. Every file is checked at no charge, and a free proof is sent before printing. Put the attachment, and whether you want the breakaway clasp, on the quote so the order is finished the way you expect.</p>
<p>Lanyards ship across the United States and Canada.</p>
<h2>Ordering Lanyards for a Trade Show</h2>
<p>For a show, lanyards are often ordered alongside the booth kit. The product page notes that ordering them with a canopy or a backdrop is how booth staff match the branding behind them. Add them to the <a href="/blog/trade-show-booth-checklist">trade show booth checklist</a> with the other items handed out at registration, such as <a href="/products/business-cards-16pt-matte">business cards</a> or <a href="/products/silicone-wristbands">silicone wristbands</a>. Other event print is listed on <a href="/marketing-essentials">marketing essentials</a>.</p>
<h3>Frequently asked questions</h3>
<p><strong>What lanyard attachment options are available?</strong> Swivel hook, bulldog clip, split ring or a cell phone loop. A breakaway safety clasp can be added to any of them. No badge holder or ID card is included.</p>
<p><strong>What is a breakaway lanyard clasp?</strong> It is an optional safety clasp that can be added to any of the four attachments. It is worth considering for a staffed booth where a lanyard might catch on equipment, and it is only included where you add it to the order.</p>
<p><strong>Which lanyard attachment should I choose for a badge holder?</strong> Our product page does not publish a chart that matches attachments to badge holders. Check how your holder or pass connects, and ask on the quote which attachment fits it. The choice is confirmed before printing.</p>
<p><strong>Does the attachment change the lanyard size?</strong> No. Widths are 5/8 inch, 3/4 inch or 1 inch on a 36 inch standard loop, whichever attachment you choose. A longer or shorter drop can be confirmed on the proof if the badge holder needs it.</p>
<p><strong>What is the minimum order for custom lanyards?</strong> 100 lanyards, and we print up to 10,000 in a single run.</p>
<p><strong>Do you ship custom lanyards to the United States and Canada?</strong> Yes. Pricing is by quote, and production and delivery timing are confirmed with the quote.</p>
`
  },
  {
    slug: 'how-to-design-a-tension-fabric-display',
    faqs: [
      { q: 'How close to the edge can logos go on a tension fabric display?', a: 'Keep logos and headlines away from the outer few inches, where the fabric wraps around the frame. We do not publish an exact margin for this product. Use the design template where one exists and check the placement on your proof.' },
      { q: 'Does tension fabric artwork need bleed or crop marks?', a: 'No. Build the artwork to the ordered size and do not include bleed or crop marks.' },
      { q: 'Can each side of a double-sided tension fabric display be different?', a: 'Double-sided printing prints two separate faces. Prepare and review the artwork for each face, and confirm both on the proof.' },
      { q: 'Can I change the design without buying a new frame?', a: 'Yes. Order a graphic only as a replacement fabric graphic for a frame you already own.' }
    ],
    title: 'How to Design a Tension Fabric Display: Layout and Artwork',
    excerpt:
      'Plan a single continuous fabric wall: decide the message, place logos and headlines, account for what stands in front, and prepare the print file.',
    tags: ['Buying Guide', 'Backdrops'],
    seo: {
      title: 'How to Design a Tension Fabric Display',
      description:
        'Plan tension fabric display artwork: choose one message, place logos away from the edges, allow for tables and staff, and check the free proof.'
    },
    coverUrl: '/images/og/displays__straight-tension-fabric-display-main.jpg',
    publishedAt: '2026-12-28T00:00:00.000Z',
    updatedAt: '2026-12-28T00:00:00.000Z',
    html: `
<p><strong>To design a tension fabric display, build one continuous graphic for the width you are ordering, put your name and main message where people can see them above tables and staff, and keep logos and headlines away from the outer edges.</strong> Our <a href="/tension-fabric-displays">tension fabric displays</a> use a dye-sublimated fabric graphic stretched over a lightweight aluminum tube frame, so the whole wall reads as a single seamless surface.</p>
<p>This guide starts after you have decided on a fabric backwall. If you are still choosing between a seamless wall and a repeating logo wall for photos, read <a href="/blog/step-and-repeat-vs-tension-fabric-backdrop">step and repeat vs tension fabric display</a>.</p>
<h2>Start With One Message for the Whole Wall</h2>
<p>A tension fabric graphic is one continuous image rather than a repeated pattern. Decide what a visitor walking past should learn from it before you open your design file. For most booths, that is the company name or logo plus a short line saying what the company does.</p>
<p>Write that message down first. Then decide whether anything else needs to be on the wall: a product photo, a website address, or a short list of services. If a detail is something your team explains in conversation, leave it for a brochure or a conversation at the table. A wall with fewer elements is easier to read from the aisle.</p>
<p>Use the same logo file and brand colors as the rest of your booth. For the wider layout of the booth, including where the back wall sits in relation to the aisle, see our <a href="/blog/trade-show-booth-design-guide">trade show booth design guide</a>.</p>
<h2>Set Up the Artwork for the Width You Ordered</h2>
<p>The <a href="/products/straight-tension-fabric-display">straight tension fabric display</a> comes in three widths, all roughly 8 ft (2.44 m) tall.</p>
<table>
<thead>
<tr>
<th>Width</th>
<th>Approximate metric width</th>
<th>How it sits in a booth</th>
</tr>
</thead>
<tbody>
<tr>
<td>8 ft</td>
<td>2.44 m</td>
<td>Fits inside a 10x10 booth with room for a table beside it</td>
</tr>
<tr>
<td>10 ft</td>
<td>3.05 m</td>
<td>Fills the back wall of a 10x10 booth</td>
</tr>
<tr>
<td>20 ft</td>
<td>6.10 m</td>
<td>Spans a 10x20 booth as one continuous graphic</td>
</tr>
</tbody>
</table>
<p>Build the file to the size you ordered. Scaled artwork is detected and fitted, but building to size gives the most predictable result. If you later change from one width to another, rearrange the layout rather than stretching the image, because the proportions change.</p>
<p>On a 20 ft (6.10 m) wall, consider how the design reads from either end. You can keep one large central message, or repeat the company name toward both sides so visitors approaching from different directions still see it. That is a layout choice, not a requirement.</p>
<h2>Place Logos and Headlines Where They Stay Visible</h2>
<ul>
<li><strong>Keep important elements away from the outer edges.</strong> The fabric wraps around the frame there. Move logos, headlines and contact details inward from the outer few inches, and let background colors or photos carry on to the edge.</li>
<li><strong>Put the main message in the upper part of the wall.</strong> Our <a href="/backdrops">backdrops</a> page recommends putting your name and one line about what you do in the top third, where it clears the heads of people standing in the booth.</li>
<li><strong>Keep the lower part quiet.</strong> A table and your staff will cover part of the bottom of the wall. Use that area for background color or imagery that can be partly hidden without losing meaning.</li>
<li><strong>Mark your furniture on a sketch.</strong> Before finalizing, note where the table, counter and any screens will stand, and check which parts of the graphic they will cover.</li>
</ul>
<p>If your design is a grid of repeating sponsor logos for a photo wall, that is a different layout. Follow <a href="/blog/how-to-design-a-step-and-repeat-backdrop">how to design a step and repeat backdrop</a> instead.</p>
<h2>Plan Single-Sided and Double-Sided Graphics</h2>
<p>The straight tension fabric display is available with single-sided or double-sided graphics. Single-sided prints one face, which suits a display placed against the back of a booth. Double-sided prints two separate faces, so the display can be seen from both directions in an open floor layout.</p>
<p>For a double-sided display, decide whether both faces carry the same message. Two identical faces keep the branding consistent; two different faces let each side address the people approaching it. In either case, review each face on its own. Some rush double-sided sizes are quoted per order, and the configurator will tell you if yours is one of them.</p>
<h2>Prepare the File and Check the Proof</h2>
<p>Follow our <a href="/artwork-guidelines">artwork guidelines</a> and the product page requirements:</p>
<ul>
<li>Send a JPEG or a single-page PDF, up to 300MB. Export working files such as AI, EPS, PSD or INDD to PDF first.</li>
<li>Use CMYK, and convert Pantone and other spot colors to CMYK before sending.</li>
<li>Use 150dpi for raster images at the finished size.</li>
<li>Build the artwork to the ordered size. Do not add bleed or crop marks.</li>
<li>Convert live fonts to outlines.</li>
<li>Use the design template for the product where one exists.</li>
</ul>
<p>We check every file at no charge and send a free proof before printing. On the proof, check the spelling of names and web addresses, confirm that the width matches your order, and look again at anything close to an edge. If exact brand-color matching matters, say so in your order notes and we will confirm on the proof.</p>
<h2>Design With the Next Show in Mind</h2>
<p>The fabric graphic is replaceable. "Graphic + frame" includes the aluminum frame and the printed fabric; "graphic only" is a replacement fabric graphic for a frame you already own.</p>
<p>If you expect to use the same wall at several shows, keep event-specific details, such as a date or a booth number, off the main graphic and put them on a smaller sign instead. Keep your editable design file so the next version starts from the same layout.</p>
<h2>Tension Fabric Design Checklist</h2>
<ol>
<li>One clear message: who you are and what you do.</li>
<li>Artwork built for the ordered width.</li>
<li>Logos and headlines away from the outer edges.</li>
<li>Main message above the areas covered by tables and staff.</li>
<li>Single-sided or double-sided decided, and each face reviewed.</li>
<li>File exported as a single-page PDF or JPEG in CMYK, fonts outlined, no bleed or crop marks.</li>
<li>Proof checked before approval.</li>
</ol>
<p>We ship across the United States and Canada. When your layout is ready, see the options on our <a href="/products/straight-tension-fabric-display">straight tension fabric display</a> page.</p>
<h3>Frequently asked questions</h3>
<p><strong>How close to the edge can logos go on a tension fabric display?</strong> Keep logos and headlines away from the outer few inches, where the fabric wraps around the frame. We do not publish an exact margin for this product. Use the design template where one exists and check the placement on your proof.</p>
<p><strong>Does tension fabric artwork need bleed or crop marks?</strong> No. Build the artwork to the ordered size and do not include bleed or crop marks.</p>
<p><strong>Can each side of a double-sided tension fabric display be different?</strong> Double-sided printing prints two separate faces. Prepare and review the artwork for each face, and confirm both on the proof.</p>
<p><strong>Can I change the design without buying a new frame?</strong> Yes. Order a graphic only as a replacement fabric graphic for a frame you already own.</p>
`
  },
  {
    slug: 'how-to-use-a-tabletop-retractable-banner',
    faqs: [
      { q: 'What should I put on a tabletop retractable banner?', a: 'Put one short message on it, such as a welcome or registration sign, your company name, or the product you are demonstrating. The banner is read up close, so a headline and a line or two of supporting text are usually enough.' },
      { q: 'Does a tabletop retractable banner need tools to set up?', a: 'No. Setup is tool-free.' },
      { q: 'Can I use the same tabletop stand for different events?', a: 'Yes. The printed graphic is replaceable, so you can change the message and keep the base. A general message can also be reused across several events.' },
      { q: 'Can I use a tabletop banner together with a floor banner?', a: 'Yes. Use the floor banner for the message people read from the aisle, and use the tabletop banner for a more specific message at the table or counter.' }
    ],
    title: 'How to Use a Tabletop Retractable Banner at Events',
    excerpt:
      'Where to place a tabletop retractable banner, what to print for close-range reading, and how to pair it with the rest of your table.',
    tags: ['Buying Guide', 'Banner Stands'],
    seo: {
      title: 'How to Use a Tabletop Retractable Banner',
      description:
        'Plan where to put a tabletop retractable banner and what to print on it for registration desks, counters and trade show tables. Ships across US & Canada.'
    },
    coverUrl: '/images/og/displays__table-top-example.jpg',
    publishedAt: '2026-12-28T00:00:00.000Z',
    updatedAt: '2026-12-28T00:00:00.000Z',
    html: `
<p><strong>Use a tabletop retractable banner for a short message that people read up close: a welcome sign at registration, a product name on a demo table, or your logo on a counter.</strong> Our <a href="/products/table-top-banner-stand">table top banner stand</a> is a compact retractable banner with an 11.5 × 17.5 inch (29.2 × 44.5 cm) replaceable graphic on a small aluminum base. It sits on a table or counter and takes no floor space.</p>
<p>This guide is about using and designing that banner. If you are deciding between a tabletop banner and a full-height floor stand, see <a href="/blog/what-size-retractable-banner">what size retractable banner should I buy</a>.</p>
<h2>Give the Banner One Job</h2>
<p>A tabletop banner is read by people who are already standing or sitting near the table. That makes it different from a floor stand, which is meant to be read from an aisle. Before designing, decide which one job the banner has:</p>
<table>
<thead>
<tr>
<th>Setting</th>
<th>Example message</th>
</tr>
</thead>
<tbody>
<tr>
<td>Registration or welcome desk</td>
<td>"Registration" or "Welcome", with your logo</td>
</tr>
<tr>
<td>Trade show or exhibition table</td>
<td>Your company name and one line about what you do</td>
</tr>
<tr>
<td>Demo table</td>
<td>The name of the product being demonstrated</td>
</tr>
<tr>
<td>Retail or restaurant counter</td>
<td>A featured item or an offer</td>
</tr>
<tr>
<td>Point of sale</td>
<td>A short instruction, such as where to pay or collect an order</td>
</tr>
</tbody>
</table>
<p>These are examples to adapt. Pick one and leave out details that belong on a brochure or in a conversation.</p>
<h2>Design for Close-Range Reading</h2>
<p>The graphic is portrait: 11.5 inches (29.2 cm) wide and 17.5 inches (44.5 cm) tall. Design in that orientation rather than cropping a horizontal design to fit.</p>
<ul>
<li>Put the most important words near the top, where brochures, samples and laptops on the table are less likely to cover them.</li>
<li>Use a short headline and keep any supporting text to a line or two.</li>
<li>Use strong contrast between the text and the background.</li>
<li>If you add a QR code, scan it from a test print before approving the final file, and check that it opens the right page.</li>
<li>Use the same logo and brand colors as your other displays.</li>
</ul>
<p>Print a copy on ordinary paper and stand it on a table to see whether the message is clear from where a visitor will stand. A paper test is only a layout check; the printed colors are confirmed on the proof.</p>
<h2>Where to Place a Tabletop Banner</h2>
<p>Set the banner toward the back of the table or counter, facing the direction visitors come from. Leave the front of the surface free for sign-in sheets, brochures or product samples.</p>
<p>If the table is your whole booth, the banner can serve as the main branding on that surface. If you also have a full-height stand at the aisle, give the two banners different jobs: the floor stand identifies the booth from a distance, and the tabletop banner tells visitors at the table what to do next. You can compare the formats on our <a href="/banner-stands">banner stands</a> page.</p>
<p>Coordinate the banner with what covers the table. A logo on the front of one of our <a href="/table-covers">table covers</a> is visible to people approaching, while the tabletop banner carries the more specific message above the surface. If you use a runner as well, see <a href="/blog/how-to-design-a-custom-table-runner">how to design a custom table runner</a>.</p>
<h2>Prepare the Artwork File</h2>
<ul>
<li>Send a JPEG or a single-page PDF, up to 300MB.</li>
<li>Build the file to 11.5 × 17.5 inches (29.2 × 44.5 cm).</li>
<li>Use CMYK and convert Pantone and spot colors before sending.</li>
<li>Use 150dpi for raster images.</li>
<li>Convert live fonts to outlines, and do not include bleed or crop marks.</li>
</ul>
<p>Our <a href="/artwork-guidelines">artwork guidelines</a> explain each of these points. We check every file at no charge and send a free proof before printing.</p>
<h2>Set Up, Pack Down and Reuse the Stand</h2>
<p>Setup is tool-free. At the end of the event, retract the graphic slowly and under control rather than letting it snap back. Our <a href="/blog/trade-show-display-setup-and-care-guide">trade show display setup and care guide</a> covers packing and storing banner stands between shows.</p>
<p>The printed graphic is replaceable. If your message changes from one event to the next, you can replace the graphic and keep the base. Another approach is to print a general message, such as your company name or "Welcome", that works at every event, and keep show-specific details off the banner.</p>
<h2>Before the Event: A Short Checklist</h2>
<ol>
<li>Decide the one message the banner needs to carry.</li>
<li>Check that the artwork is portrait and built to the banner's size.</li>
<li>Approve the proof.</li>
<li>Pack the stand with the rest of your table materials.</li>
<li>At the venue, place it at the back of the table and check it from the visitor's side.</li>
</ol>
<p>We ship across the United States and Canada. To order, request a quote for the <a href="/products/table-top-banner-stand">table top banner stand</a> with your artwork and quantity.</p>
<h3>Frequently asked questions</h3>
<p><strong>What should I put on a tabletop retractable banner?</strong> Put one short message on it, such as a welcome or registration sign, your company name, or the product you are demonstrating. The banner is read up close, so a headline and a line or two of supporting text are usually enough.</p>
<p><strong>Does a tabletop retractable banner need tools to set up?</strong> No. Setup is tool-free.</p>
<p><strong>Can I use the same tabletop stand for different events?</strong> Yes. The printed graphic is replaceable, so you can change the message and keep the base. A general message can also be reused across several events.</p>
<p><strong>Can I use a tabletop banner together with a floor banner?</strong> Yes. Use the floor banner for the message people read from the aisle, and use the tabletop banner for a more specific message at the table or counter.</p>
`
  },
  {
    slug: 'how-to-design-a-sandwich-board-sign',
    faqs: [
      { q: 'What should I write on a sandwich board sign?', a: 'Write one main message, such as your business name, a standing offer or a direction, and add only the detail the reader needs. Keep wording short and use strong contrast.' },
      { q: 'Can a sandwich board have different messages on each side?', a: 'Yes. Both faces are printed, and you can use the same artwork on both or a different message on each side.' },
      { q: 'Can I change the message on a sandwich board later?', a: 'The artwork is printed directly onto the boards, so changing the message means ordering replacement boards, which are quoted separately. If you need to change messages often, consider an A-frame sign with replaceable printed panels.' },
      { q: 'Can sandwich board signs be used outdoors?', a: 'Yes. They are made for indoor and outdoor use. Bring the sign in during strong wind, and mention on your quote request if it will be left out overnight.' }
    ],
    title: 'How to Design a Sandwich Board Sign: What to Put on It',
    excerpt:
      'Choose a message that will last, decide whether both faces should match, and check the proof before the artwork is printed directly onto the boards.',
    tags: ['Buying Guide', 'Rigid Signs'],
    seo: {
      title: 'How to Design a Sandwich Board Sign',
      description:
        'Decide what to put on a sandwich board sign, whether both faces should match, and how to prepare artwork for a message printed directly on the boards.'
    },
    coverUrl: '/images/signs/sandwich-board-sign-pavement.webp',
    publishedAt: '2026-12-28T00:00:00.000Z',
    updatedAt: '2026-12-28T00:00:00.000Z',
    html: `
<p><strong>A good sandwich board sign carries one short message that people can read as they walk past, and on our boards that message should be one you expect to keep.</strong> Our <a href="/products/sandwich-board-sign">sandwich board sign</a> has the artwork printed directly onto two boards hinged at the top. Both faces are printed, with either the same artwork or a different message on each side.</p>
<p>This guide covers what to put on the sign and how to plan the two faces. For sign dimensions, see the <a href="/blog/a-frame-sign-size-guide">A-frame sign size guide</a>.</p>
<h2>Choose a Message That Will Stay the Same</h2>
<p>Because the artwork is printed directly onto the boards, the message is fixed. If you want to change it later, replacement boards are quoted separately. Start by asking how long the wording will remain accurate.</p>
<ul>
<li><strong>Works well as a fixed message:</strong> your business name and logo, opening hours that do not change, a standing offer, or a direction such as "Registration" with an arrow.</li>
<li><strong>Think twice before printing:</strong> a dated promotion, a price that changes often, or a menu item you only serve occasionally.</li>
</ul>
<p>If your message changes every week, a frame with replaceable panels may suit you better. Our <a href="/products/a-frame-sign">A-frame sign</a> is a frame with replaceable printed panels. For a wider comparison with other sign types, read <a href="/blog/yard-signs-vs-banners-vs-a-frame-signs">yard signs vs banners vs A-frame signs</a>.</p>
<h2>What to Put on a Sandwich Board Sign</h2>
<p>Anything that prints can go on the board: a logo, an offer, opening hours, a menu, a directional arrow or an event name. Whatever you choose, arrange it so the reader sees the main point first.</p>
<table>
<thead>
<tr>
<th>Use</th>
<th>Main line</th>
<th>Supporting detail</th>
</tr>
</thead>
<tbody>
<tr>
<td>Restaurant or shop entrance</td>
<td>Business name</td>
<td>A short line about what you serve or sell</td>
</tr>
<tr>
<td>Event entrance</td>
<td>Event name</td>
<td>"Entrance" or "Registration" and an arrow</td>
</tr>
<tr>
<td>Hotel or exhibition hall wayfinding</td>
<td>Destination</td>
<td>An arrow pointing the way</td>
</tr>
<tr>
<td>Clinic or office</td>
<td>Business name</td>
<td>Opening hours</td>
</tr>
</tbody>
</table>
<p>Keep the number of elements small. Use strong contrast between text and background, and make the main line noticeably larger than everything else. If you include an arrow, make sure it points in the direction the reader needs to go from the spot where the sign will stand.</p>
<h2>Same Artwork or Different Artwork on Each Face</h2>
<p><strong>Use the same artwork on both faces</strong> when people approach from two directions and need the same information. A shop sign on a sidewalk is a typical example: pedestrians coming from either way read the same message.</p>
<p><strong>Use different artwork on each face</strong> when the two directions need different instructions. For example, a wayfinding sign in a lobby could point one group of visitors toward registration and another toward an exit, depending on which way they are walking. Another option is to put your business name on one face and your opening hours on the other, if you know which face people will see when they stop.</p>
<p>Before you decide, sketch the location and mark where people come from. Label your two designs clearly as face one and face two so they are not mixed up when you send the files.</p>
<h2>Match the Amount of Content to the Sign Size</h2>
<p>Our sandwich boards come in small, medium, large or custom sizes, confirmed on the proof. We do not publish inch measurements for those size names. Smaller boards suit a counter, a doorway or an event table, and larger ones suit a sidewalk where people read from a few steps away.</p>
<p>Choose the size by where the sign stands and how far away the reader is. If you have a lot to say, cut the wording before adding more lines. The quote comes back with a proof drawn to scale, which is the point to check whether the text is comfortable to read.</p>
<h2>Prepare the Artwork and Check the Proof</h2>
<ul>
<li>Send a single-page PDF or JPEG, up to 300MB.</li>
<li>Build the file to the finished board size at 150dpi in CMYK.</li>
<li>Convert fonts to outlines. Do not include crop marks.</li>
<li>Check every detail that is hard to change later: opening hours, phone numbers, web addresses and arrow directions.</li>
</ul>
<p>See our <a href="/artwork-guidelines">artwork guidelines</a> for more on file preparation. We check every file at no charge and send a free proof before anything is printed.</p>
<h2>Place the Sign and Bring It In</h2>
<p>Sandwich boards can be used indoors or outdoors. Set the sign where it will not be knocked into foot traffic, and bring it in during strong wind. The board folds flat for storage. If the sign will be left out overnight, say so on the quote request so the right board material can be recommended.</p>
<p>No weights, anchors or lock are included; tell us if you need them and we will quote them. If a freestanding board is not the right format for the location, compare the other options on our <a href="/rigid-signs">rigid signs</a> page.</p>
<h2>Sandwich Board Design Checklist</h2>
<ol>
<li>The message will still be accurate after the sign has been in use for a while.</li>
<li>One main line, readable at a glance.</li>
<li>Same or different artwork chosen for the two faces.</li>
<li>Arrows checked against the planned location.</li>
<li>Size chosen for the location and reading distance.</li>
<li>Both faces checked on the scaled proof.</li>
</ol>
<p>We ship across the United States and Canada. When your design is ready, request a quote for a <a href="/products/sandwich-board-sign">sandwich board sign</a>.</p>
<h3>Frequently asked questions</h3>
<p><strong>What should I write on a sandwich board sign?</strong> Write one main message, such as your business name, a standing offer or a direction, and add only the detail the reader needs. Keep wording short and use strong contrast.</p>
<p><strong>Can a sandwich board have different messages on each side?</strong> Yes. Both faces are printed, and you can use the same artwork on both or a different message on each side.</p>
<p><strong>Can I change the message on a sandwich board later?</strong> The artwork is printed directly onto the boards, so changing the message means ordering replacement boards, which are quoted separately. If you need to change messages often, consider an A-frame sign with replaceable printed panels.</p>
<p><strong>Can sandwich board signs be used outdoors?</strong> Yes. They are made for indoor and outdoor use. Bring the sign in during strong wind, and mention on your quote request if it will be left out overnight.</p>
`
  }
];

export const getStaticArticle = (slug) => STATIC_ARTICLES.find((a) => a.slug === slug) || null;
