// Batch 3 Location × Product pages (2026-12-27). Shared by CityCategoryPage,
// CityProductPage and scripts/prerender.mjs so the interactive modules and the
// crawlable HTML stay in step. Copy is the approved draft text. Production
// figures match /shipping and the live product pages. No prices, transit
// guarantees, venue fees or testimonials. Keyword frontmatter is not rendered.
import { SEO_CITIES } from './citySeo.js';
import { BANNER_CITIES } from './batch2LocationPages.js';

export const BATCH3_PAGES = {
  "/trade-show-displays/dallas": {
    path: "/trade-show-displays/dallas",
    citySlug: "dallas",
    catSlug: "trade-show-displays",
    kind: "displays",
    title: "Trade Show Displays in Dallas | Custom Printed Booths",
    description: "Custom trade show displays shipped to Dallas and Fort Worth for KBHCC, Dallas Market Center and Irving expos. Compare booth kits and get a free artwork proof.",
    h1: "Trade Show Displays for Dallas and the North Texas Metroplex",
    intro: [
      "Dallas exhibitors often work two very different kinds of floor in the same season. A wholesale market at Dallas Market Center is a series of buyer appointments where product samples do most of the talking. A convention downtown is an open hall where strangers decide in a few steps whether to stop. Add corporate meetings in Irving, Plano and Fort Worth, and a North Texas sales team needs a booth that can change shape without being rebuilt each time.",
      "Apex Trade Show ships custom-printed displays to Dallas businesses, hotels and the receiving addresses listed by show organizers. You review a free artwork proof first, and printing begins after your written approval."
    ],
    sections: [
      {
        h2: "Planning a Booth for Dallas Venues",
        blocks: [
          {
            h3: "Kay Bailey Hutchison Convention Center",
            paras: [
              "The Kay Bailey Hutchison Convention Center sits on the southern edge of downtown Dallas, near the Convention Center DART station. Its large halls host association conventions, consumer expos and industry shows. For an inline booth here, put the company name and a single benefit line high on the backwall, above the heads of people standing at the front of the space. Keep detailed specifications on a side stand or a tablet so the main wall stays readable from the aisle."
            ]
          },
          {
            h3: "Dallas Market Center",
            paras: [
              "Dallas Market Center, north of downtown, includes the World Trade Center, Trade Mart and Market Hall. Buyers visiting during market weeks move between showrooms and temporary exhibits, often with a schedule of short meetings. A display for this setting should frame the merchandise rather than compete with it. Use a quieter background graphic, leave room for samples on the table, and place the logo where it appears behind your staff during a seated meeting."
            ]
          },
          {
            h3: "Irving Convention Center at Las Colinas",
            paras: [
              "In Irving, the Las Colinas convention center and the surrounding hotels serve conferences for companies across the metroplex. Teams driving in from Dallas, Arlington or Fort Worth frequently load their own vehicles. Before choosing hardware, measure the cargo area of the vehicle that will carry it and decide whether one person needs to unload everything alone."
            ]
          }
        ]
      },
      {
        h2: "Splitting One Display Between Dallas and Fort Worth Events",
        paras: [
          "If your team also exhibits in Fort Worth, at the Fort Worth Convention Center or around the Stockyards, plan the booth as a set of parts. A main backwall can carry evergreen branding, while smaller stands carry the message for a particular show. That way a change of campaign only requires new graphics for the smaller pieces. Label each case with its contents and the event it belongs to, especially when two teams share equipment.",
          "Ask the organizer of each show for its exhibitor manual. It sets the rules for booth height, hanging signs, electrical service and documentation for fabrics and decorations, and those rules can differ between a downtown convention and a market showroom."
        ]
      },
      {
        h2: "Dallas Display Combinations",
        bullets: [
          "**Main backwall for a 10×10:** The [Straight Tension Fabric Display](/products/straight-tension-fabric-display) uses an aluminum tube frame and a fabric graphic, and it assembles without tools.",
          "**Modular walls:** Compare [SEG Modular Trade Show Kit A](/products/seg-modular-trade-show-kit-a), [Kit B](/products/seg-modular-trade-show-kit-b) and [Kit C](/products/seg-modular-trade-show-kit-c) for silicone-edge fabric graphics. The [SEG kit comparison guide](/blog/seg-modular-kit-a-vs-b-vs-c) explains the differences.",
          "**Product sampling table:** Use a [Custom Table Runner](/products/custom-table-runner) when you want part of the table surface visible, or a [Pleated Table Cover](/products/pleated-table-covers) to conceal storage underneath.",
          "**Showroom entrance marker:** A [Deluxe Retractable Banner](/products/deluxe-retractable-banner) can mark the entrance to a market showroom or meeting room.",
          "**Browse by type:** [Trade Show Displays](/trade-show-displays), [Pop-Up Displays](/pop-up-displays) and [Trade Show Booth Packages](/trade-show-booth-packages)."
        ]
      },
      {
        h2: "Scheduling a Dallas Order",
        paras: [
          "The Straight Tension Fabric Display lists 6–8 business days of standard production and 2–3 days with rush. SEG modular kits are quoted individually, so their production and delivery timing are confirmed with your custom quote. For printed items, production starts after written approval of the [free artwork proof](/free-artwork-proof). Rush shortens production only; courier transit to Texas is added separately.",
          "Apex is an online-only business with no storefront. Enter the exact address where the shipment should arrive, and if the show uses an advance warehouse, copy the labeling instructions from the exhibitor manual. For an estimate to a specific Dallas address, send us that address and your in-hands date. See [Shipping & Delivery Times](/shipping). If a carton arrives damaged, report it within 3 days under [Returns, Reprints & Reships](/returns)."
        ]
      }
    ],
    faqs: [
      {
        q: "What display suits a temporary exhibit at Dallas Market Center?",
        a: "A fabric backwall with understated branding keeps attention on samples. Add a table runner or cover and a small sign for pricing or product names, and check the market's rules for temporary exhibit spaces."
      },
      {
        q: "Can I order an SEG booth for a fixed Dallas convention date?",
        a: "Yes, but request the quote early. SEG kit timing is confirmed with the custom quote, so give us the convention date and any advance-warehouse deadline when you ask."
      },
      {
        q: "How do I get a display to a Fort Worth event and a Dallas show in the same month?",
        a: "Ship the order to your business address first, unpack and check it, then carry it between events yourself. This also gives you time to practice assembly before the first show."
      },
      {
        q: "Which Dallas address should I use for delivery?",
        a: "Use your business, your hotel, or the receiving address named in the show's exhibitor manual. If you choose a hotel, ask beforehand whether it accepts parcels for guests and how it labels them."
      },
      {
        q: "What should go on the backwall of a booth at the Kay Bailey Hutchison Convention Center?",
        a: "Limit the backwall to your logo, one benefit statement and a short web address or QR code. Move product details to a separate banner stand or handout so visitors can read the main message from farther away."
      }
    ],
    related: [
      {
        to: "/locations/texas",
        label: "Texas Locations"
      },
      {
        to: "/trade-show-canopies/houston",
        label: "Houston Trade Show Canopies"
      },
      {
        to: "/blog/trade-show-booth-checklist",
        label: "Trade Show Booth Checklist"
      },
      {
        to: "/locations",
        label: "All Locations"
      }
    ],
    calculator: {
      inputs: [
        "event or in-hands date",
        "product",
        "Standard vs Rush production",
        "optional advance-warehouse or receiving cutoff"
      ],
      products: [
        {
          slug: "straight-tension-fabric-display",
          name: "Straight Tension Fabric Display",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "seg-modular-trade-show-kit-a",
          name: "SEG Modular Trade Show Kit A",
          standard: null,
          rush: null,
          note: "Production and delivery timing are confirmed with your custom quote. Do not calculate a date."
        },
        {
          slug: "seg-modular-trade-show-kit-b",
          name: "SEG Modular Trade Show Kit B",
          standard: null,
          rush: null,
          note: "Production and delivery timing are confirmed with your custom quote. Do not calculate a date."
        },
        {
          slug: "seg-modular-trade-show-kit-c",
          name: "SEG Modular Trade Show Kit C",
          standard: null,
          rush: null,
          note: "Production and delivery timing are confirmed with your custom quote. Do not calculate a date."
        }
      ],
      productionStarts: "written approval of free artwork proof",
      disclaimer: "Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to Dallas."
    },
    kit: {
      selectorLabel: "Footprint",
      options: [["10x10", "10×10 Inline"], ["10x20", "10×20 Inline"], ["20x20", "20×20 Island"], ["tabletop", "Tabletop / Market Showroom"]],
      priorityLabel: "Priority",
      priorities: [["portable", "Portable"], ["impact", "Max Visibility"], ["camera", "Photo Wall"]],
      default: "10x10|portable",
      resolution: "Use exact '<option>|<priority>' key; if priority is camera use 'any|camera'; if option is tabletop use 'tabletop|any'.",
      kits: {
        "10x10|portable": [
          {
            slug: "straight-tension-fabric-display",
            url: "/products/straight-tension-fabric-display",
            name: "Straight Tension Fabric Display",
            why: "Tube frame and fabric graphic for a drive-in or fly-in booth."
          },
          {
            slug: "standard-retractable-banner",
            url: "/products/standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "Adds a second message beside the backwall."
          },
          {
            slug: "custom-table-runner",
            url: "/products/custom-table-runner",
            name: "Custom Table Runner",
            why: "Brands the front of a sample table."
          }
        ],
        "10x10|impact": [
          {
            slug: "seg-modular-trade-show-kit-a",
            url: "/products/seg-modular-trade-show-kit-a",
            name: "SEG Modular Trade Show Kit A",
            why: "Silicone-edge fabric wall for an inline booth; timing confirmed with quote."
          },
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Marks the entrance to the booth."
          },
          {
            slug: "pleated-table-covers",
            url: "/products/pleated-table-covers",
            name: "Pleated Table Covers",
            why: "Conceals storage under the booth table."
          }
        ],
        "10x20|portable": [
          {
            slug: "straight-tension-fabric-display",
            url: "/products/straight-tension-fabric-display",
            name: "Straight Tension Fabric Display",
            why: "Main branded wall that can be reused across shows."
          },
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Show-specific message on a separate stand."
          },
          {
            slug: "stretch-table-covers",
            url: "/products/stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Fitted cover for a meeting or demo table."
          }
        ],
        "10x20|impact": [
          {
            slug: "seg-modular-trade-show-kit-b",
            url: "/products/seg-modular-trade-show-kit-b",
            name: "SEG Modular Trade Show Kit B",
            why: "Wider modular wall for a 10×20 space; timing confirmed with quote."
          },
          {
            slug: "standard-retractable-banner",
            url: "/products/standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "Highlights one product or offer."
          },
          {
            slug: "pleated-table-covers",
            url: "/products/pleated-table-covers",
            name: "Pleated Table Covers",
            why: "Finishes the literature table."
          }
        ],
        "20x20|portable": [
          {
            slug: "straight-tension-fabric-display",
            url: "/products/straight-tension-fabric-display",
            name: "Straight Tension Fabric Display",
            why: "Central wall for a meeting area."
          },
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Place at open corners to mark the island."
          },
          {
            slug: "custom-table-runner",
            url: "/products/custom-table-runner",
            name: "Custom Table Runner",
            why: "Brands demo tables."
          }
        ],
        "20x20|impact": [
          {
            slug: "seg-modular-trade-show-kit-c",
            url: "/products/seg-modular-trade-show-kit-c",
            name: "SEG Modular Trade Show Kit C",
            why: "Larger modular configuration for an island; timing confirmed with quote."
          },
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Photo area for visitors and press."
          },
          {
            slug: "stretch-table-covers",
            url: "/products/stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Covers for demo counters."
          }
        ],
        "tabletop|any": [
          {
            slug: "table-top-banner-stand",
            url: "/products/table-top-banner-stand",
            name: "Table Top Banner Stand",
            why: "Compact graphic on a market or meeting table."
          },
          {
            slug: "custom-table-runner",
            url: "/products/custom-table-runner",
            name: "Custom Table Runner",
            why: "Leaves part of the table free for samples."
          }
        ],
        "any|camera": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Repeating logos for event photography."
          },
          {
            slug: "fabric-banner-9oz-wrinkle-free",
            url: "/products/fabric-banner-9oz-wrinkle-free",
            name: "9oz Wrinkle-Free Fabric Banner",
            why: "Fabric sign for an indoor photo or registration area."
          }
        ]
      }
    },
    venues: {
      fireCode: "Check exhibitor manual",
      fireNote: "Ask the show organizer which decoration and flame-documentation rules apply to your space. Apex does not claim a specific fire rating for these products.",
      venues: [
        {
          id: "kbh",
          name: "Kay Bailey Hutchison Convention Center",
          profile: "Southern edge of downtown Dallas, near the Convention Center DART station; hosts association conventions, consumer expos and industry shows.",
          checklist: [
            "Put the logo and main benefit high on the backwall",
            "Move detailed specs to a side stand",
            "Check the exhibitor manual for height and electrical rules",
            "Copy advance-warehouse labeling instructions"
          ]
        },
        {
          id: "dmc",
          name: "Dallas Market Center",
          profile: "Includes the World Trade Center, Trade Mart and Market Hall; buyers visit showrooms and temporary exhibits during market weeks.",
          checklist: [
            "Use understated branding behind merchandise",
            "Leave table space for samples",
            "Check temporary exhibit rules",
            "Plan graphics that appear behind seated staff"
          ]
        },
        {
          id: "irving",
          name: "Irving Convention Center at Las Colinas",
          profile: "Irving convention center surrounded by hotels, serving conferences across the metroplex.",
          checklist: [
            "Measure vehicle cargo space before choosing hardware",
            "Label each case with contents and event",
            "Confirm hotel parcel acceptance",
            "Check setup time with the organizer"
          ]
        }
      ]
    },
    proof: {
      citySlug: "dallas",
      categorySlug: "trade-show-displays",
      categoryLabel: "Trade Show Displays",
      proofLink: "/free-artwork-proof?city=dallas&category=trade-show-displays",
      quoteLink: "/quote?city=dallas&category=trade-show-displays",
      points: [
        "Free digital artwork proof before anything prints",
        "Ships across the US and Canada to a business, venue or hotel address",
        "Transit damage reported within 3 days is reshipped under the returns policy"
      ]
    }
  },
  "/trade-show-canopies/houston": {
    path: "/trade-show-canopies/houston",
    citySlug: "houston",
    catSlug: "trade-show-canopies",
    kind: "canopies",
    title: "Custom Canopy Tents Houston | Printed Tents for Texas Events",
    description: "Printed 10x10, 10x15 and 10x20 canopy tents shipped to Houston for outdoor expos, rodeos, festivals and community events. Free artwork proof before printing.",
    h1: "Custom Canopy Tents for Houston's Outdoor Expos and Festivals",
    intro: [
      "Houston's outdoor events run through a long stretch of heat and humidity, and the calendar includes everything from the Houston Livestock Show and Rodeo to energy-industry gatherings, neighborhood festivals and youth sports tournaments. A canopy here has to give people a break from the sun while still letting air move through the booth. That balance should guide the size, the wall choices and the layout before you think about artwork.",
      "Apex Trade Show ships printed canopy tents to Houston, The Woodlands, Sugar Land, Katy and other Texas addresses. Every order receives a free artwork proof, and nothing is printed until you approve it in writing."
    ],
    sections: [
      {
        h2: "Where Houston Teams Use Canopies",
        blocks: [
          {
            h3: "NRG Park",
            paras: [
              "NRG Park brings together NRG Stadium, NRG Arena and NRG Center. During large events such as the rodeo, activity spreads across indoor halls and outdoor grounds. If your space is outdoors, ask the organizer which anchoring method is permitted on that surface, because grass, gravel and paved lots call for different setups. Put your name on all four valances if visitors can approach from several directions."
            ]
          },
          {
            h3: "George R. Brown Convention Center",
            paras: [
              "Downtown, the George R. Brown Convention Center hosts energy, medical and engineering conventions. Some of these shows include outdoor equipment demonstrations or sponsor areas. A canopy can give an outdoor demonstration its own identity, and a matching table cover connects it visually to an indoor booth."
            ]
          },
          {
            h3: "Discovery Green, Hermann Park and Community Festivals",
            paras: [
              "Parks and neighborhood festivals around Houston host food vendors, nonprofits and community groups. These spaces are often shared with food trucks and performance areas, so check where your tent sits relative to queues and walkways. Leave the front of the canopy open and keep storage at the back corners."
            ]
          }
        ]
      },
      {
        h2: "Setting Up for Houston Heat, Humidity and Storms",
        paras: [
          "Airflow matters in humid weather. An open front and open sides let breezes pass through; if you need privacy or branding at the back, use a single back wall rather than closing every side. Read [Custom Canopy Tent Wall Options Explained](/blog/custom-canopy-tent-wall-options-explained) to compare configurations.",
          "Gulf Coast weather can also bring heavy rain and thunderstorms. Assign one person to watch the forecast during the event, know where staff will go if the organizer suspends the event, and follow the organizer's instructions for lowering or removing tents. Never treat a pop-up canopy as shelter during severe weather. After the event, let the canopy top dry fully before storing it for a long period, which helps prevent mildew."
        ]
      },
      {
        h2: "Houston Canopy Choices",
        bullets: [
          "**One vendor space:** The [10' × 10' Custom Canopy Tent](/products/canopy-tent-10x10) fits a typical festival booth or sponsor space.",
          "**Room for a demonstration:** The [10' × 15' Custom Canopy Tent](/products/canopy-tent-10x15) adds length for equipment or a second table.",
          "**Team or hospitality area:** The [10' × 20' Custom Canopy Tent](/products/canopy-tent-10x20) covers a larger area for seating, registration or several staff members.",
          "**Size help:** [10x10 vs 10x15 vs 10x20 Custom Canopy Tents](/blog/10x10-vs-10x15-vs-10x20-custom-canopy-tents).",
          "**Artwork preparation:** [How to Prepare Artwork for a Custom Canopy Tent](/blog/how-to-prepare-artwork-for-a-custom-canopy-tent).",
          "**Extras:** [Stretch Table Covers](/products/stretch-table-covers), [Feather Angled Flags](/products/feather-angled-flag) and [Teardrop Flags](/products/teardrop-flag).",
          "**Browse:** [Custom Canopies](/custom-canopies) and [Vendor Market Tents](/solutions/vendor-market-tents)."
        ]
      },
      {
        h2: "Designing a Canopy That Reads in Bright Sunlight",
        paras: [
          "Houston's midday sun is harsh, and a busy pattern can become difficult to read from across a parking lot. Use a limited color palette, make the logo large on the valance, and reserve the back wall for a short message or a list of services. If your company attends both energy-sector events and community festivals, a design built around the company name will work at both without needing a second top."
        ]
      },
      {
        h2: "Ordering Ahead for Houston Events",
        paras: [
          "Canopy tents take 6–8 business days to produce on the standard schedule. The rush option reduces production to 2–3 business days. Both are counted from written approval of your [free artwork proof](/free-artwork-proof), and courier transit is additional. Rush does not change how long the courier takes.",
          "If your event falls during hurricane season, which officially runs from June through November, leave extra time between the expected arrival and the event so a weather disruption does not leave you without a tent. Apex is online-only, so every canopy is shipped to the address entered at checkout. Canopy pricing is available in USD or CAD. Request a delivery estimate for your Houston address through [Shipping & Delivery Times](/shipping), and inspect the shipment when it arrives; damage reported within 3 days is handled under [Returns, Reprints & Reships](/returns)."
        ]
      }
    ],
    faqs: [
      {
        q: "Should a Houston canopy have full walls or stay open?",
        a: "For hot, humid days, many vendors keep the sides open for airflow and add only a back wall for branding. Add more walls if the organizer requires them or if you need to block low afternoon sun."
      },
      {
        q: "Can I use a canopy at the Houston Livestock Show and Rodeo?",
        a: "That depends on the space you are assigned and the rules for that event. Check the exhibitor or vendor packet for permitted tent sizes, anchoring and setup times before ordering."
      },
      {
        q: "How early should I order a canopy for a spring festival in Houston?",
        a: "Count back from the event by the production time plus courier transit, then add a few days of margin. Approving your artwork proof as soon as you receive it keeps the schedule on track."
      },
      {
        q: "What should I do if the canopy is packed away wet?",
        a: "Unpack it as soon as you can and let the fabric dry completely before long-term storage. Check the frame for dirt or grass from the event site at the same time."
      },
      {
        q: "Do you ship canopy tents to The Woodlands or Sugar Land?",
        a: "Yes. We ship to businesses, hotels and venues across the Houston area and the rest of the United States. Use an address where someone can receive the package."
      }
    ],
    related: [
      {
        to: "/locations/texas",
        label: "Texas Locations"
      },
      {
        to: "/trade-show-displays/dallas",
        label: "Dallas Trade Show Displays"
      },
      {
        to: "/resources/tent-weight-rules",
        label: "Tent Weight Rules"
      },
      {
        to: "/locations",
        label: "All Locations"
      }
    ],
    calculator: {
      inputs: [
        "event or in-hands date",
        "product",
        "Standard vs Rush production",
        "optional advance-warehouse or receiving cutoff"
      ],
      products: [
        {
          slug: "canopy-tent-10x10",
          name: "10' × 10' Custom Canopy Tent",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "canopy-tent-10x15",
          name: "10' × 15' Custom Canopy Tent",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "canopy-tent-10x20",
          name: "10' × 20' Custom Canopy Tent",
          standard: "6–8 business days",
          rush: "2–3 business days"
        }
      ],
      productionStarts: "written approval of free artwork proof",
      disclaimer: "Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to Houston."
    },
    kit: {
      selectorLabel: "Canopy size",
      options: [["10x10", "10×10"], ["10x15", "10×15"], ["10x20", "10×20"]],
      priorityLabel: "Priority",
      priorities: [["portable", "Portability"], ["impact", "Max Visibility"]],
      default: "10x10",
      resolution: "Select kit by canopy size. Portability: show the canopy and table cover only. Max Visibility: show all items including the flag or banner.",
      kits: {
        "10x10": [
          {
            slug: "canopy-tent-10x10",
            url: "/products/canopy-tent-10x10",
            name: "10' × 10' Custom Canopy Tent",
            why: "Single vendor or sponsor space."
          },
          {
            slug: "stretch-table-covers",
            url: "/products/stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Fitted cover for the front table."
          },
          {
            slug: "teardrop-flag",
            url: "/products/teardrop-flag",
            name: "Teardrop Flag",
            why: "Marks the booth for visitors approaching from the side."
          }
        ],
        "10x15": [
          {
            slug: "canopy-tent-10x15",
            url: "/products/canopy-tent-10x15",
            name: "10' × 15' Custom Canopy Tent",
            why: "Extra length for a demonstration or second table."
          },
          {
            slug: "stretch-table-covers",
            url: "/products/stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Brands the demonstration table."
          },
          {
            slug: "feather-angled-flag",
            url: "/products/feather-angled-flag",
            name: "Feather Angled Flag",
            why: "Tall marker for open grounds."
          }
        ],
        "10x20": [
          {
            slug: "canopy-tent-10x20",
            url: "/products/canopy-tent-10x20",
            name: "10' × 20' Custom Canopy Tent",
            why: "Larger area for registration, seating or equipment."
          },
          {
            slug: "pleated-table-covers",
            url: "/products/pleated-table-covers",
            name: "Pleated Table Covers",
            why: "Conceals supplies beneath tables."
          },
          {
            slug: "mesh-banner",
            url: "/products/mesh-banner",
            name: "Mesh Banner",
            why: "Additional signage for a fence or perimeter."
          }
        ]
      },
      notes: {
        portable: "Fewer pieces to load and carry.",
        impact: "Add a flag or banner so visitors can find the tent across open grounds."
      }
    },
    venues: {
      fireCode: "Check exhibitor manual",
      fireNote: "Ask the show organizer which decoration and flame-documentation rules apply to your space. Apex does not claim a specific fire rating for these products.",
      venues: [
        {
          id: "nrg",
          name: "NRG Park",
          profile: "NRG Stadium, NRG Arena and NRG Center host large events such as the Houston Livestock Show and Rodeo, with activity indoors and outdoors.",
          checklist: [
            "Ask which anchoring method the surface allows",
            "Put branding on every valance visitors can approach",
            "Confirm permitted tent size",
            "Check outdoor setup times"
          ]
        },
        {
          id: "grb",
          name: "George R. Brown Convention Center",
          profile: "Downtown convention center for energy, medical and engineering conventions, some with outdoor demonstrations or sponsor areas.",
          checklist: [
            "Confirm whether the space is indoor or outdoor",
            "Match table cover to the indoor booth",
            "Check organizer rules for outdoor equipment areas",
            "Assign someone to watch the forecast"
          ]
        },
        {
          id: "parks",
          name: "Discovery Green, Hermann Park & community festivals",
          profile: "Parks and neighborhood festivals host food vendors, nonprofits and community groups.",
          checklist: [
            "Keep the front open and walkways clear",
            "Store supplies at back corners",
            "Plan for airflow in heat and humidity",
            "Dry the canopy fully before long-term storage"
          ]
        }
      ]
    },
    proof: {
      citySlug: "houston",
      categorySlug: "trade-show-canopies",
      categoryLabel: "Custom Canopies",
      proofLink: "/free-artwork-proof?city=houston&category=trade-show-canopies",
      quoteLink: "/quote?city=houston&category=trade-show-canopies",
      points: [
        "Free digital artwork proof before anything prints",
        "Ships across the US and Canada to a business, venue or hotel address",
        "Transit damage reported within 3 days is reshipped under the returns policy"
      ]
    }
  },
  "/banners/toronto": {
    path: "/banners/toronto",
    citySlug: "toronto",
    catSlug: "banners",
    kind: "banners",
    title: "Custom Banners Toronto | Printed Vinyl, Mesh & Fabric",
    description: "Custom printed banners shipped to Toronto for conferences, film and cultural festivals, storefronts and community events. Free artwork proof before printing.",
    h1: "Custom Banners for Toronto Conferences, Festivals and Storefronts",
    intro: [
      "Toronto audiences are multilingual, and many events here serve visitors from several communities at once. A banner for a neighbourhood street festival on Danforth or in Little Italy, a conference downtown, or a film screening during the autumn festival season may need to carry two languages or several sponsor names without becoming hard to read. Deciding what the banner must say, and from what distance, is the first step before choosing a material.",
      "Apex Trade Show ships custom banners to Toronto and the wider Greater Toronto Area. You receive a free artwork proof, and printing starts only after you approve it in writing."
    ],
    sections: [
      {
        h2: "Choosing a Banner by Where It Will Hang in Toronto",
        blocks: [
          {
            h3: "Metro Toronto Convention Centre",
            paras: [
              "The Metro Toronto Convention Centre has a North Building and a South Building on either side of Front Street West, connected to Union Station. Exhibitors use banners behind registration counters, along the back of booths and as directional signs between sessions. If the banner will hang in front of a window or between two rooms, consider a blockout material so light or print from behind does not show through. Confirm with the organizer whether you may attach anything to walls or ceilings."
            ]
          },
          {
            h3: "Exhibition Place and the CNE Grounds",
            paras: [
              "Exhibition Place, on the Lake Ontario waterfront, hosts the Canadian National Exhibition and other fairs. Outdoor fences and open grounds here are exposed to wind coming off the lake. Mesh banners allow some air to pass through, which makes them a practical choice for long fence runs. Ask the event organizer about permitted banner sizes and attachment methods."
            ]
          },
          {
            h3: "Toronto Storefronts, Schools and Community Centres",
            paras: [
              "Small businesses along Queen Street, Bloor Street and Yonge Street use banners for openings, seasonal promotions and renovations. Schools, libraries and community centres use them for fundraisers and cultural celebrations. For a storefront window, measure the glass area and decide whether the banner will be viewed from inside or outside. Check with your landlord or the city if you plan to place a banner over a public sidewalk."
            ]
          }
        ]
      },
      {
        h2: "Designing Banners with More Than One Language",
        paras: [
          "When a banner carries English plus French, Mandarin, Punjabi, Tamil or another language, give each language its own line rather than mixing them in one sentence. Keep the most important message, such as the event name or the offer, largest. If both languages must be equally prominent, use the same size and weight for each. Ask a fluent reader to check the proof, because small accent marks and characters can be hard to spot at a reduced preview size.",
          "For sponsor banners, group logos by tier and keep consistent spacing. A banner that lists every sponsor at the same size can become cluttered; a clear order helps readers and respects the sponsorship agreement."
        ]
      },
      {
        h2: "Toronto Banner Materials",
        bullets: [
          "[13oz Vinyl Banner](/products/13oz-vinyl-banner): a general option for indoor and outdoor promotions, finished with grommets for hanging.",
          "[18oz Blockout Banner](/products/18oz-blockout-banner): an opaque layer that reduces show-through, useful near windows or where people pass on both sides.",
          "[Mesh Banner](/products/mesh-banner): perforated material for fences and windy outdoor positions.",
          "[9oz Wrinkle-Free Fabric Banner](/products/fabric-banner-9oz-wrinkle-free): a fabric finish for indoor stages, conference rooms and photo areas.",
          "Compare them in [Banner Materials Explained](/blog/banner-materials-explained), or browse all [Banners](/banners).",
          "Need a freestanding sign instead? See [Banner Stands](/banner-stands)."
        ]
      },
      {
        h2: "Winter and Summer Considerations",
        paras: [
          "Toronto's seasons change how banners are installed. In winter, outdoor banners may be exposed to snow and freezing rain, so check ties and grommets during multi-day events. In summer, street festivals often close entire blocks, and banners on vendor stalls help visitors find a booth from the end of the street. Plan the mounting points before the day of the event and bring spare ties."
        ]
      },
      {
        h2: "Production and Delivery for Toronto Banner Orders",
        paras: [
          "The 13oz vinyl, 18oz blockout and mesh banners go into production the same business day when artwork is approved before 12pm PST, and the next business day when it is approved before 4pm PST. Note that these cutoffs are Pacific Time, three hours behind Toronto. Orders over 100 pieces add 2 business days. The 9oz fabric banner takes 6–8 business days standard or 2–3 days with rush.",
          "Courier transit to Ontario follows production and is calculated separately. Apex is online-only and ships to the address you enter at checkout; there is no Toronto storefront. If you need the banner by a certain date, send us the delivery address and that date for an estimate. Details are on [Shipping & Delivery Times](/shipping). Review the [free artwork proof](/free-artwork-proof) carefully, since the banner is printed from the approved file."
        ]
      }
    ],
    faqs: [
      {
        q: "What time is the banner approval cutoff in Toronto?",
        a: "The cutoffs are 12pm and 4pm Pacific Time, which correspond to 3pm and 7pm Eastern Time. Approving earlier in the day leaves room to fix any errors on the proof."
      },
      {
        q: "Which banner is best for a fence at an outdoor Toronto festival?",
        a: "Mesh is usually the better choice for fences because its perforations let wind through. Check the festival's rules for attaching banners to its fencing."
      },
      {
        q: "Can I print a bilingual banner for a Toronto event?",
        a: "Yes. Supply artwork in the languages you need, and we will print the approved proof. Review both language versions before approving."
      },
      {
        q: "Do banners come with hardware for hanging?",
        a: "Flat banners ship ready to hang by their grommets or pole pockets; poles and stands are not included unless you order them separately. Choose a banner stand if you need a freestanding display."
      },
      {
        q: "Can banners be delivered to a Mississauga or Scarborough address?",
        a: "Yes. We ship across the Greater Toronto Area and the rest of Canada to businesses, hotels and venues."
      }
    ],
    related: [
      {
        to: "/trade-show-displays/toronto",
        label: "Toronto Trade Show Displays"
      },
      {
        to: "/banners/vancouver",
        label: "Vancouver Custom Banners"
      },
      {
        to: "/blog/custom-banner-size-guide",
        label: "Custom Banner Size Guide"
      },
      {
        to: "/locations",
        label: "All Locations"
      }
    ],
    calculator: {
      inputs: [
        "event or in-hands date",
        "product",
        "Standard vs Rush production",
        "optional advance-warehouse or receiving cutoff"
      ],
      products: [
        {
          slug: "13oz-vinyl-banner",
          name: "13oz Vinyl Banner",
          standard: "Approved before 12pm PST: same business day; before 4pm PST: next business day",
          rush: null,
          note: "Over 100 pieces adds 2 business days."
        },
        {
          slug: "18oz-blockout-banner",
          name: "18oz Blockout Banner",
          standard: "Approved before 12pm PST: same business day; before 4pm PST: next business day",
          rush: null,
          note: "Over 100 pieces adds 2 business days."
        },
        {
          slug: "mesh-banner",
          name: "Mesh Banner",
          standard: "Approved before 12pm PST: same business day; before 4pm PST: next business day",
          rush: null,
          note: "Over 100 pieces adds 2 business days."
        },
        {
          slug: "fabric-banner-9oz-wrinkle-free",
          name: "9oz Wrinkle-Free Fabric Banner",
          standard: "6–8 business days",
          rush: "2–3 business days"
        }
      ],
      productionStarts: "written approval of free artwork proof",
      disclaimer: "Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to Toronto.",
      timeZoneNote: "Approval cutoffs are Pacific Time (3 hours behind Toronto).",
      bulkOption: "Over 100 pieces adds 2 business days for vinyl, blockout and mesh."
    },
    kit: {
      selectorLabel: "Use case",
      options: [["indoor-event", "Conference / indoor event"], ["outdoor-general", "Storefront / community event"], ["fence-wind", "Lakefront fence / windy site"], ["booth-backdrop", "Trade show booth backdrop"]],
      priorityLabel: "Priority",
      priorities: [["standard", "Standard"], ["wind", "Wind exposure"], ["two-sided", "Two-sided viewing"]],
      default: "indoor-event",
      resolution: "Reuse bannerKitFor(useCase, priority) from batch2LocationPages.js.",
      kits: {
        "indoor-event": [
          {
            slug: "fabric-banner-9oz-wrinkle-free",
            name: "9oz Wrinkle-Free Fabric Banner",
            why: "Soft, smooth finish for indoor sponsor walls, stages and receptions."
          },
          {
            slug: "18oz-blockout-banner",
            name: "18oz Blockout Banner",
            why: "Blocks show-through where people view the banner from both sides."
          },
          {
            slug: "standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "Freestanding sign for entrances and registration desks."
          }
        ],
        "outdoor-general": [
          {
            slug: "13oz-vinyl-banner",
            name: "13oz Vinyl Banner",
            why: "General-purpose indoor/outdoor banner with grommets for tying off."
          },
          {
            slug: "a-frame-sign",
            name: "A-Frame Sign",
            why: "Sidewalk or entrance directional sign beside the banner."
          }
        ],
        "fence-wind": [
          {
            slug: "mesh-banner",
            name: "Mesh Banner",
            why: "Lets wind pass through on fences, perimeters and open sites."
          },
          {
            slug: "13oz-vinyl-banner",
            name: "13oz Vinyl Banner",
            why: "Solid alternative for sheltered outdoor walls; tie off every grommet."
          }
        ],
        "booth-backdrop": [
          {
            slug: "fabric-banner-9oz-wrinkle-free",
            name: "9oz Wrinkle-Free Fabric Banner",
            why: "Booth backdrop with a clean fabric finish."
          },
          {
            slug: "deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Taller freestanding graphic beside the booth."
          },
          {
            slug: "stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Finishes the front table to match the banner."
          }
        ]
      }
    },
    venues: {
      fireCode: "Check exhibitor manual",
      fireNote: "Ask the venue or organizer which decoration and flame-documentation rules apply, including whether they request CAN/ULC-S109 paperwork. Apex does not claim a specific fire rating for these products.",
      venues: [
        {
          id: "mtcc",
          name: "Metro Toronto Convention Centre",
          profile: "North and South Buildings on either side of Front Street West, connected to Union Station.",
          checklist: [
            "Confirm North or South Building",
            "Consider blockout material near windows",
            "Check wall and ceiling attachment rules",
            "Have a fluent reader check multilingual text"
          ]
        },
        {
          id: "ex",
          name: "Exhibition Place",
          profile: "Lake Ontario waterfront grounds hosting the Canadian National Exhibition and other fairs.",
          checklist: [
            "Consider mesh for exposed fences",
            "Ask about permitted banner sizes",
            "Bring spare ties",
            "Check ties during multi-day events"
          ]
        },
        {
          id: "community",
          name: "Toronto storefronts & community centres",
          profile: "Storefronts, schools, libraries and community centres use banners for promotions, fundraisers and celebrations.",
          checklist: [
            "Measure the glass or wall area",
            "Decide inside or outside viewing",
            "Check landlord rules",
            "Check city rules before placing signs over sidewalks"
          ]
        }
      ]
    },
    proof: {
      citySlug: "toronto",
      categorySlug: "banners",
      categoryLabel: "Custom Banners",
      proofLink: "/free-artwork-proof?city=toronto&category=banners",
      quoteLink: "/quote?city=toronto&category=banners",
      points: [
        "Free digital artwork proof before anything prints",
        "Ships across the US and Canada to a business, venue or hotel address",
        "Transit damage reported within 3 days is reshipped under the returns policy"
      ]
    }
  },
  "/banners/vancouver": {
    path: "/banners/vancouver",
    citySlug: "vancouver",
    catSlug: "banners",
    kind: "banners",
    title: "Custom Banners Vancouver | Outdoor & Indoor Event Signs",
    description: "Custom banners shipped to Vancouver for conferences, waterfront festivals, campus events and storefronts. Vinyl, mesh, blockout and fabric with a free proof.",
    h1: "Custom Banners for Vancouver Events and Waterfront Venues",
    intro: [
      "Rain is part of planning almost any outdoor event in Vancouver, particularly from autumn through spring. A banner that hangs outside a community centre in Kitsilano, along a race route in Stanley Park or at a market on Granville Island needs a material and a mounting method suited to wet weather. Indoor conferences and campus events have different priorities, mainly a clean appearance and easy transport on transit or by foot.",
      "Apex Trade Show ships printed banners to Vancouver, Burnaby, Richmond, Surrey and the North Shore. You approve a free artwork proof in writing before your banner goes to print."
    ],
    sections: [
      {
        h2: "Vancouver Settings and the Banners That Fit Them",
        blocks: [
          {
            h3: "Vancouver Convention Centre",
            paras: [
              "The Vancouver Convention Centre's West Building sits on the waterfront at Coal Harbour, and its East Building is across Burrard Street near Canada Place. Both have large areas of glass. A banner placed in front of windows can look dark in photographs if daylight comes from behind it; positioning it against an interior wall, or choosing a blockout banner, gives a more even background. Check the exhibitor manual for where banners may be hung."
            ]
          },
          {
            h3: "PNE and Hastings Park",
            paras: [
              "Hastings Park hosts the PNE Fair each summer as well as other events throughout the year. Outdoor vendor areas and entrances often use fencing or temporary structures for signage. Mesh banners suit these exposed positions. For a covered entrance or an indoor hall, vinyl gives a solid printed surface with stronger color."
            ]
          },
          {
            h3: "UBC, SFU and Campus Events",
            paras: [
              "Universities and colleges hold orientation weeks, research symposiums, athletic events and career fairs. Student groups and departments frequently need a banner that can be reused across several events, so put the organization's name on the banner and add event-specific details on a separate smaller sign. Campus facilities offices may have their own rules for posting signs; check them before the event."
            ]
          },
          {
            h3: "Granville Island and Neighbourhood Markets",
            paras: [
              "Markets and craft fairs on Granville Island and in neighbourhoods such as Mount Pleasant and Commercial Drive use small stalls where a banner often hangs from the back or front of a table or frame. Measure the stall width and leave space for ties at each corner."
            ]
          }
        ]
      },
      {
        h2: "Handling Banners in Wet Coastal Weather",
        paras: [
          "If a vinyl banner gets wet outdoors, wipe off excess water and let it dry before rolling it for storage. Rolling a damp banner and leaving it in a car or storage room can lead to marks or odours. Use all of the grommets when hanging, and avoid tying a banner so tightly that the corners carry all the tension.",
          "For indoor events, fabric banners fold into a smaller package than rolled vinyl, which helps if your team travels by SkyTrain, SeaBus or on foot. Check the product page for the finishing options available on each material."
        ]
      },
      {
        h2: "Vancouver Banner Options",
        bullets: [
          "[13oz Vinyl Banner](/products/13oz-vinyl-banner) for everyday indoor and outdoor signage.",
          "[Mesh Banner](/products/mesh-banner) for fences, railings and exposed outdoor sites.",
          "[18oz Blockout Banner](/products/18oz-blockout-banner) for windows and double-sided viewing areas.",
          "[9oz Wrinkle-Free Fabric Banner](/products/fabric-banner-9oz-wrinkle-free) for conference rooms, stages and campus interiors.",
          "[Coroplast Signs](/products/coroplast-signs) for smaller directional signs along a route or at a parking area.",
          "See [Banner Materials Explained](/blog/banner-materials-explained) and the full [Banners](/banners) range."
        ]
      },
      {
        h2: "Preparing Artwork for Vancouver Banners",
        paras: [
          "Keep text and logos away from the edges, where grommets, hems or pole pockets may cover them. If the banner will be read by people walking along a seawall or sidewalk, use fewer words and larger letters. For a conference banner viewed up close, smaller supporting details such as session names or sponsor lists are easier to include."
        ]
      },
      {
        h2: "Planning Delivery to Metro Vancouver",
        paras: [
          "Vinyl, blockout and mesh banner production depends on when you approve artwork. Approval before 12pm PST starts production the same business day; approval before 4pm PST starts it the next business day. These cutoffs match Vancouver's local time zone. Orders of more than 100 pieces add 2 business days. Fabric banners need 6–8 business days on standard production, or 2–3 days with rush.",
          "Courier transit is separate from production. Apex is online-only, and we ship every order to the address entered at checkout. If your event is on a weekend, arrange delivery to a business address on a weekday so someone can receive and check the package. For a delivery estimate, contact us with your address and in-hands date; see [Shipping & Delivery Times](/shipping). Report any transit damage within 3 days as described in [Returns, Reprints & Reships](/returns)."
        ]
      }
    ],
    faqs: [
      {
        q: "Which banner material should I choose for a rainy Vancouver event?",
        a: "Vinyl is a common choice for outdoor signs exposed to rain, and mesh works well where wind is also a concern. Dry either one before storing it."
      },
      {
        q: "Can I reuse one banner for several campus or community events?",
        a: "Yes. Design the banner around your organization's name and logo, and use smaller changeable signs for dates or event-specific information."
      },
      {
        q: "What is the easiest banner to carry on transit in Vancouver?",
        a: "A fabric banner can be folded, which makes it easier to carry on SkyTrain or the SeaBus than a long rolled vinyl banner. Check the size and finishing on the product page."
      },
      {
        q: "Do you ship banners to North Vancouver, Burnaby and Richmond?",
        a: "Yes. We ship to businesses, hotels and venues throughout Metro Vancouver and the rest of Canada."
      },
      {
        q: "How do I get a banner ready for a weekend event?",
        a: "Approve your proof early in the week and choose a delivery address that receives parcels on weekdays. Contact us with the address and date if you want an estimate before ordering."
      }
    ],
    related: [
      {
        to: "/trade-show-displays/vancouver",
        label: "Vancouver Trade Show Displays"
      },
      {
        to: "/locations/british-columbia",
        label: "British Columbia Locations"
      },
      {
        to: "/banners/toronto",
        label: "Toronto Custom Banners"
      },
      {
        to: "/artwork-guidelines",
        label: "Artwork Guidelines"
      }
    ],
    calculator: {
      inputs: [
        "event or in-hands date",
        "product",
        "Standard vs Rush production",
        "optional advance-warehouse or receiving cutoff"
      ],
      products: [
        {
          slug: "13oz-vinyl-banner",
          name: "13oz Vinyl Banner",
          standard: "Approved before 12pm PST: same business day; before 4pm PST: next business day",
          rush: null,
          note: "Over 100 pieces adds 2 business days."
        },
        {
          slug: "18oz-blockout-banner",
          name: "18oz Blockout Banner",
          standard: "Approved before 12pm PST: same business day; before 4pm PST: next business day",
          rush: null,
          note: "Over 100 pieces adds 2 business days."
        },
        {
          slug: "mesh-banner",
          name: "Mesh Banner",
          standard: "Approved before 12pm PST: same business day; before 4pm PST: next business day",
          rush: null,
          note: "Over 100 pieces adds 2 business days."
        },
        {
          slug: "fabric-banner-9oz-wrinkle-free",
          name: "9oz Wrinkle-Free Fabric Banner",
          standard: "6–8 business days",
          rush: "2–3 business days"
        }
      ],
      productionStarts: "written approval of free artwork proof",
      disclaimer: "Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to Vancouver.",
      bulkOption: "Over 100 pieces adds 2 business days for vinyl, blockout and mesh."
    },
    kit: {
      selectorLabel: "Use case",
      options: [["indoor-event", "Conference / campus interior"], ["outdoor-general", "Market stall / outdoor event"], ["fence-wind", "Fence / exposed site"], ["booth-backdrop", "Booth backdrop"]],
      priorityLabel: "Priority",
      priorities: [["standard", "Standard"], ["wind", "Wind exposure"], ["two-sided", "Two-sided viewing"]],
      default: "indoor-event",
      resolution: "Reuse bannerKitFor(useCase, priority) from batch2LocationPages.js.",
      kits: {
        "indoor-event": [
          {
            slug: "fabric-banner-9oz-wrinkle-free",
            name: "9oz Wrinkle-Free Fabric Banner",
            why: "Soft, smooth finish for indoor sponsor walls, stages and receptions."
          },
          {
            slug: "18oz-blockout-banner",
            name: "18oz Blockout Banner",
            why: "Blocks show-through where people view the banner from both sides."
          },
          {
            slug: "standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "Freestanding sign for entrances and registration desks."
          }
        ],
        "outdoor-general": [
          {
            slug: "13oz-vinyl-banner",
            name: "13oz Vinyl Banner",
            why: "General-purpose indoor/outdoor banner with grommets for tying off."
          },
          {
            slug: "a-frame-sign",
            name: "A-Frame Sign",
            why: "Sidewalk or entrance directional sign beside the banner."
          }
        ],
        "fence-wind": [
          {
            slug: "mesh-banner",
            name: "Mesh Banner",
            why: "Lets wind pass through on fences, perimeters and open sites."
          },
          {
            slug: "13oz-vinyl-banner",
            name: "13oz Vinyl Banner",
            why: "Solid alternative for sheltered outdoor walls; tie off every grommet."
          }
        ],
        "booth-backdrop": [
          {
            slug: "fabric-banner-9oz-wrinkle-free",
            name: "9oz Wrinkle-Free Fabric Banner",
            why: "Booth backdrop with a clean fabric finish."
          },
          {
            slug: "deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Taller freestanding graphic beside the booth."
          },
          {
            slug: "stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Finishes the front table to match the banner."
          }
        ]
      }
    },
    venues: {
      fireCode: "Check exhibitor manual",
      fireNote: "Ask the venue or organizer which decoration and flame-documentation rules apply, including whether they request CAN/ULC-S109 paperwork. Apex does not claim a specific fire rating for these products.",
      venues: [
        {
          id: "vcc",
          name: "Vancouver Convention Centre",
          profile: "West Building at Coal Harbour and East Building across Burrard Street near Canada Place; both have large glass areas.",
          checklist: [
            "Confirm East or West Building",
            "Avoid placing banners against bright windows where possible",
            "Check hanging locations in the exhibitor manual",
            "Keep text clear of grommets and hems"
          ]
        },
        {
          id: "pne",
          name: "PNE & Hastings Park",
          profile: "Hosts the PNE Fair and other events, with outdoor vendor areas and indoor halls.",
          checklist: [
            "Use mesh on exposed fencing",
            "Use every grommet",
            "Dry banners before rolling for storage",
            "Check event sign rules"
          ]
        },
        {
          id: "campus",
          name: "UBC, SFU & campus events",
          profile: "Orientation weeks, symposiums, athletic events and career fairs.",
          checklist: [
            "Put the organization name on a reusable banner",
            "Use separate signs for event dates",
            "Check campus posting rules",
            "Arrange weekday delivery for weekend events"
          ]
        },
        {
          id: "market",
          name: "Granville Island & neighbourhood markets",
          profile: "Small stalls where banners hang from the back or front of a table or frame.",
          checklist: [
            "Measure stall width",
            "Leave space for ties",
            "Avoid overtightening corners",
            "Plan how to carry the banner on transit"
          ]
        }
      ]
    },
    proof: {
      citySlug: "vancouver",
      categorySlug: "banners",
      categoryLabel: "Custom Banners",
      proofLink: "/free-artwork-proof?city=vancouver&category=banners",
      quoteLink: "/quote?city=vancouver&category=banners",
      points: [
        "Free digital artwork proof before anything prints",
        "Ships across the US and Canada to a business, venue or hotel address",
        "Transit damage reported within 3 days is reshipped under the returns policy"
      ]
    }
  },
  "/retractable-banner-stands-los-angeles": {
    path: "/retractable-banner-stands-los-angeles",
    citySlug: "los-angeles",
    catSlug: "banner-stands",
    kind: "banner-stands",
    title: "Banner Stands Los Angeles | Retractable & X-Stand Signs",
    description: "Retractable, deluxe, X-stand and tabletop banner stands shipped to Los Angeles for expos, auditions, showrooms and pop-ups. Free artwork proof on every order.",
    h1: "Banner Stands for Los Angeles Expos, Showrooms and Pop-Ups",
    intro: [
      "Los Angeles events are spread across a wide area, and many teams carry their own signage from one appointment to the next by car. A morning casting call in Burbank, an afternoon showroom visit in the Fashion District and an evening launch in Santa Monica leave little time for complicated setup. Banner stands suit that rhythm: one person can carry several, and each one stands on its own without a wall or hanging point.",
      "Apex Trade Show ships printed banner stands to Los Angeles businesses, studios, hotels and venues. Every order includes a free artwork proof, and printing begins after you approve it in writing."
    ],
    sections: [
      {
        h2: "Where Banner Stands Work in Los Angeles",
        blocks: [
          {
            h3: "Los Angeles Convention Center",
            paras: [
              "At the Los Angeles Convention Center in South Park, banner stands often supplement a larger booth. Place them at the front corners of an inline space to mark its boundaries, or beside a demonstration area to explain a single product. Check the exhibitor manual for height limits and for rules about placing anything in the aisle."
            ]
          },
          {
            h3: "Anaheim Convention Center and Orange County Events",
            paras: [
              "Many Southern California exhibitors also attend shows in Anaheim, Long Beach and Pasadena. If the same stands travel to several venues, keep the main graphic evergreen and use a second stand for show-specific promotions. Numbering the carry bags helps a team track which stand belongs to which campaign."
            ]
          },
          {
            h3: "Studios, Showrooms and Pop-Up Spaces",
            paras: [
              "Casting offices, production spaces, wholesale showrooms and temporary retail pop-ups rarely have permanent signage. A banner stand can direct visitors to check-in, display a menu or price list, or brand a background for photos. In narrow storefronts, measure the floor area first so the base does not block the doorway."
            ]
          }
        ]
      },
      {
        h2: "Choosing Between Retractable, Deluxe, X-Stand and Tabletop",
        paras: [
          "For a closer comparison, read [X-Stand vs Retractable Banner](/blog/x-stand-vs-retractable-banner), [Standard vs Deluxe Retractable Banner](/blog/standard-vs-deluxe-retractable-banner) and [What Size Retractable Banner](/blog/what-size-retractable-banner)."
        ],
        bullets: [
          "**[Standard Retractable Banner](/products/standard-retractable-banner):** an all-purpose floor stand with a graphic that retracts into the base. A good default for booths, lobbies and registration.",
          "**[Deluxe Retractable Banner](/products/deluxe-retractable-banner):** heavier aluminum hardware, chrome-style end caps and an adjustable support pole. The graphic is replaceable, and the stand packs into a padded bag.",
          "**[X-Stand Banner](/products/x-stand-banner):** a lightweight collapsible X-shaped frame with the banner attached at the corners. It folds flat and suits situations where you need several signs at once.",
          "**[Table Top Banner Stand](/products/table-top-banner-stand):** a compact retractable banner for counters, registration desks and tabletop exhibits."
        ]
      },
      {
        h2: "Designing for Bright Rooms and Outdoor Walkways",
        paras: [
          "Southern California venues often have strong daylight, and some events extend onto patios or sidewalks. Use high-contrast colors and large type so the message reads from a distance. Put the headline in the upper portion of the stand, because tables and people can hide the lower part. If you include a QR code, test it from a printed proof or a phone screen at the size it will appear.",
          "Banner stands are mainly intended for indoor use or sheltered areas. If you plan to use one outdoors, keep it out of direct wind, never leave it unattended, and bring it inside when the event ends. Store stands out of a hot parked car when possible, since prolonged heat is hard on printed materials."
        ]
      },
      {
        h2: "Caring for Stands Between Events",
        paras: [
          "Retract the graphic slowly and guide it straight back into the base so it does not roll unevenly. Wipe off dust before packing, and keep the carry bag with the stand. If you use the same stands for a series of Southern California events, inspect the pole and base before each one."
        ]
      },
      {
        h2: "Production Timing for Los Angeles Banner Stands",
        paras: [
          "Standard retractable, deluxe retractable and X-stand banners list 6–8 business days of production, or 2–3 days with rush. The table top banner stand page lists \"Ships in 2–4 business days.\" Production for printed stands starts after written approval of your [free artwork proof](/free-artwork-proof). Courier transit to California is added after production, and rush does not shorten transit.",
          "Apex is online-only and has no storefront in Los Angeles. We ship to the address entered at checkout. If you are ordering several different stands for one event, plan around the item with the longest production time. See [Shipping & Delivery Times](/shipping) to request an estimate for a specific address."
        ]
      }
    ],
    faqs: [
      {
        q: "How many banner stands do I need for a 10×10 booth in Los Angeles?",
        a: "Two stands, one at each front corner, are a common arrangement. A single stand behind or beside a table can be enough for a smaller space. Follow the show's rules on booth boundaries."
      },
      {
        q: "Can I change the graphic on a deluxe retractable banner later?",
        a: "Yes. The deluxe retractable banner has a replaceable printed graphic, so you can update the message while keeping the hardware."
      },
      {
        q: "Which stand is easiest to carry to several LA appointments in one day?",
        a: "An X-stand folds flat and is lightweight, while a retractable stand keeps the graphic inside its base. Choose based on how often you will set up and pack down, and how much space you have in the vehicle."
      },
      {
        q: "Is a tabletop banner stand enough for a trade show table?",
        a: "It works well for a tabletop exhibit or a registration desk where floor space is limited. For visibility across a large hall, pair it with a full-height stand."
      },
      {
        q: "Can I order banner stands for an event in Anaheim or Long Beach?",
        a: "Yes. We ship throughout Southern California and the rest of the United States to businesses, hotels and venues."
      }
    ],
    related: [
      {
        to: "/banner-stands",
        label: "Banner Stands"
      },
      {
        to: "/trade-show-displays/los-angeles",
        label: "Los Angeles Trade Show Displays"
      },
      {
        to: "/locations/california",
        label: "California Locations"
      },
      {
        to: "/locations",
        label: "All Locations"
      }
    ],
    calculator: {
      inputs: [
        "event or in-hands date",
        "product",
        "Standard vs Rush production",
        "optional advance-warehouse or receiving cutoff"
      ],
      products: [
        {
          slug: "standard-retractable-banner",
          name: "Standard Retractable Banner",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "deluxe-retractable-banner",
          name: "Deluxe Retractable Banner",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "x-stand-banner",
          name: "X-Stand Banner",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "table-top-banner-stand",
          name: "Table Top Banner Stand",
          standard: "Ships in 2–4 business days",
          rush: null,
          note: "Display the product page wording exactly. No rush option is published; disable the rush toggle for this item."
        }
      ],
      productionStarts: "written approval of free artwork proof",
      disclaimer: "Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to Los Angeles."
    },
    kit: {
      selectorLabel: "Placement",
      options: [["booth", "Trade show booth"], ["showroom", "Showroom, studio or pop-up"], ["desk", "Registration desk / tabletop"], ["multi", "Several events or locations"]],
      priorityLabel: "Priority",
      priorities: [["portable", "Portability"], ["premium", "Max Visibility"]],
      default: "booth|portable",
      resolution: "Use exact '<option>|<priority>' key.",
      kits: {
        "booth|portable": [
          {
            slug: "standard-retractable-banner",
            url: "/products/standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "All-purpose floor stand for booth corners."
          },
          {
            slug: "x-stand-banner",
            url: "/products/x-stand-banner",
            name: "X-Stand Banner",
            why: "Folds flat for carrying several signs."
          }
        ],
        "booth|premium": [
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Heavier aluminum hardware and a replaceable graphic."
          },
          {
            slug: "standard-retractable-banner",
            url: "/products/standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "Second stand for a show-specific promotion."
          }
        ],
        "showroom|portable": [
          {
            slug: "x-stand-banner",
            url: "/products/x-stand-banner",
            name: "X-Stand Banner",
            why: "Lightweight signs for showroom entrances and corridors."
          },
          {
            slug: "table-top-banner-stand",
            url: "/products/table-top-banner-stand",
            name: "Table Top Banner Stand",
            why: "Counter-height sign for prices or product details."
          }
        ],
        "showroom|premium": [
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Polished sign for a studio, showroom or launch."
          },
          {
            slug: "table-top-banner-stand",
            url: "/products/table-top-banner-stand",
            name: "Table Top Banner Stand",
            why: "Matching message on the reception counter."
          }
        ],
        "desk|portable": [
          {
            slug: "table-top-banner-stand",
            url: "/products/table-top-banner-stand",
            name: "Table Top Banner Stand",
            why: "Sits on a registration desk or tabletop exhibit."
          }
        ],
        "desk|premium": [
          {
            slug: "table-top-banner-stand",
            url: "/products/table-top-banner-stand",
            name: "Table Top Banner Stand",
            why: "Counter sign for check-in."
          },
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Full-height stand behind the desk."
          }
        ],
        "multi|portable": [
          {
            slug: "x-stand-banner",
            url: "/products/x-stand-banner",
            name: "X-Stand Banner",
            why: "Economical option when several signs are needed."
          },
          {
            slug: "standard-retractable-banner",
            url: "/products/standard-retractable-banner",
            name: "Standard Retractable Banner",
            why: "Retracting graphic for frequent setup and pack-down."
          }
        ],
        "multi|premium": [
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Keep the hardware and replace graphics between campaigns."
          },
          {
            slug: "x-stand-banner",
            url: "/products/x-stand-banner",
            name: "X-Stand Banner",
            why: "Additional directional signs."
          }
        ]
      }
    },
    venues: {
      fireCode: "Check exhibitor manual",
      fireNote: "Ask the show organizer which decoration and flame-documentation rules apply to your space. Apex does not claim a specific fire rating for these products.",
      venues: [
        {
          id: "lacc",
          name: "Los Angeles Convention Center",
          profile: "South Park convention center where banner stands supplement booths or mark demonstration areas.",
          checklist: [
            "Check height limits",
            "Keep stands out of aisles",
            "Put headlines in the upper portion",
            "Test QR codes at printed size"
          ]
        },
        {
          id: "anaheim",
          name: "Anaheim, Long Beach & Pasadena shows",
          profile: "Southern California exhibitors often carry the same stands to several venues.",
          checklist: [
            "Keep one evergreen stand and one show-specific stand",
            "Number carry bags",
            "Avoid leaving stands in a hot parked car",
            "Plan around the item with the longest production time"
          ]
        },
        {
          id: "studios",
          name: "Studios, showrooms & pop-up spaces",
          profile: "Casting offices, wholesale showrooms and temporary retail spaces often lack permanent signage.",
          checklist: [
            "Measure floor area near doorways",
            "Use stands indoors or in sheltered areas",
            "Bring stands inside after outdoor use",
            "Retract graphics slowly when packing"
          ]
        }
      ]
    },
    proof: {
      citySlug: "los-angeles",
      categorySlug: "banner-stands",
      categoryLabel: "Banner Stands",
      proofLink: "/free-artwork-proof?city=los-angeles&category=banner-stands",
      quoteLink: "/quote?city=los-angeles&category=banner-stands",
      points: [
        "Free digital artwork proof before anything prints",
        "Ships across the US and Canada to a business, venue or hotel address",
        "Transit damage reported within 3 days is reshipped under the returns policy"
      ]
    },
    legacy: true
  },
  "/step-and-repeat-backdrop-chicago": {
    path: "/step-and-repeat-backdrop-chicago",
    citySlug: "chicago",
    catSlug: "backdrops",
    kind: "step-and-repeat",
    title: "Step and Repeat Backdrops Chicago | Custom Photo Walls",
    description: "Custom step and repeat backdrops shipped to Chicago for galas, award nights, press events and conferences. Plan logo layouts and get a free artwork proof.",
    h1: "Step and Repeat Backdrops for Chicago Galas, Press and Events",
    intro: [
      "Chicago's event calendar is full of evenings where photographs are part of the program: charity galas in museum halls, award dinners along Michigan Avenue, corporate receptions in the West Loop, and press days at McCormick Place. A step and repeat backdrop puts the host and sponsor logos into those photographs. Getting it right depends less on the size of the wall than on how the logos are arranged and where the camera will stand.",
      "Apex Trade Show ships custom step and repeat backdrops to Chicago businesses, hotels and event venues. You receive a free artwork proof, and printing starts after your written approval."
    ],
    sections: [
      {
        h2: "Planning Photo Walls for Chicago Venues",
        blocks: [
          {
            h3: "McCormick Place",
            paras: [
              "At McCormick Place, step and repeat walls are used for press conferences, exhibitor photo areas and evening receptions attached to large conventions. Convention halls are bright and busy, so position the wall away from main aisles if you want a controlled background. Leave enough space in front of it for the photographer to step back and capture groups."
            ]
          },
          {
            h3: "Navy Pier",
            paras: [
              "Navy Pier's ballrooms and event spaces host fundraisers, corporate parties and celebrations on the lakefront. Some rooms have windows or distinctive architecture that organizers want to keep visible. A freestanding backdrop lets you create a branded photo area without covering the room itself. Confirm load-in times and elevator access with the venue coordinator."
            ]
          },
          {
            h3: "Hotel Ballrooms and River North Event Spaces",
            paras: [
              "Downtown hotels and River North venues hold many smaller receptions and product launches. In these rooms, ceiling height, chandeliers and decorative columns can limit where a backdrop fits. Measure the intended spot, including the width available for the frame's feet, before ordering."
            ]
          }
        ]
      },
      {
        h2: "Designing a Repeating Logo Pattern",
        paras: [
          "Start with vector logo files from every sponsor, and ask for versions that work on your chosen background color. A dark background with light logos is common for evening events because it reduces glare and separates people from the backdrop. If some logos only come in dark colors, place them on a consistent light panel or request alternate files.",
          "Arrange logos in a staggered pattern so that a photo cropped to one person still shows several marks. Avoid making logos so large that only one or two appear behind a speaker, or so small that they become unreadable. Our guide [How to Design a Step and Repeat Backdrop](/blog/how-to-design-a-step-and-repeat-backdrop) walks through layout in more detail."
        ]
      },
      {
        h2: "Lighting and Setup on the Night",
        paras: [
          "Set the backdrop up before guests arrive and take a few test photos with the same lighting the photographer will use. Move the wall slightly forward from the room's wall if the frame needs space behind it, and keep cables from lights or cameras taped down. In winter, give the team time to bring cases in from the cold and unpack them indoors.",
          "If the same organization holds several events a year, consider a backdrop with the host's branding only, and add event-specific sponsor signage nearby. Alternatively, order a new graphic for each major event while keeping the frame."
        ]
      },
      {
        h2: "Chicago Backdrop Products",
        bullets: [
          "**[Step and Repeat Backdrop](/products/step-and-repeat-backdrop):** a large-format fabric backdrop on an adjustable frame. The graphic is replaceable, and the frame packs down for transport.",
          "**[Straight Tension Fabric Display](/products/straight-tension-fabric-display):** an alternative when you want a single large image rather than a repeating pattern.",
          "**[9oz Wrinkle-Free Fabric Banner](/products/fabric-banner-9oz-wrinkle-free):** a hanging fabric option where the venue allows banners on walls.",
          "**[Custom Table Runner](/products/custom-table-runner)** and **[Stretch Table Covers](/products/stretch-table-covers):** for the check-in or silent auction table beside the photo area.",
          "Compare options in [Step and Repeat vs Tension Fabric Backdrop](/blog/step-and-repeat-vs-tension-fabric-backdrop) and [Trade Show Backdrop Size Guide](/blog/trade-show-backdrop-size-guide), or browse [Backdrops](/backdrops)."
        ]
      },
      {
        h2: "Ordering a Step and Repeat for a Chicago Event",
        paras: [
          "The step and repeat backdrop lists 6–8 business days of production, or 2–3 days with rush. Production begins once you approve the [free artwork proof](/free-artwork-proof) in writing. Collecting sponsor logos often takes longer than expected, so set an internal deadline for receiving files well before the event. Courier transit to Illinois is separate, and rush production does not shorten it.",
          "Apex is online-only and ships to the address entered at checkout. For galas, sending the backdrop to your office first lets you check it and do a test setup. See [Shipping & Delivery Times](/shipping) for a delivery estimate."
        ]
      }
    ],
    faqs: [
      {
        q: "What size step and repeat do I need for a Chicago gala?",
        a: "Choose based on how many people will pose at once and the space available in the room. A wider backdrop suits group photos, while a narrower one can work for individual portraits. Check the available sizes on the product page."
      },
      {
        q: "Can I include several sponsor logos on one backdrop?",
        a: "Yes. Send the logo files for each sponsor and indicate any priority order. We will show the arrangement on your proof before printing."
      },
      {
        q: "Can the graphic be replaced for next year's event?",
        a: "Yes. The step and repeat backdrop has a replaceable graphic, so you can keep the frame and update the print."
      },
      {
        q: "Should I ship the backdrop to the venue or to my office?",
        a: "Shipping to your office gives you time to inspect it and practice setup. If you ship to a hotel or venue, confirm in advance that it accepts deliveries for your event."
      },
      {
        q: "What is the difference between a step and repeat and a tension fabric display?",
        a: "A step and repeat usually carries a repeating pattern of logos for photography. A tension fabric display more often shows a single design, such as a large image or a booth message."
      }
    ],
    related: [
      {
        to: "/trade-show-displays/chicago",
        label: "Chicago Trade Show Displays"
      },
      {
        to: "/locations/illinois",
        label: "Illinois Locations"
      },
      {
        to: "/blog/what-is-a-step-and-repeat",
        label: "What Is a Step and Repeat"
      },
      {
        to: "/locations",
        label: "All Locations"
      }
    ],
    calculator: {
      inputs: [
        "event or in-hands date",
        "product",
        "Standard vs Rush production",
        "optional advance-warehouse or receiving cutoff"
      ],
      products: [
        {
          slug: "step-and-repeat-backdrop",
          name: "Step and Repeat Backdrop",
          standard: "6–8 business days",
          rush: "2–3 business days"
        },
        {
          slug: "straight-tension-fabric-display",
          name: "Straight Tension Fabric Display",
          standard: "6–8 business days",
          rush: "2–3 business days"
        }
      ],
      productionStarts: "written approval of free artwork proof",
      disclaimer: "Production starts in business days after written proof approval. Rush speeds up printing, not courier transit. Transit times are planning estimates—contact us for a confirmed delivery estimate to Chicago."
    },
    kit: {
      selectorLabel: "Photo setup",
      options: [["individual", "Individual portraits"], ["group", "Group photos / gala"], ["press", "Press conference / speakers"], ["single-image", "Single large image"]],
      priorityLabel: "Setup",
      priorities: [["single", "Backdrop only"], ["full", "Backdrop with matching signs"]],
      default: "individual|single",
      resolution: "Use exact '<option>|<priority>' key.",
      kits: {
        "individual|single": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Repeating logo pattern for individual portraits."
          }
        ],
        "individual|full": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Photo wall for portraits."
          },
          {
            slug: "table-top-banner-stand",
            url: "/products/table-top-banner-stand",
            name: "Table Top Banner Stand",
            why: "Names the event at the check-in table."
          }
        ],
        "group|single": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Choose a wider available size for group photos; confirm dimensions on the product page."
          }
        ],
        "group|full": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Main photo wall for groups."
          },
          {
            slug: "stretch-table-covers",
            url: "/products/stretch-table-covers",
            name: "Stretch Table Covers",
            why: "Brands the registration or auction table."
          },
          {
            slug: "deluxe-retractable-banner",
            url: "/products/deluxe-retractable-banner",
            name: "Deluxe Retractable Banner",
            why: "Directs guests to the photo area."
          }
        ],
        "press|single": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Sponsor logos behind speakers and interviews."
          }
        ],
        "press|full": [
          {
            slug: "step-and-repeat-backdrop",
            url: "/products/step-and-repeat-backdrop",
            name: "Step and Repeat Backdrop",
            why: "Backdrop for press and speakers."
          },
          {
            slug: "fabric-banner-9oz-wrinkle-free",
            url: "/products/fabric-banner-9oz-wrinkle-free",
            name: "9oz Wrinkle-Free Fabric Banner",
            why: "Additional indoor sign where hanging is allowed."
          }
        ],
        "single-image|single": [
          {
            slug: "straight-tension-fabric-display",
            url: "/products/straight-tension-fabric-display",
            name: "Straight Tension Fabric Display",
            why: "Alternative for one large image instead of a repeating pattern."
          }
        ],
        "single-image|full": [
          {
            slug: "straight-tension-fabric-display",
            url: "/products/straight-tension-fabric-display",
            name: "Straight Tension Fabric Display",
            why: "Single-image backdrop."
          },
          {
            slug: "custom-table-runner",
            url: "/products/custom-table-runner",
            name: "Custom Table Runner",
            why: "Matching branding for a nearby table."
          }
        ]
      }
    },
    venues: {
      fireCode: "Check exhibitor manual",
      fireNote: "Ask the show organizer which decoration and flame-documentation rules apply to your space. Apex does not claim a specific fire rating for these products.",
      venues: [
        {
          id: "mccormick",
          name: "McCormick Place",
          profile: "Convention complex where backdrops are used for press conferences, exhibitor photo areas and evening receptions.",
          checklist: [
            "Position away from main aisles",
            "Leave room for the photographer to step back",
            "Collect sponsor logo files early",
            "Check booth and hall rules"
          ]
        },
        {
          id: "navy",
          name: "Navy Pier",
          profile: "Lakefront ballrooms and event spaces for fundraisers, corporate parties and celebrations.",
          checklist: [
            "Confirm load-in times",
            "Check elevator access",
            "Choose a spot that keeps desired views visible",
            "Take test photos with event lighting"
          ]
        },
        {
          id: "ballrooms",
          name: "Downtown hotel ballrooms & River North venues",
          profile: "Smaller receptions and product launches where ceilings, chandeliers and columns limit placement.",
          checklist: [
            "Measure width including frame feet",
            "Check ceiling height and chandeliers",
            "Tape down lighting cables",
            "Allow time to unpack in winter"
          ]
        }
      ]
    },
    proof: {
      citySlug: "chicago",
      categorySlug: "backdrops",
      categoryLabel: "Step & Repeat Backdrops",
      proofLink: "/free-artwork-proof?city=chicago&category=backdrops",
      quoteLink: "/quote?city=chicago&category=backdrops",
      points: [
        "Free digital artwork proof before anything prints",
        "Ships across the US and Canada to a business, venue or hotel address",
        "Transit damage reported within 3 days is reshipped under the returns policy"
      ]
    },
    legacy: true
  }
};


export const BATCH3_PATHS = Object.keys(BATCH3_PAGES);
export const BATCH3_CITY_PRODUCT_SLUGS = new Set([
  'retractable-banner-stands-los-angeles',
  'step-and-repeat-backdrop-chicago'
]);

export const batch3PageForPath = (path) => BATCH3_PAGES[path] || null;
export const batch3PageFor = (catSlug, citySlug) =>
  BATCH3_PAGES[`/${catSlug}/${citySlug}`] || null;
export const isBatch3Page = (catSlug, citySlug) => !!batch3PageFor(catSlug, citySlug);
export const isBatch3CityProduct = (slug) => BATCH3_CITY_PRODUCT_SLUGS.has(slug);
export const batch3CityProductPage = (slug) => BATCH3_PAGES[`/${slug}`] || null;

const TORONTO_VANCOUVER = SEO_CITIES.filter((c) => c.slug === 'toronto' || c.slug === 'vancouver');
export const BANNER_PAGE_CITIES = (() => {
  const seen = new Set();
  const out = [];
  for (const city of [...BANNER_CITIES, ...TORONTO_VANCOUVER]) {
    if (seen.has(city.slug)) continue;
    seen.add(city.slug);
    out.push(city);
  }
  return out;
})();

export const venuesForPath = (path, citySlug, batch1Venues, batch2Venues) =>
  BATCH3_PAGES[path]?.venues
  || batch1Venues?.[citySlug]
  || batch2Venues?.[citySlug]
  || null;

export const defaultBatch3Kit = (page) => {
  const kit = page?.kit;
  if (!kit) return [];
  const def = kit.default || '';
  if (kit.kits[def]) return kit.kits[def];
  if (page.kind === 'canopies') {
    const items = kit.kits[def] || kit.kits['10x10'] || [];
    return items;
  }
  if (page.kind === 'banners') return kit.kits['indoor-event'] || [];
  const first = Object.values(kit.kits)[0];
  return first || [];
};

export const batch3KitFor = (page, option, priority) => {
  const kit = page?.kit;
  if (!kit) return [];
  const kind = page.kind;
  if (kind === 'displays') {
    if (priority === 'camera') return kit.kits['any|camera'] || [];
    if (option === 'tabletop') return kit.kits['tabletop|any'] || [];
    return kit.kits[`${option}|${priority}`] || defaultBatch3Kit(page);
  }
  if (kind === 'canopies') {
    const items = kit.kits[option] || defaultBatch3Kit(page);
    if (priority === 'portable') return items.slice(0, 2);
    return items;
  }
  if (kind === 'banners') {
    if (priority === 'wind' || option === 'fence-wind') return kit.kits['fence-wind'] || [];
    if (priority === 'two-sided') return kit.kits['indoor-event'] || [];
    return kit.kits[option] || kit.kits['indoor-event'] || [];
  }
  return kit.kits[`${option}|${priority}`] || defaultBatch3Kit(page);
};
