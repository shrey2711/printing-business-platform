// One extra sentence on each indexed state page, so a state Ahrefs only saw
// linked from /locations picks up two more dofollow sources. Each target is
// another live /locations page. A shared border is called a border. Where
// there is no shared border, the sentence says what the other page is for
// and does not pretend the regions touch.
//
// Wrapped in <nav> by the renderers. The location uniqueness gate drops nav
// text, so these sentences do not become shared shingles.
//
// Texas's second source is the shipping page (it already says we ship across
// the United States), not a state that does not border Texas.

export const STATE_REGION_LINKS = {
  washington: [
    'See ',
    { to: '/locations/british-columbia', label: 'canopy tents in British Columbia' },
    ', the province across this border, and ',
    { to: '/locations/alberta', label: 'canopy tents in Alberta' },
    ', the next province inland.'
  ],
  'british-columbia': [
    'See ',
    { to: '/locations/washington', label: 'canopy tents in Washington' },
    ', the US state across this border, and ',
    { to: '/locations/alberta', label: 'canopy tents in Alberta' },
    ', the neighboring province.'
  ],
  alberta: [
    'See ',
    { to: '/locations/british-columbia', label: 'canopy tents in British Columbia' },
    ', the neighboring province, and ',
    { to: '/locations/quebec', label: 'canopy tents in Quebec' },
    ', the other Canadian province with a canopy page.'
  ],
  quebec: [
    'See ',
    { to: '/locations/new-york', label: 'canopy tents in New York' },
    ', the state on the southern border, and ',
    { to: '/locations/massachusetts', label: 'canopy tents in Massachusetts' },
    ', the New England page on the far side of New York.'
  ],
  'new-york': [
    'See ',
    { to: '/locations/massachusetts', label: 'canopy tents in Massachusetts' },
    ', the neighboring state, and ',
    { to: '/locations/quebec', label: 'canopy tents in Quebec' },
    ', the Canadian province across the northern border.'
  ],
  massachusetts: [
    'See ',
    { to: '/locations/new-york', label: 'canopy tents in New York' },
    ', the neighboring state, and ',
    { to: '/locations/quebec', label: 'canopy tents in Quebec' },
    ', the Canadian province page past New York.'
  ],
  california: [
    'See ',
    { to: '/locations/nevada', label: 'canopy tents in Nevada' },
    ', across the Sierra, and ',
    { to: '/locations/colorado', label: 'canopy tents in Colorado' },
    ', for Front Range altitude and fast-building storms.'
  ],
  nevada: [
    'See ',
    { to: '/locations/california', label: 'canopy tents in California' },
    ', the neighboring state, and ',
    { to: '/locations/colorado', label: 'canopy tents in Colorado' },
    '. Utah sits between Nevada and Colorado.'
  ],
  colorado: [
    'See ',
    { to: '/locations/nevada', label: 'canopy tents in Nevada' },
    ' and ',
    { to: '/locations/california', label: 'canopy tents in California' },
    ', the other western canopy pages.'
  ],
  florida: [
    'See ',
    { to: '/locations/georgia', label: 'canopy tents in Georgia' },
    ', the neighboring state, and ',
    { to: '/locations/louisiana', label: 'canopy tents in Louisiana' },
    ', the other Gulf page.'
  ],
  georgia: [
    'See ',
    { to: '/locations/florida', label: 'canopy tents in Florida' },
    ' and ',
    { to: '/locations/tennessee', label: 'canopy tents in Tennessee' },
    ', the neighboring states.'
  ],
  tennessee: [
    'See ',
    { to: '/locations/georgia', label: 'canopy tents in Georgia' },
    ', the neighboring state, and ',
    { to: '/locations/indiana', label: 'canopy tents in Indiana' },
    ', where the outdoor season is racing, fairs and fall tailgates.'
  ],
  indiana: [
    'See ',
    { to: '/locations/illinois', label: 'canopy tents in Illinois' },
    ', the neighboring state, and ',
    { to: '/locations/tennessee', label: 'canopy tents in Tennessee' },
    ', for humid summers and pop-up storms.'
  ],
  illinois: [
    'See ',
    { to: '/locations/indiana', label: 'canopy tents in Indiana' },
    ', the neighboring state.'
  ],
  louisiana: [
    'See ',
    { to: '/locations/texas', label: 'canopy tents in Texas' },
    ', the neighboring state, and ',
    { to: '/locations/florida', label: 'canopy tents in Florida' },
    ', the other Gulf page.'
  ],
  texas: [
    'See ',
    { to: '/locations/louisiana', label: 'canopy tents in Louisiana' },
    ', the neighboring state.'
  ]
};
