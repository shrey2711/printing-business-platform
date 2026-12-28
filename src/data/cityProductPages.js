// Transactional product + city landing pages.
//
// A second, deliberately different layer from the generic city pages at
// /trade-show-canopies/{city} and friends. Those are local landing pages: what
// exhibiting in that city is like, which venue, what to plan for. These are
// buying pages: one product group, real configurable products, live pricing and
// a route straight into checkout.
//
// The split has to be visible in the copy, not just the URL. Two pages aimed at
// the same phrase with interchangeable text are a doorway pair, and Google
// keeps one. So every `local` section below is written for that city AND that
// product — what the venue does to a canopy is not what it does to a table
// cover — and none of it is templated across cities.
//
// Never write "located in", "based in", or "our {city} warehouse/office/team".
// Apex has no premises in either city and test-location-quality.mjs fails the
// build on any phrasing that implies otherwise.

import { CATEGORY_PAGES } from './categoryPages.js';
import { isGonePath } from './goneLocations.js';

export const CITY_PRODUCT_PAGES = [
  // ---------------------------------------------------------------- CANOPIES
  {
    slug: 'custom-canopy-tents-los-angeles',
    citySlug: 'los-angeles',
    group: 'canopies',
    products: ['canopy-tent-10x10', 'canopy-tent-10x15', 'canopy-tent-10x20'],
    h1: 'Custom Canopy Tents in Los Angeles',
    title: 'Custom Canopy Tents in Los Angeles',
    description:
      "Print a 10x10, 10x15 or 10x20 canopy tent for Los Angeles events — up to three branded walls, instant online pricing and a free artwork proof before it prints.",
    primary: 'custom canopy tents Los Angeles',
    secondary: [
      'custom canopy tent Los Angeles', 'printed canopy tent Los Angeles',
      'custom printed canopy Los Angeles', 'canopy printing Los Angeles',
      'branded canopy tent Los Angeles', 'custom pop up tent Los Angeles',
      'trade show canopy tent Los Angeles'
    ],
    productIntro:
      "A printed canopy is the only display that creates a booth where there is no hall. It carries its own roof, its own walls and its own branding, so a bare pitch on tarmac becomes a stand with shade, a back wall to photograph against and somewhere for staff to work. That is why it appears at brand activations, sponsor villages, product sampling and consumer festivals as often as at trade shows — anywhere the venue gives you a marked square of ground and nothing else. Between the Los Angeles Convention Center downtown and the Anaheim Convention Center down the freeway, most of the Southern California event calendar has an outdoor component that needs exactly this.",
    intro:
      'Southern California runs outdoor events all year, which is why a canopy does more work in Los Angeles than it does almost anywhere else. Sponsor villages in the lots around the Los Angeles Convention Center, activations along the coast, street festivals and farmers markets all put your brand outdoors for a full day of sun. Configure a 10x10, 10x15 or 10x20 below, choose how many walls to print, and see the price as you build it.',
    local: [
      {
        h2: 'Sun is the design problem in Los Angeles, not rain',
        p: 'Most canopy guidance is written for wet climates. In LA the enemy is UV: a full day of direct sun on a saturated colour, repeated across a season of weekend events, is what fades a cheap canopy into a pastel version of your brand. These are dye sublimated, so the ink is bonded into the polyester rather than sitting on top of it, which is what lets a canopy survive a Southern California event calendar instead of one summer.'
      },
      {
        h2: 'Weight every leg, every time',
        p: 'Almost every LA venue that matters is hardstanding — convention centre lots, parking structures, closed streets, beachfront promenades. You cannot stake into any of them, and an unweighted canopy is the single most common failure at an outdoor event here. Order weights with the tent rather than hoping the venue lends you some, because most do not, and an afternoon onshore breeze is enough to move a 10x10 that is only held down by its own frame.'
      },
      {
        h2: 'What to print if you are exhibiting outside a hall',
        p: 'Canopies in a sponsor village are read from further away than a booth inside. Put the brand on the valance where it sits at eye level from the aisle, and keep the back wall for the thing you want photographed. If the same tent travels to consumer events as well as trade shows, print the back wall and leave the sides plain so the space works as either a closed booth or an open shade structure.'
      },
      {
        h2: "Shipping a canopy to a Los Angeles pitch",
        p: "A canopy travels as one wheeled case with the frame folded inside, which makes it the rare display you can have delivered to a hotel or a business address and drive in yourself. That matters in Los Angeles, where the pitch is often a marked square of tarmac at a festival or a sponsor village with no receiving facility of any kind. Production time is listed on the product page above; transit is added on top and priced when you check out."
      }
    ],
    faqs: [
      { q: 'Which canopy size fits a Los Angeles sponsor village pitch?', a: 'Most outdoor pitches sell as a 10x10, which is why it is the default. A 10x15 buys shade for a queue or a longer demo table, and a 10x20 covers a double pitch or lets you run product at one end and seating at the other. All three use the same frame and top, so the choice is footprint rather than quality.' },
      { q: 'Can I use a printed canopy at both indoor and outdoor LA events?', a: 'Yes. The frame is free standing and needs no rigging, so it works inside a hall as a branded island and outside as shade. Indoors you will usually drop the walls; outdoors you will usually want at least the back wall printed.' },
      { q: 'How far ahead should I order for an event in Los Angeles?', a: 'Order once your artwork is settled rather than once the event is close. Production runs to the schedule on the product page and transit is added on top by destination, so the honest planning figure is weeks rather than days, especially if you need a proof cycle.' },
      { q: "Is a pop up tent the same thing as a canopy tent?", a: "Yes. Custom pop up tent, printed canopy and branded canopy tent all describe the same product: a folding aluminium frame with a printed top and optional printed walls. Canopy printing here is full dye sublimation rather than a screen or vinyl applique, which is why the colour runs edge to edge and does not sit on the surface as a separate layer." },
      { q: "Can you ship a printed canopy to Los Angeles?", a: "Yes. Every canopy is printed to order and shipped to the address you give us - a business address, a hotel or a venue receiving dock in Los Angeles. Apex prints and ships rather than holding stock in the city, so the date to plan around is the production time on the product page with transit added to it." },
      { q: "Can I upload my own artwork for the canopy?", a: "Yes, at the point of ordering. Send a PDF or JPEG built to the size you configured, in CMYK at 150dpi, with fonts converted to outlines and no bleed or crop marks. A free proof comes back for your approval before anything is printed." }
    ]
  },
  {
    slug: 'custom-canopy-tents-chicago',
    citySlug: 'chicago',
    group: 'canopies',
    products: ['canopy-tent-10x10', 'canopy-tent-10x15', 'canopy-tent-10x20'],
    h1: 'Custom Canopy Tents in Chicago',
    title: 'Custom Canopy Tents in Chicago',
    description:
      "Branded canopy tents for Chicago's short outdoor season. Dye-sublimated tops and walls in 10x10, 10x15 and 10x20, priced online, free proof, shipped to Chicago.",
    primary: 'custom canopy tents Chicago',
    secondary: [
      'custom canopy tent Chicago', 'printed canopy tent Chicago',
      'custom printed canopy Chicago', 'canopy printing Chicago',
      'branded canopy tent Chicago', 'custom pop up tent Chicago',
      'trade show canopy tent Chicago'
    ],
    productIntro:
      "A canopy is a booth you bring with you. Where an exhibition hall supplies walls, lighting and a carpeted floor, an outdoor pitch supplies a rectangle of ground, and the canopy has to be all three. Printed on the top, the valance and up to three walls, it gives an outdoor stand the same branded presence an inline booth has indoors — which is why it turns up at festivals, sponsor activations and expo overflow space as much as at trade shows proper. In a market whose venues run from McCormick Place on the lakefront to the Donald E. Stephens Convention Center out at Rosemont, one canopy covers a lot of different events.",
    intro:
      'Chicago packs its outdoor calendar into a short, intense season. Between the summer street festivals, the lakefront events and the activations that spill outside McCormick Place, a branded canopy has a few months to earn its keep and then goes back in the case. Configure a 10x10, 10x15 or 10x20 below, pick your printed walls, and price it as you build.',
    local: [
      {
        h2: 'Wind off the lake is the constraint',
        p: 'Chicago earns its reputation on the lakefront and in the open ground east of McCormick Place, where there is nothing to break the wind coming off Lake Michigan. That changes how you rig rather than what you buy: weight every leg without exception, drop the walls when a gust front comes through, and treat a three walled canopy as a sail rather than a shelter. A canopy that fails here almost always fails because it was under-weighted, not because the frame was wrong.'
      },
      {
        h2: 'A short season means the print has to survive storage',
        p: 'A Chicago canopy typically works June to September and then sits in a case for eight months. Dye sublimation matters for that reason as much as for UV: the ink is bonded into the fibre, so a top that is packed damp and folded along the same creases every year does not crack or flake where a surface print would. Pack it dry, and it comes out of storage looking like it did in September.'
      },
      {
        h2: 'Outdoor space around the halls',
        p: 'McCormick Place is the largest convention centre in North America, and the outdoor activations attached to its bigger shows happen on hardstanding where staking is not an option. Order weights with the canopy. If the same tent is going to a summer street festival afterwards, print the back wall and one side rather than all three, so it still works as an open shade structure when you are not running a closed booth.'
      },
      {
        h2: "Shipping into a Chicago summer",
        p: "Chicago compresses its outdoor events into a few months, so a canopy ordered for a July date is shipping into the weeks when carriers and venues are both busiest. Leave room for that rather than for the production schedule alone. If the tent is going to a show at McCormick Place instead of a street festival, read the exhibitor kit first: large halls route freight through an advance warehouse or a marshalling yard, and a canopy case counts as freight."
      },
      {
        h2: 'Navy Pier weekends and the hall apron',
        p: 'Navy Pier and the lots along McCormick Place are two different receiving problems. A weekend festival on the pier wants the case at a business or hotel address you can drive in from, because there is no Apex counter in the city and no will-call window. A show attached to the hall often wants freight in the advance warehouse named in the exhibitor kit, which is the venue’s process, not a special dock arrangement of ours. Either way the clock is the one on the shipping page: production of 6–8 business days starts when the proof is approved in writing, rush production is 2–3 business days and adds 50 percent without shortening the courier, and transit plus the shipping charge depend on the destination, the size and the weight. Report transit damage within three days if the case arrives crushed.'
      }
    ],
    faqs: [
      { q: 'What size canopy works for a Chicago street festival pitch?', a: 'Festival pitches are usually sold as a 10x10, and that is the size most organisers plan their layouts around. Take a 10x15 or 10x20 only when you have confirmed the pitch is wider, because an oversized canopy that will not fit the marked footprint is worse than a smaller one that does.' },
      { q: 'Will a printed canopy hold up to Chicago wind?', a: 'The frame is a heavy duty aluminium hex and the top is 600D polyester, but no canopy holds itself down. Every leg needs a weight, on every setup. In sustained wind, drop the walls first: the walls are what turn the frame into a sail.' },
      { q: 'Can I print a different design for a later Chicago event?', a: 'Yes. The printed top and walls are separate from the frame, so a new campaign is a reprint rather than a new canopy. The frame, legs and bag carry across years.' },
      { q: "What is the difference between a pop up tent and a canopy tent?", a: "There is none worth acting on — custom pop up tent, printed canopy tent and branded canopy all name the same folding frame with a printed top. What does differ is how it is printed. Canopy printing at this quality means dye sublimation, where the ink becomes part of the polyester, rather than a surface print that cracks along the fold lines after a season in a case." },
      { q: "Do you deliver canopy tents to Chicago venues?", a: "Yes, anywhere in Chicago and the surrounding suburbs. For a street festival or a parking-lot activation the tent can go to your own address. For a show inside McCormick Place, read the exhibitor kit first: a canopy case counts as freight, and large halls route freight through their own advance warehouse or marshalling process." },
      { q: "What artwork do you need for a printed canopy?", a: "A PDF or JPEG built to the configured size, CMYK at 150dpi, fonts outlined and no crop marks. Upload it when you order. We send a free proof before print, which is the point to check that the logo on the valance is still readable once it is scaled." },
      { q: 'Where should a Chicago canopy be delivered if there is no dock?', a: 'To the business, hotel or venue address you enter at checkout. Apex is online-only and has no storefront or will-call pickup in Chicago. Production is 6–8 business days after written proof approval (2–3 on rush, which does not speed the courier), and the shipping charge depends on destination, size and weight. For a McCormick Place show, follow the exhibitor kit’s freight instructions before you choose that address.' }
    ]
  },

  // ----------------------------------------------------------- BANNER STANDS
  {
    slug: 'retractable-banner-stands-los-angeles',
    citySlug: 'los-angeles',
    group: 'banner-stands',
    products: ['standard-retractable-banner', 'deluxe-retractable-banner', 'x-stand-banner'],
    h1: "Banner Stands for Los Angeles Expos, Showrooms and Pop-Ups",
    title: "Banner Stands Los Angeles | Retractable & X-Stand Signs",
    description:
      "Retractable, deluxe, X-stand and tabletop banner stands shipped to Los Angeles for expos, auditions, showrooms and pop-ups. Free artwork proof on every order.",
    primary: "retractable banner stands los angeles",
    secondary: [
      "retractable banner stands los angeles", "banner stands los angeles", "roll up banner stands los angeles"
    ],
    productIntro:
      "Apex Trade Show ships printed banner stands to Los Angeles businesses, studios, hotels and venues. Every order includes a free artwork proof, and printing begins after you approve it in writing.",
    intro:
      "Los Angeles events are spread across a wide area, and many teams carry their own signage from one appointment to the next by car. A morning casting call in Burbank, an afternoon showroom visit in the Fashion District and an evening launch in Santa Monica leave little time for complicated setup. Banner stands suit that rhythm: one person can carry several, and each one stands on its own without a wall or hanging point.",
    local: [
      {
        h2: "Where Banner Stands Work in Los Angeles",
        p: "Los Angeles Convention Center At the Los Angeles Convention Center in South Park, banner stands often supplement a larger booth. Place them at the front corners of an inline space to mark its boundaries, or beside a demonstration area to explain a single product. Check the exhibitor manual for height limits and for rules about placing anything in the aisle. Anaheim Convention Center and Orange County Events Many Southern California exhibitors also attend shows in Anaheim, Long Beach and Pasadena. If the same stands travel to several venues, keep the main graphic evergreen and use a second stand for show-specific promotions. Numbering the carry bags helps a team track which stand belongs to which campaign. Studios, Showrooms and Pop-Up Spaces Casting offices, production spaces, wholesale showrooms and temporary retail pop-ups rarely have permanent signage. A banner stand can direct visitors to check-in, display a menu or price list, or brand a background for photos. In narrow storefronts, measure the floor area first so the base does not block the doorway."
      },
      {
        h2: "Choosing Between Retractable, Deluxe, X-Stand and Tabletop",
        p: "For a closer comparison, read X-Stand vs Retractable Banner, Standard vs Deluxe Retractable Banner and What Size Retractable Banner. Standard Retractable Banner: an all-purpose floor stand with a graphic that retracts into the base. A good default for booths, lobbies and registration. Deluxe Retractable Banner: heavier aluminum hardware, chrome-style end caps and an adjustable support pole. The graphic is replaceable, and the stand packs into a padded bag. X-Stand Banner: a lightweight collapsible X-shaped frame with the banner attached at the corners. It folds flat and suits situations where you need several signs at once. Table Top Banner Stand: a compact retractable banner for counters, registration desks and tabletop exhibits."
      },
      {
        h2: "Designing for Bright Rooms and Outdoor Walkways",
        p: "Southern California venues often have strong daylight, and some events extend onto patios or sidewalks. Use high-contrast colors and large type so the message reads from a distance. Put the headline in the upper portion of the stand, because tables and people can hide the lower part. If you include a QR code, test it from a printed proof or a phone screen at the size it will appear. Banner stands are mainly intended for indoor use or sheltered areas. If you plan to use one outdoors, keep it out of direct wind, never leave it unattended, and bring it inside when the event ends. Store stands out of a hot parked car when possible, since prolonged heat is hard on printed materials."
      },
      {
        h2: "Caring for Stands Between Events",
        p: "Retract the graphic slowly and guide it straight back into the base so it does not roll unevenly. Wipe off dust before packing, and keep the carry bag with the stand. If you use the same stands for a series of Southern California events, inspect the pole and base before each one."
      },
      {
        h2: "Production Timing for Los Angeles Banner Stands",
        p: "Standard retractable, deluxe retractable and X-stand banners list 6–8 business days of production, or 2–3 days with rush. The table top banner stand page lists \"Ships in 2–4 business days.\" Production for printed stands starts after written approval of your free artwork proof. Courier transit to California is added after production, and rush does not shorten transit. Apex is online-only and has no storefront in Los Angeles. We ship to the address entered at checkout. If you are ordering several different stands for one event, plan around the item with the longest production time. See Shipping & Delivery Times to request an estimate for a specific address."
      }
    ],
    faqs: [
      { q: "How many banner stands do I need for a 10×10 booth in Los Angeles?", a: "Two stands, one at each front corner, are a common arrangement. A single stand behind or beside a table can be enough for a smaller space. Follow the show's rules on booth boundaries." },
      { q: "Can I change the graphic on a deluxe retractable banner later?", a: "Yes. The deluxe retractable banner has a replaceable printed graphic, so you can update the message while keeping the hardware." },
      { q: "Which stand is easiest to carry to several LA appointments in one day?", a: "An X-stand folds flat and is lightweight, while a retractable stand keeps the graphic inside its base. Choose based on how often you will set up and pack down, and how much space you have in the vehicle." },
      { q: "Is a tabletop banner stand enough for a trade show table?", a: "It works well for a tabletop exhibit or a registration desk where floor space is limited. For visibility across a large hall, pair it with a full-height stand." },
      { q: "Can I order banner stands for an event in Anaheim or Long Beach?", a: "Yes. We ship throughout Southern California and the rest of the United States to businesses, hotels and venues." }
    ]
  },
  {
    slug: 'retractable-banner-stands-chicago',
    citySlug: 'chicago',
    group: 'banner-stands',
    products: ['standard-retractable-banner', 'deluxe-retractable-banner', 'x-stand-banner'],
    h1: 'Retractable Banner Stands in Chicago',
    title: 'Retractable Banner Stands in Chicago',
    description:
      "Roll-up banner stands for Chicago shows at McCormick Place and beyond. Three stand grades, custom-printed graphics, live online pricing and a free proof.",
    primary: 'retractable banner stands Chicago',
    secondary: [
      'roll up banner Chicago', 'roll up banner stands Chicago',
      'retractable banners Chicago', 'pull up banner Chicago',
      'custom retractable banner Chicago', 'retractable banner printing Chicago',
      'roll up banner printing Chicago'
    ],
    productIntro:
      "A retractable banner stand does the job of a small exhibit without any of the logistics. The printed graphic rolls into a weighted base, stands up in under a minute with no tools, and packs back into a shoulder case at the end of the day. For exhibitions and corporate events that means a display you carry in yourself rather than consign to freight — the difference between setting up when you arrive and waiting on a delivery window. It works as aisle presence in a McCormick Place hall, a speaker backdrop at a conference, or a wayfinding marker at a reception near the Donald E. Stephens Convention Center, which is why most teams own several and retire only the graphic.",
    intro:
      'At a McCormick Place show, anything that arrives on a pallet gets handled by the venue and billed accordingly. A retractable banner stand avoids that entirely: it travels as a case you carry in yourself, sets up in under a minute, and packs down at the end of the show without a crew. Configure and price yours below.',
    local: [
      {
        h2: 'The display that skips the loading dock',
        p: 'Drayage — the charge for moving your freight from the dock to your booth and back — is a real line item at large Chicago shows, and it is priced by weight and handling rather than by how useful the item is. A retractable stand in a shoulder case is hand-carriable, which means it usually bypasses that process altogether. For a small booth, two roll-ups you carry in can cost less to get onto the floor than one crated display.'
      },
      {
        h2: 'Sized for a big hall',
        p: 'McCormick Place halls are long, and sightlines are correspondingly long. A 33 inch stand works beside a table in a 10x10; at the end of a wide aisle a 47 inch reads considerably better. If the booth is deep, put the wider stand at the aisle line and the narrower one back by the meeting area rather than buying two of the same.'
      },
      {
        h2: 'Winter is hard on graphics in transit',
        p: 'A banner that travels through a Chicago January goes from freezing outside to a heated hall in minutes, and condensation forms on a cold graphic every time. Let a stand acclimatise in its case for an hour before you pull it up, and never roll a damp graphic away at the end of a show — that is what leaves marks along the wind line.'
      },
      {
        h2: "Getting banner stands to a Chicago show",
        p: "Parcel, not freight, means a stand can be sent to your hotel or your own address and never touch the dock. At a large Chicago show that is the point: the marshalling process is built around pallets, and putting a single carry case through it costs more in time than the stand does. Check the production schedule on the product page and add transit on top when you are working backwards from your install date."
      }
    ],
    faqs: [
      { q: 'Can I hand-carry a retractable banner into McCormick Place?', a: 'A retractable stand packs into a shoulder case that one person carries, which is the usual reason exhibitors choose it over a crated display. Confirm the current hand-carry rules with the show organiser, since they are set per event rather than by us.' },
      { q: 'Which stand suits a 10x10 booth at a Chicago show?', a: 'One standard 33 inch retractable beside the table is the common setup, and it leaves the aisle clear. Add a second at the opposite corner rather than moving up a size if you want presence from both directions.' },
      { q: 'How quickly can a roll-up be set up on site?', a: 'Under a minute, with no tools. Stand the base, pull the graphic up to the top of the pole, and drop the support leg into the back of the base.' },
      { q: "Does retractable banner printing include the stand and the bag?", a: "Yes — roll up banner printing covers the graphic, the base it winds into, the pole and the shoulder bag it travels in. The material is a blockout film so the mechanism does not show through the print. Retractable banners are designed around the graphic being replaced later, which is why a second campaign costs a reprint and not a new stand." },
      { q: "Do you ship retractable banner stands to Chicago?", a: "Yes, to any Chicago address. Because a stand ships as a parcel it can go to your hotel and be carried in, which keeps it out of the freight process at the larger halls entirely. Plan for the production time on the product page plus transit." },
      { q: "Can I upload artwork myself, or do you design it?", a: "You upload your own. A PDF or JPEG at the ordered size, CMYK, 150dpi, fonts outlined and no crop marks. Apex prints what you supply and sends a free proof first - there is no design service inside the order flow, so the file you send is the file that prints." }
    ]
  },

  // ------------------------------------------------------------ TABLE COVERS
  {
    slug: 'custom-table-covers-los-angeles',
    citySlug: 'los-angeles',
    group: 'table-covers',
    products: ['pleated-table-covers', 'stretch-table-covers'],
    h1: 'Custom Table Covers in Los Angeles',
    title: 'Custom Table Covers in Los Angeles',
    description:
      "Dye-sublimated table covers and throws for Los Angeles trade shows — pleated or fitted stretch, 4 to 8 ft, printed in your brand. Instant pricing, free proof.",
    primary: 'custom table covers Los Angeles',
    secondary: [
      'trade show table covers Los Angeles', 'custom table cover printing Los Angeles',
      'printed table covers Los Angeles', 'branded table covers Los Angeles',
      'trade show tablecloth Los Angeles', 'custom table throws Los Angeles'
    ],
    productIntro:
      "A printed table cover is the highest-value square footage in any booth, because the table is already there. Venues rent you a bare trestle; the cover turns that into the front of your stand, at eye level for anyone walking the aisle, for a fraction of what any other branded surface costs. It also solves a problem nobody plans for: everything you brought has to live somewhere, and a closed-back cover turns the space under the table into storage the aisle cannot see. For trade shows, conferences, sampling tables and registration desks, it is the cheapest thing that makes a stand look finished.",
    intro:
      'Almost every booth has a table, and almost every venue rents you a bare one. A printed cover is the cheapest way to turn that rented table into brand space, and it packs flatter than anything else in the booth. Choose a draped pleated throw or a fitted stretch cover below and price it as you configure.',
    local: [
      {
        h2: 'Measure the rented table, not the booth',
        p: 'The Los Angeles Convention Center and the venues around it rent tables by length — 6 ft and 8 ft rectangular are the standard. Order the cover to the table, not to your booth width, and confirm what the show is actually supplying before you print. A fitted stretch cover cut for the wrong length will not go on at all, where a pleated throw is more forgiving of a few inches either way.'
      },
      {
        h2: 'Why closed back matters at a busy show',
        p: 'Both styles are closed on all four sides. That is not a cosmetic detail: it is where the cases, the boxes of literature and the bag someone left behind actually go. At a busy LA show your under-table space is storage by the second hour, and an open-backed cover puts all of it in the aisle\'s eyeline.'
      },
      {
        h2: 'One cover, a full season of events',
        p: 'Dye sublimation bonds the ink into the polyester rather than laying it on top, so a cover can be washed between shows without the colour cracking or lifting. For a team running the LA circuit — a convention downtown, a partner event on the Westside, a consumer show in Anaheim — that is what turns a table cover from a per-show expense into a season-long purchase.'
      },
      {
        h2: "Shipping to Los Angeles",
        p: "A table cover is the lightest thing in a booth: printed fabric, no frame, no case. It ships as a parcel to a Los Angeles office, hotel or venue receiving address, and it is light enough that delivery rarely changes the shape of the order. Everything is printed to order, so the production time on the product page above is the figure to plan around, with transit added to it."
      }
    ],
    faqs: [
      { q: 'Pleated or stretch for a Los Angeles trade show booth?', a: 'A pleated throw drapes with rounded corners and reads as classic and formal; a fitted stretch cover pulls tight for a sharper, more modern face. Both are closed back and full colour. Pleated comes in 4, 6 and 8 ft, stretch in 6 and 8 ft.' },
      { q: 'Will the cover fit the table the venue supplies?', a: 'It will if you order to the table length the show is providing. Ask the organiser or exhibitor services what size table is in your package before you print, because a 6 ft cover on an 8 ft table is not recoverable on site.' },
      { q: 'Can a printed table cover be washed?', a: 'Yes. The polyester is dye sublimated and machine washable, which is what lets one cover work across a run of events rather than a single show.' },
      { q: "Is a trade show tablecloth the same as a table throw?", a: "In practice yes: trade show tablecloth, table throw and table cover all describe the printed fabric that goes over a rented trestle. Custom table cover printing is dye sublimation on polyester, so the design is in the fibre rather than on it — that is what allows it to be washed between events without the colour lifting." },
      { q: "How long does it take to get a printed table cover to Los Angeles?", a: "It is printed to order and then shipped as a parcel, so the total is the production schedule on the product page plus transit, priced when you check out. The honest planning advice is to order once the artwork is settled rather than once the show is close, because the proof cycle sits inside that window." },
      { q: "Can I upload my own artwork for a table cover?", a: "Yes, at the point of ordering. Send a PDF or JPEG built to the ordered size in CMYK at 150dpi with fonts outlined. A free proof is sent before the fabric is printed." }
    ]
  },

  // ---------------------------------------------------------- STEP AND REPEAT
  {
    slug: 'step-and-repeat-backdrop-los-angeles',
    citySlug: 'los-angeles',
    group: 'step-and-repeat',
    products: ['step-and-repeat-backdrop'],
    h1: 'Step & Repeat Backdrops in Los Angeles',
    title: 'Step & Repeat Backdrops in Los Angeles',
    description:
      "Custom step and repeat backdrops for Los Angeles premieres, press walls and activations. Your repeating logo on an adjustable frame, priced online, free proof.",
    primary: 'step and repeat backdrop Los Angeles',
    secondary: [
      'step and repeat banner Los Angeles', 'step and repeat printing Los Angeles',
      'custom step and repeat Los Angeles', 'step and repeat backdrop printing Los Angeles',
      'logo backdrop Los Angeles', 'event backdrop Los Angeles'
    ],
    productIntro:
      "A step and repeat backdrop exists to survive a photograph. The logo tiles across the surface so that however the shot is framed or cropped — a full-length portrait, a tight headshot, a group of five — at least one complete mark is in the picture. That is the whole job, and it is why the format belongs at press events, premieres, award nights, product launches and influencer activations rather than in a booth. A single large logo is out of frame the moment someone stands in front of it; a repeating grid is the only layout that cannot be cropped out.",
    intro:
      'Los Angeles runs more photographed events than anywhere else in the country, and the step and repeat is the reason a brand survives the photograph. Premieres, press junkets, launches and influencer activations all end with a wall of tiled logos and someone standing in front of it. Configure your size and kit below and see the price as you build it.',
    local: [
      {
        h2: 'Design it for a cropped photograph',
        p: 'The logo grid is the entire design, and the thing that breaks it is scale. Too large and a tight portrait crop contains one and a half logos; too small and the brand is unreadable in anything but a full-width shot. Stagger the rows so a person standing centre never blocks a whole column, and keep the pattern away from the extreme edges where the frame wraps and the photograph gets cropped anyway.'
      },
      {
        h2: 'Leave room for the photographers',
        p: 'The most common LA mistake is a wall that no one can shoot properly. A 10 ft backdrop needs roughly 8 to 10 ft of clear floor in front of it for a photographer to step back far enough to frame a person against it. Check the ceiling too: at about 8 ft tall these clear most venues but not every low-ceilinged hotel suite or restaurant back room.'
      },
      {
        h2: 'One frame, many campaigns',
        p: 'The frame is adjustable and the printed graphic is separate, so a production company or agency running several events a year buys the hardware once and reprints per campaign. That is usually the deciding factor in LA, where the same team may need a different sponsor set every few weeks.'
      },
      {
        h2: "Shipping a backdrop to a Los Angeles venue",
        p: "Frame and printed graphic travel together in one carry case, so a step and repeat can be delivered to a production office or a hotel rather than a loading dock. That suits how they are used here — premieres, press calls and brand activations at venues that are not exhibition halls and have no freight process to book. Production time is shown on the product page above and transit is added on top."
      }
    ],
    faqs: [
      { q: 'What size step and repeat do I need for a Los Angeles press event?', a: 'The standard media wall is 8 ft x 8 ft or 10 ft x 8 ft, up to 120 inches by 96 inches. A 10 ft wall gives room for two or three people in frame; an 8 ft is for single portraits and tighter spaces.' },
      { q: 'How much space do I need in front of the backdrop?', a: 'Allow 8 to 10 ft of clear floor in front of a 10 ft wall. Photographers need to step back to frame a full-length shot, and a wall crammed against a walkway cannot be shot properly however good the print is.' },
      { q: 'Can I reprint the graphic for a different sponsor set?', a: 'Yes. The graphic is replaceable and the frame is reusable, so each new campaign is a reprint rather than a new backdrop.' },
      { q: "Is a step and repeat banner the same as a step and repeat backdrop?", a: "The words are used interchangeably. A step and repeat banner is the printed fabric itself; the backdrop is that fabric on its frame. Step and repeat printing is done on a matte fabric rather than vinyl specifically because the wall exists to be photographed, and a glossy surface throws flash straight back into the lens." },
      { q: "Can you deliver a step and repeat to a Los Angeles venue?", a: "Yes. The frame and the printed graphic ship together in one case, to a production office, a hotel or a venue address in Los Angeles. Production time is on the product page, with transit added on top." },
      { q: "Do I supply the repeating logo layout, or do you build it?", a: "You supply it. Send the finished repeating layout as a PDF or JPEG at the ordered size, CMYK at 150dpi with fonts outlined. What you approve on the free proof is what prints, so the spacing you send is the spacing you get." }
    ]
  },
  {
    slug: 'step-and-repeat-backdrop-chicago',
    citySlug: 'chicago',
    group: 'step-and-repeat',
    products: ['step-and-repeat-backdrop'],
    h1: "Step and Repeat Backdrops for Chicago Galas, Press and Events",
    title: "Step and Repeat Backdrops Chicago | Custom Photo Walls",
    description:
      "Custom step and repeat backdrops shipped to Chicago for galas, award nights, press events and conferences. Plan logo layouts and get a free artwork proof.",
    primary: "step and repeat backdrop chicago",
    secondary: [
      "step and repeat backdrop chicago", "media wall chicago", "custom event backdrop chicago", "step and repeat chicago"
    ],
    productIntro:
      "Apex Trade Show ships custom step and repeat backdrops to Chicago businesses, hotels and event venues. You receive a free artwork proof, and printing starts after your written approval.",
    intro:
      "Chicago's event calendar is full of evenings where photographs are part of the program: charity galas in museum halls, award dinners along Michigan Avenue, corporate receptions in the West Loop, and press days at McCormick Place. A step and repeat backdrop puts the host and sponsor logos into those photographs. Getting it right depends less on the size of the wall than on how the logos are arranged and where the camera will stand.",
    local: [
      {
        h2: "Planning Photo Walls for Chicago Venues",
        p: "McCormick Place At McCormick Place, step and repeat walls are used for press conferences, exhibitor photo areas and evening receptions attached to large conventions. Convention halls are bright and busy, so position the wall away from main aisles if you want a controlled background. Leave enough space in front of it for the photographer to step back and capture groups. Navy Pier Navy Pier's ballrooms and event spaces host fundraisers, corporate parties and celebrations on the lakefront. Some rooms have windows or distinctive architecture that organizers want to keep visible. A freestanding backdrop lets you create a branded photo area without covering the room itself. Confirm load-in times and elevator access with the venue coordinator. Hotel Ballrooms and River North Event Spaces Downtown hotels and River North venues hold many smaller receptions and product launches. In these rooms, ceiling height, chandeliers and decorative columns can limit where a backdrop fits. Measure the intended spot, including the width available for the frame's feet, before ordering."
      },
      {
        h2: "Designing a Repeating Logo Pattern",
        p: "Start with vector logo files from every sponsor, and ask for versions that work on your chosen background color. A dark background with light logos is common for evening events because it reduces glare and separates people from the backdrop. If some logos only come in dark colors, place them on a consistent light panel or request alternate files. Arrange logos in a staggered pattern so that a photo cropped to one person still shows several marks. Avoid making logos so large that only one or two appear behind a speaker, or so small that they become unreadable. Our guide How to Design a Step and Repeat Backdrop walks through layout in more detail."
      },
      {
        h2: "Lighting and Setup on the Night",
        p: "Set the backdrop up before guests arrive and take a few test photos with the same lighting the photographer will use. Move the wall slightly forward from the room's wall if the frame needs space behind it, and keep cables from lights or cameras taped down. In winter, give the team time to bring cases in from the cold and unpack them indoors. If the same organization holds several events a year, consider a backdrop with the host's branding only, and add event-specific sponsor signage nearby. Alternatively, order a new graphic for each major event while keeping the frame."
      },
      {
        h2: "Chicago Backdrop Products",
        p: "Step and Repeat Backdrop: a large-format fabric backdrop on an adjustable frame. The graphic is replaceable, and the frame packs down for transport. Straight Tension Fabric Display: an alternative when you want a single large image rather than a repeating pattern. 9oz Wrinkle-Free Fabric Banner: a hanging fabric option where the venue allows banners on walls. Custom Table Runner and Stretch Table Covers: for the check-in or silent auction table beside the photo area. Compare options in Step and Repeat vs Tension Fabric Backdrop and Trade Show Backdrop Size Guide, or browse Backdrops."
      },
      {
        h2: "Ordering a Step and Repeat for a Chicago Event",
        p: "The step and repeat backdrop lists 6–8 business days of production, or 2–3 days with rush. Production begins once you approve the free artwork proof in writing. Collecting sponsor logos often takes longer than expected, so set an internal deadline for receiving files well before the event. Courier transit to Illinois is separate, and rush production does not shorten it. Apex is online-only and ships to the address entered at checkout. For galas, sending the backdrop to your office first lets you check it and do a test setup. See Shipping & Delivery Times for a delivery estimate."
      }
    ],
    faqs: [
      { q: "What size step and repeat do I need for a Chicago gala?", a: "Choose based on how many people will pose at once and the space available in the room. A wider backdrop suits group photos, while a narrower one can work for individual portraits. Check the available sizes on the product page." },
      { q: "Can I include several sponsor logos on one backdrop?", a: "Yes. Send the logo files for each sponsor and indicate any priority order. We will show the arrangement on your proof before printing." },
      { q: "Can the graphic be replaced for next year's event?", a: "Yes. The step and repeat backdrop has a replaceable graphic, so you can keep the frame and update the print." },
      { q: "Should I ship the backdrop to the venue or to my office?", a: "Shipping to your office gives you time to inspect it and practice setup. If you ship to a hotel or venue, confirm in advance that it accepts deliveries for your event." },
      { q: "What is the difference between a step and repeat and a tension fabric display?", a: "A step and repeat usually carries a repeating pattern of logos for photography. A tension fabric display more often shows a single design, such as a large image or a booth message." }
    ]
  },
  {
    slug: 'tension-fabric-display-los-angeles',
    citySlug: 'los-angeles',
    group: 'tension-fabric',
    products: ['straight-tension-fabric-display'],
    h1: 'Tension Fabric Displays in Los Angeles',
    title: 'Tension Fabric Displays in Los Angeles',
    description:
      "Seamless tension fabric back walls for Los Angeles booths — one printed graphic over an aluminum frame, tool-free setup. Priced online with a free proof.",
    primary: 'tension fabric display Los Angeles',
    secondary: [
      'fabric trade show backdrop Los Angeles', 'trade show booth backdrop Los Angeles',
      'custom trade show backdrop Los Angeles', 'seamless fabric display Los Angeles',
      'backdrop printing Los Angeles', 'exhibition backdrop Los Angeles'
    ],
    productIntro:
      "A tension fabric display is a booth back wall as one uninterrupted image. The printed fabric zips over an aluminium tube frame and pulls taut from both sides, which removes the two things that make a display look temporary: the seam down the middle and the hardware around the edge. For exhibitions and trade shows that matters because the back wall is the only surface a visitor sees from down the aisle, before they can read anything else. It is also the cheapest way to change what a booth says — the graphic unzips and a new one goes on the same frame.",
    intro:
      'Where a step and repeat tiles a logo for photographs, a tension fabric display is one seamless image across the back of your booth. The graphic zips over an aluminium tube frame like a pillowcase, which is what removes the seams and the hardware from the sightline. Configure yours below and price it as you build.',
    local: [
      {
        h2: 'One image, no seams, no visible hardware',
        p: 'A pillowcase graphic pulls tight over the frame from both sides, so there is no join down the middle and no visible frame at the edges. Against the printed-panel backdrops still common on LA show floors, that reads as a considerably more finished booth for the same footprint — which is the whole reason to specify fabric over a hard panel.'
      },
      {
        h2: 'It flies as luggage',
        p: 'The frame is aluminium tube and the graphic is fabric, so the entire back wall packs into a case a person checks on a flight. For teams travelling into Los Angeles for a single show, that is the difference between checked baggage and a freight booking with a delivery window.'
      },
      {
        h2: 'Washable, which matters over a season',
        p: 'The graphic comes off the frame and can be washed, so a wall that has been packed, unpacked and handled across a run of West Coast shows does not carry the marks of it. Reprint when the message changes rather than when the fabric gets tired.'
      },
      {
        h2: "Shipping a booth wall to Los Angeles",
        p: "Frame and graphic ship together in a single carry bag, and the whole wall is light enough that getting it to Los Angeles is rarely the expensive part of the order. It can go to a business address and travel to the venue in a car rather than being committed to show freight weeks ahead. Printed to order: use the production time on the product page above as your planning figure and add transit to it."
      }
    ],
    faqs: [
      { q: 'What sizes does the tension fabric display come in?', a: 'Straight walls run 8, 10 and 20 ft wide at roughly 8 ft tall, which maps onto the standard 10x10 and 10x20 booth footprints used at Los Angeles shows.' },
      { q: 'Tension fabric or step and repeat for my booth?', a: 'Choose tension fabric when the wall is the back of your booth and you want one seamless image. Choose step and repeat when the wall exists to be photographed, because the tiled logo is what survives a cropped shot.' },
      { q: 'Can I print both sides?', a: 'Double sided is available and is worth specifying when the back of the wall faces another aisle rather than a solid divider — otherwise you are printing a face nobody sees.' },
      { q: "Is this what people mean by a custom trade show backdrop?", a: "Usually, yes. A custom trade show backdrop is most often a tension fabric wall like this one — a single printed graphic over a tube frame — rather than a rigid panel system. Backdrop printing on fabric is dye sublimated, which is why the image has no seam and the wall packs into a case instead of travelling as freight." },
      { q: "Can you ship a tension fabric display to Los Angeles?", a: "Yes. Frame and fabric travel together in a single carry bag to any Los Angeles address. Production runs to the schedule on the product page and transit is added on top of it." },
      { q: "Can I upload artwork for both sides?", a: "Yes, when you order the double-sided graphic - one file per face. A free proof is sent before print." }
    ]
  },
  {
    slug: 'tension-fabric-display-chicago',
    citySlug: 'chicago',
    group: 'tension-fabric',
    products: ['straight-tension-fabric-display'],
    h1: 'Tension Fabric Displays in Chicago',
    title: 'Tension Fabric Displays in Chicago',
    description:
      "Straight tension fabric displays for Chicago trade shows: an edge-to-edge printed booth wall, 8 to 20 ft, packing into a carry bag. Live pricing, free proof.",
    primary: 'tension fabric display Chicago',
    secondary: [
      'fabric trade show backdrop Chicago', 'trade show booth backdrop Chicago',
      'custom trade show backdrop Chicago', 'seamless fabric display Chicago',
      'backdrop printing Chicago', 'exhibition backdrop Chicago'
    ],
    productIntro:
      "A tension fabric display gives a booth a full-width branded wall that weighs almost nothing. An aluminium tube frame pushes together without tools and a printed fabric skin zips over it, stretched tight so there is no seam and no visible frame — the difference between a stand that reads as built and one that reads as assembled. For exhibitions, conferences and corporate showcases it is the practical choice as much as the aesthetic one: it is the only full-size back wall a two-person team can carry in, put up and take down inside a session break.",
    intro:
      'A tension fabric display is a single seamless graphic stretched over an aluminium frame — the back wall of a booth without the seams, panels or visible hardware. For a McCormick Place stand it has a second argument in its favour: it weighs almost nothing and packs into a case.',
    local: [
      {
        h2: 'Weight is money on a Chicago show floor',
        p: 'Drayage at the large Chicago shows is charged by weight and handling. A tension fabric wall is aluminium tube and fabric, so a full 10 ft booth back wall packs into a case rather than onto a pallet. Against a hard panel system covering the same span, the difference shows up directly on the freight and handling invoice, every show, in both directions.'
      },
      {
        h2: 'Sized to the standard booth footprints',
        p: 'Straight walls come 8, 10 and 20 ft wide at roughly 8 ft tall, which maps cleanly onto the 10x10 and 10x20 inline booths that most McCormick Place shows sell. Order to the booth you have bought rather than the space you hope to have, since an oversized wall cannot be trimmed on site.'
      },
      {
        h2: 'Set up without a crew or a call',
        p: 'The frame pushes together without tools and the graphic zips over it, so two people put up a 10 ft wall in minutes. At a venue where installation labour is a scheduled, billable service, a display your own team can legitimately stand up is worth more than the print quality difference alone.'
      },
      {
        h2: "Shipping to Chicago and building it on site",
        p: "What arrives in Chicago is a bag one person can carry, and the frame goes together without tools, so nothing about the install needs a crew or a lift. That is the difference between this and a hard panel backwall at a large Chicago show, where installation labour is normally ordered through the official show contractor."
      }
    ],
    faqs: [
      { q: 'Which width fits a 10x10 booth at a Chicago show?', a: 'The 10 ft straight wall is cut for a standard 10x10 inline booth. The 8 ft leaves space at the sides if you want the wall to read as an element rather than fill the frontage; the 20 ft is for a double booth.' },
      { q: 'How does it compare to a hard panel backdrop for freight?', a: 'A fabric wall on a tube frame packs into a case, where a hard panel system of the same span travels as freight. On a floor where handling is billed by weight, that is a recurring cost difference rather than a one-off.' },
      { q: 'Can the graphic be replaced without new hardware?', a: 'Yes. The fabric graphic unzips from the frame, so a rebrand or a new campaign is a reprint into hardware you already own.' },
      { q: "What is the difference between this and a custom trade show backdrop?", a: "Nothing, in most cases: a custom trade show backdrop today usually means a fabric wall on a tube frame. Backdrop printing on this material is dye sublimation, so the colour is in the fibre and the graphic can be washed, folded and reused rather than replaced each time the booth goes out." },
      { q: "How does a tension fabric display get to a Chicago show?", a: "It is shipped as a single bag, by parcel, to whatever address in Chicago you give us. Nothing about it needs a freight booking, and because the frame goes together without tools nothing about the install needs ordered labour either." },
      { q: "What do you need from me to print it?", a: "One PDF or JPEG per printed face, built to the ordered size, CMYK at 150dpi with fonts outlined and no bleed. Upload at the order step and approve the free proof before it goes to print." }
    ]
  },

  // ----------------------------------------------------------------- BANNERS
  {
    slug: 'custom-banners-los-angeles',
    citySlug: 'los-angeles',
    group: 'banners',
    products: ['13oz-vinyl-banner', '18oz-blockout-banner', 'mesh-banner', 'fabric-banner-9oz-wrinkle-free'],
    h1: 'Custom Banners in Los Angeles',
    title: 'Custom Banners in Los Angeles',
    description:
      "Custom banners printed to any size for Los Angeles trade shows and storefronts. 13oz vinyl, 18oz blockout, mesh or fabric, priced per square foot, free proof.",
    primary: 'custom banners Los Angeles',
    secondary: [
      'banner printing Los Angeles', 'custom banner printing Los Angeles',
      'trade show banners Los Angeles', 'printed banners Los Angeles',
      'vinyl banners Los Angeles', 'event banners Los Angeles'
    ],
    productIntro:
      "A banner is the most flexible signage there is, because nothing about it is fixed — you choose the material, the size to the inch and how it hangs. That makes it the answer to problems other displays cannot solve: a 20-foot span above a booth, a fence line at an outdoor activation, a queue marker at a sampling event, a storefront promotion for a local business. Priced by the square foot rather than by format, it is usually the cheapest way to put a brand across a large surface, whether that is inside a convention hall or on a barrier outside it.",
    intro:
      'Banners are priced by the square foot and made to the inch, so the size is yours to choose rather than a stock format to work around. Enter your width and height on any of the four materials below and the price updates as you type. Which material you want depends almost entirely on where it is going to hang.',
    local: [
      {
        h2: 'Outdoors in Los Angeles, sun beats rain',
        p: 'A banner on a Southern California storefront or fence spends its life in direct UV rather than getting soaked. That pushes the decision toward the UV-stable inks used across all four materials, and toward 13oz scrim as the sensible default: indoor and outdoor rated, welded hem and grommets included, and priced to be replaced when the message changes rather than nursed for years.'
      },
      {
        h2: 'On a fence or a construction line, use mesh',
        p: 'Los Angeles has a lot of long fence lines — construction hoardings, event perimeters, lot boundaries. A solid banner on an exposed fence acts as a sail, and the failure is the fixing tearing out rather than the print wearing out. Mesh is perforated so roughly 30 percent of the surface is open, letting air through instead of loading the fixings. Tie off every grommet, not just the corners.'
      },
      {
        h2: 'Indoors and on camera, use fabric',
        p: 'Under the lighting rigs at an LA event or on a set, vinyl throws glare straight back into the lens. The 9oz polyester is dye sublimated for a matte finish that photographs cleanly, which is why it is worth the difference for anything that will appear in content rather than just be walked past.'
      },
      {
        h2: "Shipping banners to Los Angeles",
        p: "A banner folds, so even a large one arrives as a box rather than as freight. For Los Angeles storefronts and outdoor events that usually means sending it straight to the address that is going to hang it, with nobody needing to be at a dock. Banners are made to order at the size you enter above, so the production time on the product page is what to plan around, with transit on top."
      },
      {
        h2: 'A hall span and a storefront on one ticket',
        p: 'The Los Angeles Convention Center and a neighborhood storefront rarely want the same material. A span inside the hall is often 13oz scrim or, under spotlights, the 9oz fabric that is dye-sublimated so it does not glare. A fence or hoarding outside wants mesh, because a solid sheet acts as a sail. Vinyl and mesh share a production window: artwork approved before 12pm PST starts the same business day, approval before 4pm PST starts the next business day, and more than 100 pieces adds two business days. The 9oz fabric banner’s own line says it ships in 3–5 business days. None of those clocks include courier transit. The charge depends on destination, size and weight, the address can be a business, a venue or a hotel, and there is no will-call counter. Tell us within three days if the box arrives damaged.'
      }
    ],
    faqs: [
      { q: 'What size banner can I order?', a: 'Any size to the inch, up to 10 ft by 145 ft on vinyl — 9.5 ft wide if you add a pole pocket. Pricing is by the square foot, so you are not limited to stock formats.' },
      { q: 'Which banner material is right for an outdoor Los Angeles site?', a: '13oz scrim vinyl for most storefront and event use. Mesh where it is going on a fence or anywhere exposed to sustained wind. 18oz blockout when you need a true double-sided print with no show-through.' },
      { q: 'Are hems and grommets included?', a: 'Standard hems, white double stitched thread and No. 2 Stimpson brass grommets are included at no charge on vinyl and mesh, so the banner arrives ready to tie off.' },
      { q: "What does custom banner printing include?", a: "Full colour printing across the whole sheet, cut to the exact size you enter, with standard hems and brass grommets on vinyl and mesh. Banner printing here is priced by the square foot rather than by format, so an unusual size costs what its area costs rather than being rounded up to the next stock sheet." },
      { q: "Can you ship banners to Los Angeles?", a: "Yes. A banner folds into a box and ships as a parcel, so it can go straight to the Los Angeles storefront, site or venue that is hanging it. Production time is on the product page, with transit added on top." },
      { q: "Can I upload my own banner artwork?", a: "Yes. A free proof is sent for approval before it prints." },
      { q: 'How do I time a banner for a date at the Los Angeles Convention Center?', a: 'Approve the proof in writing, then add courier transit to the production window on the material you picked. Vinyl and mesh start the same business day if approval is before 12pm PST, or the next business day before 4pm PST; over 100 pieces adds two business days. The 9oz fabric banner ships in 3–5 business days. Shipping cost depends on destination, size and weight, and the box goes to a business, venue or hotel. There is no storefront pickup.' }
    ]
  }
  // Chicago's banners and table covers pages, and every Las Vegas, Orlando,
  // Dallas and Atlanta page, were removed on 2026-10-28 and answer 410 Gone
  // (src/data/goneLocations.js). Their slots stay reserved in productPageFor.
];

// Category × city pages that a product × city page replaced (they 301 to it;
// see removedLocations.js). Lives here, beside the pages it checks, so the
// city product page can test it without pulling in removedLocations.
const PRODUCT_PAGE_FOR = {
  'trade-show-canopies': 'custom-canopy-tents',
  'banner-stands': 'retractable-banner-stands',
  'trade-show-backdrops': 'step-and-repeat-backdrop',
  'table-covers': 'custom-table-covers'
};
// '/{product}-{city}' when that page exists, or existed and is now gone (410),
// else null. Callers use it to SUPPRESS the category x city page that the
// product page replaced (and to keep that page's 301 destination unchanged), so
// a gone product page must still occupy its slot: otherwise /banner-stands/dallas
// would come back as a live page. Never link to the result without checking
// isGonePath.
export const productPageFor = (catSlug, citySlug) => {
  const base = PRODUCT_PAGE_FOR[catSlug];
  const slug = base && `${base}-${citySlug}`;
  if (!slug) return null;
  return CITY_PRODUCT_PAGES.some((p) => p.slug === slug) || isGonePath(`/${slug}`) ? `/${slug}` : null;
};

export const getCityProductPage = (slug) => CITY_PRODUCT_PAGES.find((p) => p.slug === slug) || null;

// The national category page behind each product group.
//
// One link per page, no more. A city page sells one product group into one
// city; the category page is where someone compares every model we print. That
// is a genuinely different job, so the link earns its place — but it is the
// only national link added, because a page carrying a link to every category is
// a page passing meaningful authority to none of them.
//
// Both step-and-repeat and tension fabric resolve to /backdrops on purpose:
// that one category page covers both, and inventing a second destination to
// make the mapping look tidier would link somewhere that does not exist.
const GROUP_CATEGORY = {
  canopies: 'custom-canopies',
  'banner-stands': 'banner-stands',
  'table-covers': 'table-covers',
  'step-and-repeat': 'backdrops',
  'tension-fabric': 'backdrops',
  banners: 'banners'
};

// Label comes from the category page itself rather than being repeated here, so
// renaming a category cannot leave twelve pages pointing at it by its old name.
export const nationalCategoryFor = (group) => {
  const slug = GROUP_CATEGORY[group];
  const cp = slug ? CATEGORY_PAGES.find((c) => c.slug === slug) : null;
  return cp ? { to: `/${cp.slug}`, label: cp.nav } : null;
};
