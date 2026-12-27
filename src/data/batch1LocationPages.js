// Batch 1 Location × Product pages (2026-12-23). Shared by CityCategoryPage
// and scripts/prerender.mjs so the interactive modules and the crawlable HTML
// stay in step. Copy uses only verified /shipping policy and live product slugs.

export const BATCH1_PAGES = {
  'trade-show-displays/vancouver': { citySlug: 'vancouver', catSlug: 'trade-show-displays', kind: 'displays' },
  'trade-show-displays/chicago': { citySlug: 'chicago', catSlug: 'trade-show-displays', kind: 'displays' },
  'trade-show-displays/los-angeles': { citySlug: 'los-angeles', catSlug: 'trade-show-displays', kind: 'displays' },
  'trade-show-canopies/edmonton': { citySlug: 'edmonton', catSlug: 'trade-show-canopies', kind: 'canopies' },
  'trade-show-displays/las-vegas': { citySlug: 'las-vegas', catSlug: 'trade-show-displays', kind: 'displays' },
  'trade-show-displays/toronto': { citySlug: 'toronto', catSlug: 'trade-show-displays', kind: 'displays' }
};

export const isBatch1Page = (catSlug, citySlug) => !!BATCH1_PAGES[`${catSlug}/${citySlug}`];

export const BATCH1_PATHS = Object.keys(BATCH1_PAGES).map((k) => `/${k}`);

const DISPLAY_KITS = {
  '10x10-portable': [
    { slug: 'straight-tension-fabric-display', name: 'Straight Tension Fabric Display', why: 'A pillowcase graphic on aluminum tubes packs into a travel case for fly-in booths.' },
    { slug: 'standard-retractable-banner', name: 'Standard Retractable Banner', why: 'Aisle-side headline that sets up without tools.' },
    { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Fitted cover for the demo or literature table.' }
  ],
  '10x10-impact': [
    { slug: 'seg-modular-trade-show-kit-a', name: 'SEG Modular Trade Show Kit A', why: 'Edge-to-edge silicone-edge graphics for a compact inline booth.' },
    { slug: 'deluxe-retractable-banner', name: 'Deluxe Retractable Banner', why: 'Taller aisle presence beside the SEG wall.' },
    { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Keeps the front counter finished and color-matched.' }
  ],
  '10x20-impact': [
    { slug: 'seg-modular-trade-show-kit-b', name: 'SEG Modular Trade Show Kit B', why: 'Wider SEG run for a 10×20 inline footprint.' },
    { slug: 'straight-tension-fabric-display', name: 'Straight Tension Fabric Display', why: 'Secondary wall or meeting-area backdrop.' },
    { slug: 'deluxe-retractable-banner', name: 'Deluxe Retractable Banner', why: 'Marks the aisle edge of the longer booth.' }
  ],
  '20x20-impact': [
    { slug: 'seg-modular-trade-show-kit-c', name: 'SEG Modular Trade Show Kit C', why: 'Island-scale SEG graphics readable from multiple aisles.' },
    { slug: 'step-and-repeat-backdrop', name: 'Step and Repeat Backdrop', why: 'Press and sponsor photo wall for the island lounge.' },
    { slug: 'custom-table-runner', name: 'Custom Table Runner', why: 'Finishes a demo counter without covering the whole table.' }
  ],
  tabletop: [
    { slug: 'table-top-banner-stand', name: 'Table Top Banner Stand', why: 'Counter-height graphic for ballroom and association tables.' },
    { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Fitted cover that stays tidy on a 6 ft or 8 ft table.' },
    { slug: 'standard-retractable-banner', name: 'Standard Retractable Banner', why: 'Floor stand behind the table when the venue allows it.' }
  ],
  camera: [
    { slug: 'step-and-repeat-backdrop', name: 'Step and Repeat Backdrop', why: 'Logo grid that stays readable when photos are cropped.' },
    { slug: 'straight-tension-fabric-display', name: 'Straight Tension Fabric Display', why: 'Matte tension fabric that photographs without vinyl glare.' },
    { slug: 'deluxe-retractable-banner', name: 'Deluxe Retractable Banner', why: 'Sponsor or session signage beside the media wall.' }
  ]
};

const CANOPY_KITS = {
  '10x10-wind': [
    { slug: 'canopy-tent-10x10', name: "10' × 10' Custom Canopy Tent", why: 'Standard pad size for exhibitor lots and mobile sponsorships.' },
    { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Fitted covers stay put when prairie gusts hit an open table.' },
    { slug: 'feather-angled-flag', name: 'Feather Angled Flags', why: 'Tall roadside marker when the canopy sits back from the aisle.' }
  ],
  '10x15-indoor': [
    { slug: 'canopy-tent-10x15', name: "10' × 15' Custom Canopy Tent", why: 'Room for a product counter and shaded seating in a hybrid hall.' },
    { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Brands the demo table under the canopy.' },
    { slug: 'teardrop-flag', name: 'Teardrop Flags', why: 'Adds height without taking floor space from the tent.' }
  ],
  '10x20-festival': [
    { slug: 'canopy-tent-10x20', name: "10' × 20' Custom Canopy Tent", why: 'Pavilion footprint for sampling, equipment demos and festival pads.' },
    { slug: 'feather-angled-flag', name: 'Feather Angled Flags', why: 'Pulls visitors across wide outdoor aisles.' },
    { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Keeps literature readable in open-lot wind.' }
  ]
};

export const kitFor = (kind, footprint, priority) => {
  if (kind === 'banners') {
    if (priority === 'wind' || footprint === 'fence-wind') {
      return [
        { slug: 'mesh-banner', name: 'Mesh Banner', why: 'Lets wind pass through on fences, perimeters and open sites.' },
        { slug: '13oz-vinyl-banner', name: '13oz Vinyl Banner', why: 'Solid alternative for sheltered outdoor walls; tie off every grommet.' }
      ];
    }
    if (priority === 'two-sided' || footprint === 'indoor-event') {
      return [
        { slug: 'fabric-banner-9oz-wrinkle-free', name: '9oz Wrinkle-Free Fabric Banner', why: 'Soft, smooth finish for indoor sponsor walls, stages and receptions.' },
        { slug: '18oz-blockout-banner', name: '18oz Blockout Banner', why: 'Blocks show-through where people view the banner from both sides.' },
        { slug: 'standard-retractable-banner', name: 'Standard Retractable Banner', why: 'Freestanding sign for entrances and registration desks.' }
      ];
    }
    if (footprint === 'outdoor-general') {
      return [
        { slug: '13oz-vinyl-banner', name: '13oz Vinyl Banner', why: 'General-purpose indoor/outdoor banner with grommets for tying off.' },
        { slug: 'a-frame-sign', name: 'A-Frame Sign', why: 'Sidewalk or entrance directional sign beside the banner.' }
      ];
    }
    return [
      { slug: 'fabric-banner-9oz-wrinkle-free', name: '9oz Wrinkle-Free Fabric Banner', why: 'Booth backdrop with a clean fabric finish.' },
      { slug: 'deluxe-retractable-banner', name: 'Deluxe Retractable Banner', why: 'Taller freestanding graphic beside the booth.' },
      { slug: 'stretch-table-covers', name: 'Stretch Table Covers', why: 'Finishes the front table to match the banner.' }
    ];
  }
  if (kind === 'canopies') {
    if (footprint === '10x15') return CANOPY_KITS['10x15-indoor'];
    if (footprint === '10x20') return CANOPY_KITS['10x20-festival'];
    return CANOPY_KITS['10x10-wind'];
  }
  if (priority === 'camera' || footprint === 'tabletop') return priority === 'camera' ? DISPLAY_KITS.camera : DISPLAY_KITS.tabletop;
  if (footprint === '10x20') return DISPLAY_KITS['10x20-impact'];
  if (footprint === '20x20') return DISPLAY_KITS['20x20-impact'];
  if (priority === 'portable') return DISPLAY_KITS['10x10-portable'];
  return DISPLAY_KITS['10x10-impact'];
};

export const DEFAULT_KIT = (kind) => kitFor(kind, kind === 'canopies' ? '10x10' : (kind === 'banners' ? 'indoor-event' : '10x10'), kind === 'canopies' ? 'wind' : (kind === 'banners' ? 'standard' : 'portable'));

export const BATCH1_VENUES = {
  vancouver: {
    fireCode: 'CAN/ULC-S109',
    fireNote: 'British Columbia exhibit halls commonly ask for CAN/ULC-S109 flame-resistance paperwork on booth fabrics, drapes and soft signage. Confirm inline height caps and electrical drops with the show contractor.',
    venues: [
      {
        id: 'vcc',
        name: 'Vancouver Convention Centre (East & West)',
        profile: 'Coal Harbour waterfront halls host international conferences, mining conventions and green-building expos. The West Building has column-free rooms and strong daylight along the seawall, so matte tension fabric and SEG graphics read more cleanly than glossy vinyl. Move-in follows marshalling schedules, so wheeled cases that two people can roll to an inline booth keep setup calm.',
        checklist: ['Confirm West vs East building on the shipping label', 'Pack fabric certificates with the booth kit', 'Use wheeled cases sized for two-person move-in', 'Request electrical drops before the exhibitor kit closes']
      },
      {
        id: 'pne',
        name: 'PNE Forum & Pacific Coliseum',
        profile: 'Hastings Park halls in East Vancouver host consumer shows, food markets and home-and-garden fairs. Foot traffic moves in wide waves, so high-contrast backdrops, table throws and upright retractable stands help mark a sampling or lead-capture perimeter.',
        checklist: ['Plan a clear aisle-facing headline', 'Bring a fitted table cover for sampling', 'Keep cases compact for fairground docks', 'Check consumer-show move-in hours']
      },
      {
        id: 'hotels',
        name: 'Burnaby & Richmond conference hotels',
        profile: 'Technology, forestry and healthcare associations often run tabletop showcases in ballrooms near Metrotown or YVR. Tabletop banner stands and slim pop-up walls pack into a trunk and set up without ladders.',
        checklist: ['Confirm ballroom ceiling and table size', 'Pack a tabletop stand and fitted cover', 'Ask the hotel about parcel receiving', 'Leave time for YVR or downtown hotel delivery']
      }
    ]
  },
  chicago: {
    fireCode: 'NFPA 701',
    fireNote: 'Chicago exhibition venues commonly require NFPA 701 flame-propagation documentation for booth fabrics, banners and soft displays. McCormick Place also publishes line-of-sight and booth-height rules by inline, perimeter or island space.',
    venues: [
      {
        id: 'mccormick',
        name: 'McCormick Place',
        profile: 'North America’s largest convention complex fills four interconnected buildings on the Near South Side. Long aisles swallow low-contrast signs, so tall SEG or tension-fabric graphics help a booth read from several spaces away. Material handling is typically billed by weight, which is why aluminum frames and foldable fabric skins matter.',
        checklist: ['Read union and drayage rules in the exhibitor kit', 'Note advance-warehouse receiving dates', 'Submit fire certificates before the deadline', 'Label every carton with booth number and show name']
      },
      {
        id: 'rosemont',
        name: 'Donald E. Stephens Convention Center (Rosemont)',
        profile: 'Minutes from O’Hare, this hall draws regional B2B conferences, automotive expos and association shows. Many teams arrive the evening before move-in, so tool-free pop-ups, tabletop stands and wheeled soft cases let a small crew finish a 10×10 without extra labor.',
        checklist: ['Confirm hotel vs hall delivery', 'Pack tool-free hardware', 'Check evening move-in windows', 'Keep a tabletop kit for breakout rooms']
      },
      {
        id: 'navy-pier',
        name: 'Navy Pier Festival Hall',
        profile: 'The lakefront hall hosts art fairs, consumer expos and corporate summits under a vaulted roof. Compact modular kits, directional signs and fitted table covers keep a dense aisle footprint tidy.',
        checklist: ['Measure the assigned Festival Hall space', 'Use compact modular frames', 'Add directional aisle signage', 'Plan lakefront load-in timing']
      }
    ]
  },
  'los-angeles': {
    fireCode: 'CA Title 19 + NFPA 701',
    fireNote: 'Los Angeles and Orange County fire marshals commonly reference California Code of Regulations Title 19 together with NFPA 701 for booth fabrics, canopies and drapes. Keep certificates with the booth kit on move-in day.',
    venues: [
      {
        id: 'lacc',
        name: 'Los Angeles Convention Center',
        profile: 'South and West Halls beside L.A. Live host automotive, gaming, pop-culture and B2B shows. Wide corridors reward bold color blocking. SEG walls and matte dye-sublimated fabric reduce flash reflection when buyers or press photograph the booth.',
        checklist: ['Confirm South vs West Hall receiving', 'Choose matte fabric for camera-heavy shows', 'Check advance-warehouse cutoff dates', 'Keep Title 19 / NFPA 701 paperwork on site']
      },
      {
        id: 'anaheim',
        name: 'Anaheim Convention Center',
        profile: 'Orange County’s large exhibit halls host natural-products, music-gear and healthcare conventions. Modular frames help a 10×20 or 20×20 kit reconfigure between a flagship Anaheim show and a smaller regional booth later in the year.',
        checklist: ['Plan I-5 transit separately from production', 'Use modular panels that can be reconfigured', 'Confirm Anaheim warehouse labeling', 'Allow buffer before the receiving cutoff']
      },
      {
        id: 'pasadena',
        name: 'Pasadena Convention Center & Westside spaces',
        profile: 'Boutique B2B forums, studio press events and brand pop-ups from Pasadena to Santa Monica often run on one-day schedules. Portable pop-up frames, step-and-repeat walls and retractable stands fit an SUV and assemble without power tools.',
        checklist: ['Pack an SUV-friendly kit', 'Bring a step-and-repeat for press photos', 'Confirm one-day load-in rules', 'Keep retractable stands for wayfinding']
      }
    ]
  },
  edmonton: {
    fireCode: 'CAN/ULC-S109',
    fireNote: 'Alberta public events and indoor facilities commonly expect CAN/ULC-S109 flame-resistance on canopy fabrics. Outdoor festival permits often require weighted leg ballasts on paved plazas where stakes are not allowed.',
    venues: [
      {
        id: 'expo',
        name: 'Edmonton EXPO Centre (Northlands)',
        profile: 'The city’s main trade and consumer venue hosts energy forums, farm and ranch exhibitions, home shows and outdoor lot activations. Inside high-bay halls a 10×10 or 10×20 canopy frames a mini-pavilion; on the grounds, full-bleed valance lettering helps visitors find the pad across parking-lot aisles.',
        checklist: ['Confirm indoor hall vs outdoor pad rules', 'Bring ballast for paved lots', 'Check canopy fire tags', 'Plan Capital Region courier timing']
      },
      {
        id: 'ecc',
        name: 'Edmonton Convention Centre & downtown festival grounds',
        profile: 'The river-valley convention centre anchors B2B summits, while Churchill Square and nearby parks host outdoor markets. Half walls or a full back wall cut cross-breezes, shield tablets from glare and add logo space behind staff.',
        checklist: ['Ask whether stakes or weights are required', 'Add a back wall for wind and glare', 'Confirm downtown dock access', 'Pack walls with the canopy order']
      },
      {
        id: 'region',
        name: 'St. Albert, Sherwood Park & Nisku events',
        profile: 'Capital Region suppliers run mobile roadshows across Leduc, Nisku, Spruce Grove and Sherwood Park. Pop-up frames fold into a pickup or cargo van. Anchor every leg with ballast on asphalt or stakes on turf.',
        checklist: ['Match anchors to asphalt vs turf', 'Keep the frame packed for repeat stops', 'Check municipal festival permits', 'Allow courier days after production']
      }
    ]
  },
  'las-vegas': {
    fireCode: 'NFPA 701',
    fireNote: 'Las Vegas exhibitors commonly must meet NFPA 701 for booth fabrics and soft signage, plus Clark County Fire Department layout rules for islands, covered structures or displays above standard inline height.',
    venues: [
      {
        id: 'lvcc',
        name: 'Las Vegas Convention Center',
        profile: 'West, Central, North and South Halls off Paradise Road host technology, automotive, construction and manufacturing shows. Long sightlines reward full-bleed SEG walls and tall tension-fabric backwalls. Keep headlines short — attendees walking between halls give a booth only a few seconds.',
        checklist: ['Target the advance-warehouse cutoff, not move-in morning', 'Use tall, uncluttered headlines', 'Confirm hall-specific marshalling slots', 'Keep NFPA 701 certificates with the booth']
      },
      {
        id: 'venetian',
        name: 'The Venetian Expo',
        profile: 'The Strip-connected hall (formerly Sands Expo) draws retail, apparel, security and fintech crowds. Tighter inline corridors need clean perimeter framing: a crisp backwall plus a fitted table cover so visitors recognize the brand without blocking aisle flow.',
        checklist: ['Keep the aisle edge clear', 'Pair a backwall with a fitted table cover', 'Confirm Venetian receiving rules', 'Plan hotel vs warehouse delivery']
      },
      {
        id: 'mandalay',
        name: 'Mandalay Bay Convention Center',
        profile: 'The south-Strip venue hosts corporate conferences, franchise conventions and food-and-beverage shows. Modular displays and retractable stands can move from the expo floor to evening hospitality suites.',
        checklist: ['Pack hardware that can move upstairs', 'Confirm suite vs hall delivery', 'Bring a retractable for receptions', 'Check south-Strip marshalling times']
      }
    ]
  },
  toronto: {
    fireCode: 'CAN/ULC-S109',
    fireNote: 'Ontario halls including MTCC and Enercare Centre commonly require CAN/ULC-S109 flame-resistance under the Ontario Fire Code. Confirm bilingual overhead signs, island heights and contractor approvals before the exhibitor deadline.',
    venues: [
      {
        id: 'mtcc',
        name: 'Metro Toronto Convention Centre',
        profile: 'North and South Buildings beside Union Station host mining, tech, healthcare and financial conferences. Downtown marshalling and freight elevators favor lightweight aluminum SEG systems and collapsible tension-fabric walls over bulky wood crates.',
        checklist: ['Confirm North vs South Building receiving', 'Use rolling cases for freight elevators', 'Keep CAN/ULC-S109 paperwork ready', 'Allow downtown courier buffer']
      },
      {
        id: 'enercare',
        name: 'Enercare Centre (Exhibition Place)',
        profile: 'The Lake Ontario waterfront halls house large consumer, boat, home and food-service exhibitions. Weekend crowds fill wide avenues, so SEG walls, double-sided retractable banners and dye-sublimated table covers keep the brand visible at the booth edge.',
        checklist: ['Plan for high weekend traffic', 'Use double-sided aisle signs if needed', 'Confirm Exhibition Place docks', 'Pack washable table covers']
      },
      {
        id: 'mississauga',
        name: 'International Centre & Toronto Congress Centre',
        profile: 'Airport-corridor halls in Mississauga and Etobicoke host manufacturing, logistics, franchise and wholesale shows. Exhibitors driving Highway 401 or flying into YYZ favor modular kits that assemble without tools and swap graphics for the next event.',
        checklist: ['Confirm Mississauga vs Etobicoke venue', 'Pack tool-free modular frames', 'Allow Pearson-area courier time', 'Keep spare graphics for the next show']
      }
    ]
  }
};

export const BATCH1_EXTRA = {
  vancouver: {
    complianceH2: 'Canadian flame-retardant readiness for Vancouver halls',
    compliance: 'Major British Columbia exhibit halls commonly require booth fabrics, drapes and soft signage to meet CAN/ULC-S109, alongside Vancouver Fire Rescue Services floor-plan approvals for larger island builds. Confirm fabric certificates, inline height caps and electrical drops with the show contractor before the exhibitor kit closes.',
    shippingH2: 'Planning production and shipping to British Columbia',
    shipping: 'Every Apex display is printed to order. Production starts in business days only after you approve a free artwork proof in writing. Table covers and canopy tents run 6–8 business days standard, with a 2–3 business day rush option at checkout. Displays, banners and backdrops list their own production lead times on each product page. Rush shortens printing, not courier transit. Apex is online-only, with no Vancouver storefront, and ships to a Lower Mainland office, downtown hotel or designated show warehouse. See Shipping & Delivery Times, and report transit damage within 3 days under Returns, Reprints and Reships.'
  },
  chicago: {
    complianceH2: 'Flame-resistance and hall compliance in Illinois',
    compliance: 'Chicago exhibition venues commonly require booth fabrics, banners and soft displays to meet NFPA 701, and McCormick Place publishes line-of-sight and booth-height rules by inline, perimeter or island space. Check the exhibitor kit for union setup rules, advance-warehouse dates and fire-certificate deadlines well ahead of move-in.',
    shippingH2: 'Scheduling production and Midwest delivery',
    shipping: 'Apex counts production in business days from written proof approval, not from payment. Table covers and canopy tents run 6–8 business days standard, with a 2–3 business day rush at checkout. Displays, banner stands and backdrops list individual lead times on each product page. Rush speeds printing only. For Chicago conventions, add buffer ahead of the contractor’s advance-warehouse cutoff. Apex is online-only and delivers to a Chicago office, hotel or freight warehouse. See Shipping and Returns for the 3-day transit-damage window.'
  },
  'los-angeles': {
    complianceH2: 'California flame-retardant compliance for LA booths',
    compliance: 'California exhibition rules commonly pair NFPA 701 with California Code of Regulations Title 19 for booth fabrics, canopies and decorative drapes. Review the show’s fire-safety packet, verify inline versus island height limits, and keep certificates handy on move-in day.',
    shippingH2: 'Ordering and delivery timelines for Los Angeles',
    shipping: 'Apex prints to order after written approval of a free artwork proof. Table covers and canopy tents take 6–8 business days standard, or 2–3 business days with rush at checkout. Displays, backdrops and banner stands show individual lead times on each product page. Rush speeds printing only. Factor transit when shipping to an LACC or Anaheim advance warehouse. Apex is online-only, with no LA showroom, and delivers to a studio, office, hotel or venue warehouse.'
  },
  edmonton: {
    complianceH2: 'Canadian fire safety and ballast planning in Edmonton',
    compliance: 'Public event organizers and indoor facilities across Alberta commonly expect canopy fabrics to comply with CAN/ULC-S109, and municipal outdoor permits often require weighted leg ballasts on paved plazas. Verify wind guidelines, overhead clearance and fire-tag paperwork with the Edmonton event coordinator before move-in.',
    shippingH2: 'Turnaround, CAD pricing and shipping to Alberta',
    shipping: 'Custom canopy tents and table covers carry 6–8 business days standard production after written proof approval, with a 2–3 business day rush selectable at checkout. Courier transit across Alberta is separate. Canopy pricing is offered in CAD or USD. Apex is online-only, with no Edmonton storefront, and ships to a shop, office or venue dock.'
  },
  'las-vegas': {
    complianceH2: 'Clark County fire compliance and warehouse prep',
    compliance: 'Las Vegas exhibitors commonly meet NFPA 701 for booth fabrics and soft signage, plus Clark County Fire Department booth-layout rules for islands, covered structures or displays above standard inline heights. Major contractors also enforce advance-warehouse windows weeks before show open.',
    shippingH2: 'Managing deadlines and shipping to Las Vegas',
    shipping: 'Apex hardware and graphics print after written proof approval. Table covers and canopy tents take 6–8 business days standard, with a 2–3 business day rush at checkout. Each display, stand or backdrop product page states its own production schedule. Rush shortens factory time only. Aim for the contractor’s advance-warehouse deadline. Apex is online-only, with no Las Vegas showroom, and ships to a warehouse, hotel business center or Nevada office.'
  },
  toronto: {
    complianceH2: 'Ontario Fire Code and Canadian venue standards',
    compliance: 'Ontario exhibition halls, including MTCC and Enercare Centre, commonly require booth fabrics, drapes and soft signage to meet CAN/ULC-S109 under the Ontario Fire Code. If the booth includes bilingual English and French messaging, overhead signs or an island above inline height, confirm approvals with the show contractor before the exhibitor deadline.',
    shippingH2: 'Production, CAD pricing and shipping across the GTA',
    shipping: 'Every Apex display is made to order, with production counted in business days from written proof approval. Table covers and canopy tents run 6–8 business days standard, with a 2–3 business day rush at checkout. Banners, stands, backdrops and modular displays list individual production times on each product page. Rush speeds manufacturing, not courier transit. Apex is online-only, with no Toronto showroom, and ships to GTA offices, downtown hotels and venue warehouses. Canopy pricing is available in CAD or USD.'
  }
};

export const CALCULATOR_DISCLAIMER = (city) =>
  `Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to ${city}.`;

export const BATCH1_FAQS = {
  vancouver: [
    { q: 'Do you ship trade show displays directly to the Vancouver Convention Centre or a downtown hotel?', a: 'Yes. Apex ships across Canada to business offices, downtown Vancouver hotels and convention advance warehouses. We do not have a special delivery arrangement with the venue, so give us the exact receiving address and follow the show’s current freight, labeling and delivery-window requirements before you enter the ship-to address.' },
    { q: 'Are prices available in Canadian dollars for BC exhibitors?', a: 'Yes. Canopy pricing is available in USD or CAD, and the team can confirm totals and shipping estimates for Vancouver deliveries before you place an order.' },
    { q: 'How early should we approve artwork for a Vancouver trade show?', a: 'Count backward from the advance-warehouse cutoff or hotel arrival date, subtracting courier transit time and the product’s production window from the day you approve the proof in writing. Table covers and canopy tents run 6–8 business days, or 2–3 with rush.' },
    { q: 'What booth display works best for flying into YVR without freight drayage?', a: 'A lightweight Straight Tension Fabric Display paired with a Standard Retractable Banner and Stretch Table Cover fits compact carry cases that avoid heavy crating for a Vancouver fly-in booth.' },
    { q: 'What happens if a display arrives damaged before our Vancouver event?', a: 'Inspect every carton as soon as it arrives. If anything is damaged in transit, contact Apex within 3 days of delivery so a reship can be arranged under the Returns, Reprints and Reships policy.' }
  ],
  chicago: [
    { q: 'Can lightweight displays lower my McCormick Place drayage costs?', a: 'Yes. Material handling fees at major Chicago conventions are typically billed by weight. Replacing heavy timber or rigid panels with aluminum tension-fabric frames and foldable dye-sublimated graphics trims shipment weight.' },
    { q: 'Do you ship directly to Rosemont hotels or McCormick Place advance warehouses?', a: 'Yes. Apex ships throughout Illinois and the US to offices, O’Hare and downtown hotels, and official show advance warehouses. We do not have a special delivery arrangement with the venue, so give us the exact receiving address and follow freight, labeling and delivery-window rules, including company name, booth number and show name.' },
    { q: 'What is the best display for a compact association table in Chicagoland?', a: 'For 6-foot or 8-foot association tables, combine a Table Top Banner Stand, a fitted Stretch Table Cover, and a Standard Retractable Banner if the venue permits floor stands behind the table.' },
    { q: 'Does rush production speed overnight delivery to Chicago?', a: 'No. Rush production shortens printing turnaround, for example 2–3 business days instead of 6–8 on table covers and canopies, but courier transit time is added afterward. Contact Apex with the Chicago in-hands date if the deadline is tight.' },
    { q: 'How do I make sure my Chicago booth graphics meet fire codes?', a: 'Confirm NFPA 701 requirements in the venue exhibitor rules and request fabric details ahead of the fire-marshal filing deadline. Review the free artwork proof early so printing finishes with time to spare.' }
  ],
  'los-angeles': [
    { q: 'Why do matte fabric displays perform better at LA trade shows?', a: 'Many Los Angeles and Anaheim shows involve smartphone photography, video interviews and overhead spotlights. Matte dye-sublimated tension fabric absorbs glare instead of reflecting camera flashes, keeping logos and product shots crisp.' },
    { q: 'Do you ship across the wider LA metro area, including Pasadena, Anaheim and Riverside?', a: 'Yes. Apex ships across California and the US to offices, event studios, hotels and convention advance warehouses in Downtown LA, Anaheim, Pasadena, Burbank, Santa Monica and the Inland Empire.' },
    { q: 'How can I plan around tight LACC or Anaheim advance-warehouse deadlines?', a: 'Start from the warehouse receiving cutoff, subtract courier transit days, then subtract the product’s production days from the written proof approval date. We do not have a special delivery arrangement with the venue, so give us the exact receiving address and follow freight, labeling and delivery-window rules.' },
    { q: 'Can I reuse one modular booth across multiple Southern California shows?', a: 'Yes. Modular aluminum frames such as SEG Modular Trade Show Kit B and the Straight Tension Fabric Display accept replacement fabric graphics, so messaging can change between Anaheim, Downtown LA and regional pop-ups without rebuying hardware.' },
    { q: 'What should I check when my shipment arrives in Los Angeles?', a: 'Open and inspect every box upon delivery. If anything was damaged by the courier, notify Apex within 3 days of delivery so replacement items can be reshipped under the Returns, Reprints and Reships policy.' }
  ],
  edmonton: [
    { q: 'Should we add full walls or half walls for outdoor Edmonton festivals?', a: 'Half walls let the team interact across the booth perimeter while blocking lower-level wind and hiding storage totes. A full back wall adds shade, wind protection and a clean logo backdrop at open lots around Northlands or river-valley parks.' },
    { q: 'Can Edmonton businesses order canopies in Canadian dollars?', a: 'Yes. Canopy pricing is available in CAD or USD, and Apex ships directly to commercial addresses, event venues and hotels throughout Edmonton and the Capital Region.' },
    { q: 'How fast can a custom canopy tent reach Edmonton?', a: 'Standard canopy production runs 6–8 business days from written proof approval, or 2–3 business days with rush production, plus courier transit time to Alberta. Share the exact in-hands date beforehand so feasibility can be confirmed.' },
    { q: 'Why pair a stretch table cover with an outdoor canopy tent?', a: 'Loose cloth drapes whip around in Alberta wind gusts. A fitted Stretch Table Cover hugs the table legs, stays wrinkle-free and keeps branding readable through the afternoon.' },
    { q: 'How do Edmonton canopies coordinate with provincial Alberta orders?', a: 'Whether you exhibit only in Edmonton or travel the QEII corridor to Red Deer and Calgary, the canopy frame packs for repeat deployment. Broader provincial details live on the Alberta Locations page. Apex has no special delivery arrangement with Edmonton venues, so give us the exact receiving address and follow freight, labeling and delivery-window rules.' }
  ],
  'las-vegas': [
    { q: 'Should I ship my Las Vegas booth to the advance warehouse or my Strip hotel?', a: 'For large modular SEG kits or multi-carton orders, shipping to the show contractor’s advance warehouse puts crates in the booth space when move-in starts. For smaller retractable stands or compact fabric walls, a hotel business center can work if parcel-handling fees are confirmed first. Apex has no special delivery arrangement with the venue, so give us the exact receiving address and follow freight, labeling and delivery-window rules.' },
    { q: 'How can I make a 10×10 booth stand out inside the LVCC?', a: 'Use edge-to-edge tensioned graphics such as SEG Modular Trade Show Kit A, keep headlines in the upper third of the wall above shoulder height, and limit copy to one clear value proposition instead of dense paragraphs.' },
    { q: 'How far ahead should I approve artwork for a Las Vegas trade show?', a: 'Work backward from the advance-warehouse closing date, allowing for courier transit to Nevada plus the product’s production business days after written proof approval. Early proof approval is the best defense against missed receiving cutoffs.' },
    { q: 'Does rush production speed up courier shipping to Las Vegas?', a: 'No. Rush production compresses factory print time, such as 2–3 business days instead of 6–8 on table covers and canopies, while courier transit remains separate. Reach out with the Las Vegas in-hands date if you need help confirming a tight window.' },
    { q: 'Are Apex displays reusable across multiple Vegas shows each year?', a: 'Yes. Aluminum tube and SEG frames are built for repeated assembly, and you can order fresh printed fabric skins whenever campaign messaging changes between Las Vegas shows.' }
  ],
  toronto: [
    { q: 'Can you print bilingual English and French trade show graphics for Canadian events?', a: 'Yes. Because every graphic is custom printed from your approved digital proof, you can include English, French or dual-language layouts across any backdrop, banner stand or table cover for a Toronto or GTA event.' },
    { q: 'Do you deliver to Mississauga, Markham and downtown Toronto convention warehouses?', a: 'Yes. Apex ships across Ontario and Canada to commercial offices, downtown Toronto hotels and designated advance warehouses serving MTCC, Enercare Centre and airport-corridor venues. We do not have a special delivery arrangement with those venues, so give us the exact receiving address and follow freight, labeling and delivery-window rules.' },
    { q: 'What hardware works best when taking GO Transit or loading into downtown Toronto?', a: 'A Straight Tension Fabric Display paired with a Deluxe Retractable Banner and Custom Table Runner travels in compact carry bags that fit a trunk, GO Transit luggage rack or rolling cart without forklift drayage at Union Station or an MTCC freight elevator.' },
    { q: 'How early should GTA teams sign off on artwork before a major convention?', a: 'Subtract both courier transit days and the item’s production window from the advance-warehouse cutoff or hotel delivery date. Approving the digital proof promptly locks in the production slot. Table covers and canopies run 6–8 business days, or 2–3 with rush.' },
    { q: 'What if a display arrives with shipping damage before our Toronto show?', a: 'Check all cartons right on arrival. Notify Apex within 3 days of delivery if anything sustained courier damage, and a reship can be arranged under the Returns, Reprints and Reships policy.' }
  ]
};

export const PROOF_POINTS = [
  'Free digital artwork proof before anything prints',
  'Ships across the US and Canada; canopy pricing is available in USD or CAD',
  'Transit damage reported within 3 days is reshipped under the returns policy'
];

export const proofPointsFor = (categorySlug) => (
  categorySlug === 'banners'
    ? [
        'Free digital artwork proof before anything prints',
        'Ships across the US and Canada to a business, venue or hotel address',
        'Transit damage reported within 3 days is reshipped under the returns policy'
      ]
    : PROOF_POINTS
);
