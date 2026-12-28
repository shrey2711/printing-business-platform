// Internal-linking map (Phase 4). Powers crawlable, descriptive cross-links:
//   - each product page -> 3 relevant guides
//   - each guide -> 4 relevant products (+ topic-matched related articles)
// Anchor text is always the real product/article title (never "click here").
// Shared by scripts/prerender.mjs (SSR) and the client pages.

// Product category -> most relevant guide article slugs (first 3 are used).
export const CATEGORY_GUIDES = {
  // All five canopy guides: the buying, artwork and print-coverage guides had no
  // product page linking to them, and Google had them clustered as duplicates.
  tents: ['10x10-vs-10x15-vs-10x20-custom-canopy-tents', 'custom-canopy-tent-buying-guide', 'custom-canopy-tent-wall-options-explained', 'how-to-prepare-artwork-for-a-custom-canopy-tent', 'print-coverage-explained'],
  'table-covers': ['table-runner-size-guide', 'how-to-design-a-custom-table-runner', 'pleated-vs-stretch-table-cover', '6ft-vs-8ft-table-cover', 'trade-show-display-setup-and-care-guide'],
  'banner-stands': ['standard-vs-deluxe-retractable-banner', 'x-stand-vs-retractable-banner', 'what-size-retractable-banner'],
  backdrops: ['trade-show-backdrop-size-guide', 'what-is-a-step-and-repeat', 'step-and-repeat-vs-tension-fabric-backdrop', 'trade-show-booth-design-guide', 'how-to-design-a-step-and-repeat-backdrop'],
  banners: ['banner-materials-explained', 'custom-banner-size-guide', 'trade-show-display-setup-and-care-guide', 'trade-show-display-cost', 'yard-signs-vs-banners-vs-a-frame-signs'],
  flags: ['feather-flag-size-guide', 'feather-angled-vs-convex-vs-teardrop-flags', 'single-sided-vs-double-sided-feather-flags', 'trade-show-booth-design-guide', 'trade-show-display-setup-and-care-guide'],
  'seg-kits': ['seg-modular-kit-a-vs-b-vs-c', 'trade-show-booth-design-guide', 'trade-show-display-cost', 'pop-up-display-size-guide'],
  'rigid-signs': ['yard-sign-size-guide', 'a-frame-sign-size-guide', 'yard-signs-vs-banners-vs-a-frame-signs', 'coroplast-vs-pvc-vs-aluminum-signs', 'trade-show-booth-checklist'],
  'marketing-essentials': ['business-card-size-guide', 'custom-lanyard-size-guide', 'custom-lanyard-attachments-guide', 'brochure-size-guide', 'trade-show-booth-checklist']
};
export const DEFAULT_GUIDES = ['trade-show-booth-checklist', 'trade-show-display-cost', 'trade-show-booth-design-guide'];

// Guide article slug -> most relevant product slugs (first 4 are used).
export const GUIDE_PRODUCTS = {
  'trade-show-display-cost': ['canopy-tent-10x10', 'standard-retractable-banner', 'pleated-table-covers', 'step-and-repeat-backdrop'],
  '10x10-vs-10x15-vs-10x20-custom-canopy-tents': ['canopy-tent-10x10', 'canopy-tent-10x15', 'canopy-tent-10x20', 'pleated-table-covers'],
  'custom-canopy-tent-buying-guide': ['canopy-tent-10x10', 'canopy-tent-10x15', 'canopy-tent-10x20', 'standard-retractable-banner'],
  'custom-canopy-tent-wall-options-explained': ['canopy-tent-10x10', 'canopy-tent-10x15', 'canopy-tent-10x20', 'step-and-repeat-backdrop'],
  'how-to-prepare-artwork-for-a-custom-canopy-tent': ['canopy-tent-10x10', 'step-and-repeat-backdrop', 'standard-retractable-banner', 'pleated-table-covers'],
  'print-coverage-explained': ['canopy-tent-10x10', 'step-and-repeat-backdrop', '13oz-vinyl-banner', 'pleated-table-covers'],
  'standard-vs-deluxe-retractable-banner': ['standard-retractable-banner', 'deluxe-retractable-banner', 'x-stand-banner', 'table-top-banner-stand'],
  'x-stand-vs-retractable-banner': ['x-stand-banner', 'standard-retractable-banner', 'deluxe-retractable-banner', 'table-top-banner-stand'],
  'what-size-retractable-banner': ['standard-retractable-banner', 'deluxe-retractable-banner', 'x-stand-banner', 'table-top-banner-stand'],
  'pleated-vs-stretch-table-cover': ['pleated-table-covers', 'stretch-table-covers', 'standard-retractable-banner', 'step-and-repeat-backdrop'],
  '6ft-vs-8ft-table-cover': ['pleated-table-covers', 'stretch-table-covers', 'standard-retractable-banner', 'canopy-tent-10x10'],
  'trade-show-backdrop-size-guide': ['step-and-repeat-backdrop', 'standard-retractable-banner', 'pleated-table-covers', 'deluxe-retractable-banner'],
  'trade-show-booth-checklist': ['canopy-tent-10x10', 'standard-retractable-banner', 'step-and-repeat-backdrop', 'pleated-table-covers'],
  'feather-angled-vs-convex-vs-teardrop-flags': ['feather-angled-flag', 'feather-convex-flag', 'teardrop-flag', 'canopy-tent-10x10'],
  'seg-modular-kit-a-vs-b-vs-c': ['seg-modular-trade-show-kit-a', 'seg-modular-trade-show-kit-b', 'seg-modular-trade-show-kit-c', 'step-and-repeat-backdrop'],
  'banner-materials-explained': ['13oz-vinyl-banner', '18oz-blockout-banner', 'mesh-banner', 'fabric-banner-9oz-wrinkle-free'],
  'trade-show-booth-design-guide': ['step-and-repeat-backdrop', 'standard-retractable-banner', 'canopy-tent-10x10', 'pleated-table-covers'],
  'trade-show-display-setup-and-care-guide': ['canopy-tent-10x10', 'standard-retractable-banner', 'step-and-repeat-backdrop', 'pleated-table-covers'],
  'coroplast-vs-pvc-vs-aluminum-signs': ['coroplast-signs', 'pvc-board-signs', 'acp-aluminum-signs', 'step-and-repeat-backdrop'],
  'step-and-repeat-vs-tension-fabric-backdrop': ['step-and-repeat-backdrop', 'straight-tension-fabric-display', 'standard-retractable-banner', 'pleated-table-covers'],
  'table-runner-size-guide': ['custom-table-runner', 'stretch-table-covers', 'pleated-table-covers', 'standard-retractable-banner'],
  'business-card-size-guide': ['business-cards-16pt-matte', 'flyers-80lb-uncoated', 'custom-lanyards', 'pleated-table-covers'],
  'yard-sign-size-guide': ['coroplast-signs', 'pvc-board-signs', 'acp-aluminum-signs', 'feather-angled-flag'],
  'a-frame-sign-size-guide': ['a-frame-sign', 'sandwich-board-sign', 'coroplast-signs', 'acp-aluminum-signs'],
  'feather-flag-size-guide': ['feather-angled-flag', 'feather-convex-flag', 'teardrop-flag', 'canopy-tent-10x10'],
  'what-is-a-step-and-repeat': ['step-and-repeat-backdrop', 'straight-tension-fabric-display', 'standard-retractable-banner', 'pleated-table-covers'],
  'custom-lanyard-size-guide': ['custom-lanyards', 'business-cards-16pt-matte', 'brochures-80lb-uncoated', 'step-and-repeat-backdrop'],
  'brochure-size-guide': ['brochures-80lb-uncoated', 'flyers-80lb-uncoated', 'business-cards-16pt-matte', 'custom-lanyards'],
  'pop-up-display-size-guide': ['seg-modular-trade-show-kit-a', 'seg-modular-trade-show-kit-b', 'seg-modular-trade-show-kit-c', 'straight-tension-fabric-display'],
  'custom-banner-size-guide': ['13oz-vinyl-banner', '18oz-blockout-banner', 'mesh-banner', 'fabric-banner-9oz-wrinkle-free'],
  'how-to-design-a-custom-table-runner': ['custom-table-runner', 'pleated-table-covers', 'stretch-table-covers', 'standard-retractable-banner'],
  'yard-signs-vs-banners-vs-a-frame-signs': ['coroplast-signs', 'a-frame-sign', '13oz-vinyl-banner', 'sandwich-board-sign'],
  'how-to-design-a-step-and-repeat-backdrop': ['step-and-repeat-backdrop', 'straight-tension-fabric-display', 'standard-retractable-banner', 'pleated-table-covers'],
  'single-sided-vs-double-sided-feather-flags': ['feather-angled-flag', 'feather-convex-flag', 'teardrop-flag', 'canopy-tent-10x10'],
  'custom-lanyard-attachments-guide': ['custom-lanyards', 'business-cards-16pt-matte', 'silicone-wristbands', 'brochures-80lb-uncoated'],
  'how-to-design-a-tension-fabric-display': ['straight-tension-fabric-display', 'step-and-repeat-backdrop', 'standard-retractable-banner', 'pleated-table-covers'],
  'how-to-use-a-tabletop-retractable-banner': ['table-top-banner-stand', 'standard-retractable-banner', 'pleated-table-covers', 'custom-table-runner'],
  'how-to-design-a-sandwich-board-sign': ['sandwich-board-sign', 'a-frame-sign', 'coroplast-signs', 'feather-angled-flag']
};
export const DEFAULT_PRODUCTS = ['canopy-tent-10x10', 'standard-retractable-banner', 'pleated-table-covers', 'step-and-repeat-backdrop'];

// Titles for the guides above, so the client product page can render the same
// "Guides for your booth" links as the prerendered HTML without loading articles.
export const GUIDE_TITLES = {
  '10x10-vs-10x15-vs-10x20-custom-canopy-tents': '10x10 vs 10x15 vs 10x20 Custom Canopy Tents',
  'custom-canopy-tent-buying-guide': 'Custom Canopy Tent Buying Guide',
  'custom-canopy-tent-wall-options-explained': 'Custom Canopy Tent Wall Options Explained',
  'how-to-prepare-artwork-for-a-custom-canopy-tent': 'How to Prepare Canopy Tent Artwork',
  'print-coverage-explained': 'Canopy Print Coverage Explained: Top, Valance, Walls & Inside',
  'pleated-vs-stretch-table-cover': 'Pleated vs Stretch Table Covers: Which Look Is Right for Your Booth?',
  '6ft-vs-8ft-table-cover': '6 ft vs 8 ft Table Cover: Which Size Do You Need?',
  'trade-show-display-setup-and-care-guide': 'Trade Show Display Setup & Care Guide',
  'standard-vs-deluxe-retractable-banner': 'Standard Retractable Banner vs Deluxe Retractable Banner: Which Should You Choose?',
  'x-stand-vs-retractable-banner': 'X-Stand vs Retractable Banner: Which Banner Stand Is Right for You?',
  'what-size-retractable-banner': 'What Size Retractable Banner Should I Buy?',
  'trade-show-backdrop-size-guide': 'Trade Show Backdrop Size Guide: Choosing a Step & Repeat',
  'step-and-repeat-vs-tension-fabric-backdrop': 'Step & Repeat Backdrop vs Tension Fabric Display: Which Backdrop Fits Your Booth?',
  'trade-show-booth-design-guide': 'Trade Show Booth Design: Layout & Branding',
  'banner-materials-explained': 'Banner Materials: Vinyl, Blockout, Mesh & Fabric',
  'trade-show-display-cost': 'How Much Does a Trade Show Display Cost?',
  'feather-angled-vs-convex-vs-teardrop-flags': 'Feather Angled vs Convex vs Teardrop Flags',
  'seg-modular-kit-a-vs-b-vs-c': 'SEG Modular Kit A vs B vs C',
  'coroplast-vs-pvc-vs-aluminum-signs': 'Coroplast vs PVC vs Aluminum Signs: Which Rigid Sign Should You Choose?',
  'trade-show-booth-checklist': 'The Complete Trade Show Booth Checklist',
  'table-runner-size-guide': 'Table Runner Size Guide: Length and Width (6ft, 8ft)',
  'business-card-size-guide': 'Business Card Size Guide: Dimensions, Bleed and Paper',
  'yard-sign-size-guide': 'Yard Sign Size Guide: Common Dimensions and Best Uses',
  'a-frame-sign-size-guide': 'A-Frame Sign Size Guide: How to Choose the Right Size',
  'feather-flag-size-guide': 'Feather Flag Size Guide: Heights and Base Options Explained',
  'what-is-a-step-and-repeat': 'What Is a Step and Repeat? A Simple Guide for Events and Trade Shows',
  'custom-lanyard-size-guide': 'Custom Lanyard Size Guide: Widths, Lengths, Print Options',
  'brochure-size-guide': 'Brochure Size Guide: Flat Sizes, Folds, and How to Choose',
  'pop-up-display-size-guide': 'Pop Up Display Size Guide: 10x10 or 10x20 Booths',
  'custom-banner-size-guide': 'Custom Banner Size Guide: Vinyl, Fabric, and Outdoor Sizes',
  'how-to-design-a-custom-table-runner': 'How to Design a Custom Table Runner: Logo Placement and Artwork',
  'yard-signs-vs-banners-vs-a-frame-signs': 'Yard Signs vs Banners vs A-Frame Signs: Which One Do You Need?',
  'how-to-design-a-step-and-repeat-backdrop': 'How to Design a Step and Repeat Backdrop: Sponsor Logos, Layout and Artwork',
  'single-sided-vs-double-sided-feather-flags': 'Single-Sided vs Double-Sided Feather Flags: Which Print Option Do You Need?',
  'custom-lanyard-attachments-guide': 'Custom Lanyard Attachments Guide: Swivel Hook, Bulldog Clip, Split Ring or Cell Phone Loop',
  'how-to-design-a-tension-fabric-display': 'How to Design a Tension Fabric Display: Layout and Artwork',
  'how-to-use-a-tabletop-retractable-banner': 'How to Use a Tabletop Retractable Banner at Events',
  'how-to-design-a-sandwich-board-sign': 'How to Design a Sandwich Board Sign: What to Put on It'
};

export const guidesForCategory = (cat) => (CATEGORY_GUIDES[cat] || DEFAULT_GUIDES).slice(0, 5);
export const productsForGuide = (slug) => (GUIDE_PRODUCTS[slug] || DEFAULT_PRODUCTS).slice(0, 4);

// Learning Center guides linked from every city page (§17 item 7) — descriptive,
// non-city-qualified anchors for anchor diversity. Slugs verified in staticArticles.
export const CITY_BOOTH_GUIDES = [
  { slug: 'trade-show-booth-checklist', label: 'Trade Show Booth Checklist' },
  { slug: 'custom-canopy-tent-buying-guide', label: 'Custom Canopy Tent Buying Guide' },
  { slug: 'trade-show-display-cost', label: 'Trade Show Display Cost Guide' },
  { slug: 'trade-show-backdrop-size-guide', label: 'Trade Show Backdrop Size Guide' }
];
