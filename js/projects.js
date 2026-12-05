/* ══ YOUR CONTENT ═══════════════════════════════════════════════════════════
   This is the only file you need to edit.

   Images: put files in  assets/images/<project-id>/  and write the path in
   `src`, e.g.  src: 'assets/images/thesis/hero.jpg'.
   While `src` is empty '' the site shows a grey placeholder with the `label`,
   so you can see where each image goes. A wrong path shows in red.

   Tips: export renders/photos as JPG ~2500px wide (< 800 KB),
   line drawings as PNG or high-quality JPG. Lowercase names, no spaces.

   `ratio` only sizes the placeholder (and card/hero crops). Real images in a
   project gallery keep their own proportions — drawings are never cropped.
   `wide: true` makes a gallery image span the full width.
   ═══════════════════════════════════════════════════════════════════════════ */

var SITE = {
  name: 'Sarry Dwairy',
  role: 'Architectural Engineer',
  location: '',
  statement: 'I work from research to form, letting site, climate and precedent analysis shape a clear concept and programme.',

  email: 'Isarrydwairy@gmail.com',
  contactNote: 'Open to positions in architecture offices.',
  // Add profiles when ready, e.g. { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-name' }
  links: [],

  // Put the files in assets/ and keep these paths, or set to '' to hide the button.
  cv:           'assets/cv/Sarry_Dwairy_CV.pdf',
  portfolioPdf: '',

  about: {
    portrait: { src: 'assets/images/about/portrait.jpg', label: 'Sarry Dwairy' },
    bio: [
      'I am an architectural engineering graduate from the University of Jordan. I work from research to form, letting site, climate and precedent analysis shape a clear concept and programme.',
      'My graduation project, Landscape of Passage, proposes a new border crossing at the historic Damia Bridge in the Jordan Valley; I led its concept and research. Alongside my studies I worked as an architectural assistant at Dwairy Studio on public parks, private housing, a community hall and the restoration of Eilabun\'s old church.'
    ],
    education: [
      { years: '2021–2026', title: 'BSc Architectural Engineering', place: 'University of Jordan, Amman · design studios, working drawings, urban design, landscape, structures, surveying' },
      { years: '2025–2026', title: 'Graduation project: Landscape of Passage', place: 'Damia Border Crossing: Restoring Regional Mobility · supervisor Dr. Jawdat Al-Goussous' }
    ],
    experience: [
      { years: '2021–2026', title: 'Architectural Assistant, Dwairy Studio', place: 'Alongside university studies · massing studies, site analysis, 3D modelling and renders for public parks, private housing, a community hall and the restoration of Eilabun\'s old church' }
    ],
    awards: [
      // { years: '20XX', title: 'Graduation exhibition', place: '[University]' }
    ],
    skills: {
      'Software':  ['Revit', '3ds Max', 'V-Ray', 'Enscape', 'Photoshop', 'Illustrator', 'MS Office'],
      'Expertise': ['Concept development', 'Design narrative & parti', 'Site & microclimate analysis', 'Climate-responsive design', 'Landscape & public space', 'Precedent research', 'Programming & adjacency', 'Architectural diagramming', 'Presentation boards'],
      'Languages': ['Arabic (native)', 'English (excellent)', 'Hebrew (good)']
    }
  }
};


var PROJECTS = [

  /* ── THESIS ─────────────────────────────────────────────────────────── */
  {
    id: 'landscape-of-passage',   // used in the link: #/work/landscape-of-passage
    category: 'thesis',           // thesis | academic | freelance
    featured: true,               // big tile on the home page
    title: 'Landscape of Passage',
    subtitle: 'Damia Border Crossing: a dignified, climate-responsive border gateway in the Jordan Valley',
    year: '2025–26',
    cover: { src: 'assets/images/thesis/hero-aerial.jpg', label: 'Aerial view' },
    hero:  { src: 'assets/images/thesis/hero-aerial.jpg', label: 'Aerial view' },
    facts: [
      ['Type',       'Border crossing terminal'],
      ['Location',   'Damia (Adam) Bridge, Jordan Valley'],
      ['Year',       '2025–2026'],
      ['Context',    'Graduation thesis, University of Jordan'],
      ['Supervisor', 'Dr. Jawdat Al-Goussous'],
      ['Team',       'Sarry Dwairy, Ahmad Abu Abed'],
      ['Program',    'Arrival and departure halls, passport control, customs and baggage inspection, bus and truck inspection, staff and security offices']
    ],
    summary: [
      'For more than two decades almost all passenger traffic across the Jordan River has relied on a single crossing, the Allenby / King Hussein Bridge. Demand has long outgrown its capacity, turning a short threshold into a long, congested and disorienting journey.',
      'The thesis proposes reopening the historic Damia (Adam) Bridge, closed since the late 1990s, as a secondary crossing, and argues that much of the stress of crossing a border is spatial: unclear routes, scattered buildings and overlapping flows. The design answers with order, legibility and shade, so that security, efficiency and traveller comfort can share the same building.'
    ],
    sections: [
      {
        label: 'Part I',
        heading: 'Restoring regional mobility',
        text: 'The research compares three possible sites along the Jordan River and makes the case for Damia: a historic river crossing on the route between Amman, Salt and Nablus, with room for separated flows and staged control. It covers climate, topography, land use and access, and three precedents: the Sarpi Border Checkpoint, the Feynan Eco-Lodge and the Shahinshahr Bus Terminal.',
        blocks: [
          { type: 'stats', items: [
            { value: '1',      label: 'main passenger crossing over the Jordan River, carrying millions of journeys a year' },
            { value: '7,000',  label: 'travellers a day at peak, against a daily processing capacity of about 4,500' },
            { value: '6–12 h', label: 'typical door-to-door journey through the crossing, most of it spent waiting' },
            { value: '−357 m', label: 'site elevation, on the valley floor beside the Damia Bridge' }
          ] },
          // Earlier booklet maps (site-analysis, regional-context, site-metrics, land-use, contours,
          // street-hierarchy, sun-diagram) are kept in assets but replaced by the two drawings below.
          { type: 'split', plate: true,
            img: { src: 'assets/images/thesis/regional-diagram.jpg', caption: 'Two crossings on one river' },
            heading: 'A second crossing',
            text: 'Damia lies about 25 km upstream of the Allenby / King Hussein Bridge, on the old route that climbs from the valley to Salt and Amman. Reopening it splits the load between two crossings instead of one.' },
          { type: 'plate', img: { src: 'assets/images/thesis/site-drawing.jpg', caption: 'Site analysis: the plot between the river thicket, the bridge road and the fields' } },
          { type: 'steps', heading: 'From congestion to connection', items: [
            { title: 'A capacity bottleneck',          text: 'The Allenby / King Hussein Bridge carries more travellers than it was built for, causing long queues and hard travel conditions.' },
            { title: 'Regional mobility imbalance',    text: 'A single active crossing concentrates pressure and fragments movement across the region.' },
            { title: 'Untapped potential of Damia',    text: 'A historic river crossing in the central Jordan Valley, inactive since the late 1990s but still full of potential.' },
            { title: 'Project intent',                 text: 'Reactivate Damia as an efficient, comfortable and culturally grounded secondary passenger crossing.' },
            { title: 'Architectural strategy',         text: 'Organise flows, humanise waiting and coordinate border operations.' },
            { title: 'Regional impact',                text: 'Balanced mobility, less pressure on the existing crossing and easier everyday travel: a well-connected regional gateway.' }
          ] }
        ]
      },
      {
        label: 'Part II',
        heading: 'Concept: one legible spine',
        text: 'All border functions are organised along a single linear axis that structures arrival, processing, waiting and release. Opposing flows run on separate spines. The mass is split into readable volumes (public, semi-controlled, controlled, restricted), reconnected by shaded overhangs, and covered by an organic dome roofscape that echoes the mountains flanking the valley.',
        blocks: [
          { type: 'flow', heading: 'The crossing sequence', rows: [
            { label: 'Westbound · departing', steps: ['Arrival', 'Security screening', 'Passport control', 'Luggage inspection', 'Release'] },
            { label: 'Eastbound · arriving', steps: ['Arrival', 'Security screening', 'Passport control', 'Luggage inspection', 'Release'] }
          ] },
          { type: 'grid', cols: 4, plate: true, ratio: '3 / 2', items: [
            { src: 'assets/images/thesis/morph-1-linear.jpg',   caption: 'Linear mass: the main crossing axis' },
            { src: 'assets/images/thesis/morph-2-fragment.jpg', caption: 'Fragmented volumes split the mass' },
            { src: 'assets/images/thesis/morph-3-height.jpg',   caption: 'Height hierarchy varies the volumes' },
            { src: 'assets/images/thesis/morph-4-domes.jpg',    caption: 'Topographic domes echo the mountains' }
          ] },
          { type: 'split', plate: true,
            img: { src: 'assets/images/thesis/program-3d.jpg', caption: '3D program' },
            legend: [
              { color: '#ac6e57', label: 'Arrival hall' },
              { color: '#faf2e7', label: 'Security & processing' },
              { color: '#f1d9c1', label: 'Departure hall' },
              { color: '#e9cb8f', label: 'Administration' },
              { color: '#f1c085', label: 'Vertical circulation' },
              { color: '#d1b19c', label: 'Horizontal circulation' }
            ],
            heading: 'Program as a readable order',
            text: ['Two mirrored processing masses flank a central operations building. Each mass carries the full border sequence for one direction of travel, all on the ground floor; the three-storey central building holds the staff and security functions that run the crossing.', 'Because the masses are mirrored, a traveller in either direction meets the same clear order of spaces, and the hierarchy of the crossing can be read from the building itself rather than from signs.'] },
          { type: 'quote', text: 'The crossing is reframed from a place of pressure and confusion into a composed architectural threshold.' }
        ]
      },
      {
        label: 'Drawings',
        heading: 'Plans, sections & elevations',
        text: 'Pedestrians and vehicles are separated from arrival; cars are checked in inspection lanes around the building and kept out of the passenger halls. The low processing masses hold all passenger processing on the ground floor, while the central building rises three floors for security rooms, investigation offices and staff facilities, reached by its own staff circulation.',
        blocks: [
          { type: 'plate', img: { src: 'assets/images/thesis/site-plan.jpg', caption: 'Site plan', scale: '1:500' } },
          { type: 'grid', cols: 2, plate: true, ratio: '4 / 3', items: [
            { src: 'assets/images/thesis/ground-floor.jpg', caption: 'Ground floor', scale: '1:400' },
            // w: shown at true scale next to the ground floor (same 1:400 sheet scale)
            { src: 'assets/images/thesis/first-floor.jpg',  caption: 'First floor',  scale: '1:400', w: '67%' }
          ] },
          { type: 'plate', size: 'medium', img: { src: 'assets/images/thesis/processing-hall.jpg', caption: 'Security and processing hall', scale: '1:100' } },
          { type: 'stack', items: [
            { src: 'assets/images/thesis/section-aa.jpg',      caption: 'Section A–A',     scale: '1:200' },
            // B–B and East are drawn at the same 1:200 as A–A and North, so they keep their true relative length
            { src: 'assets/images/thesis/section-bb.jpg',      caption: 'Section B–B',     scale: '1:200', w: '75%' },
            { src: 'assets/images/thesis/elevation-north.jpg', caption: 'North elevation', scale: '1:200' },
            { src: 'assets/images/thesis/elevation-east.jpg',  caption: 'East elevation',  scale: '1:200', w: '75%' }
          ] },
          { type: 'split', side: 'right', plate: true,
            img: { src: 'assets/images/thesis/wall-section.jpg', caption: 'Wall section: column and roof, façade and screen' },
            heading: 'Structure and shade',
            text: 'Branching, tree-like columns carry the deep shaded overhangs and the gentle curve of the domes; a vertical screen shades the glazed façade from the low valley sun.' }
        ]
      },
      {
        label: 'Spaces',
        heading: 'Arrival, shade & waiting',
        blocks: [
          { type: 'full', img: { src: 'assets/images/thesis/panorama.jpg', caption: 'The terminal against the mountains of the Jordan Valley' } },
          { type: 'split',
            img: { src: 'assets/images/thesis/canopy-walkway.jpg', caption: 'The shaded canopy walk' },
            heading: 'A climate of shade',
            text: 'Tree-like columns carry the canopy, local stone lines the walls, and gardens and covered walks give travellers relief from the valley heat while they move or wait.' },
          { type: 'grid', cols: 3, ratio: '3 / 2', items: [
            { src: 'assets/images/thesis/ext-arrival.jpg',       caption: 'Arrival forecourt' },
            { src: 'assets/images/thesis/ext-bus.jpg',           caption: 'Bus drop-off' },
            { src: 'assets/images/thesis/ext-garden-canopy.jpg', caption: 'Garden under the lattice canopy' }
          ] },
          { type: 'grid', cols: 2, ratio: '3 / 2', items: [
            { src: 'assets/images/thesis/ext-garden-walk.jpg', caption: 'Garden walk' },
            { src: 'assets/images/thesis/int-corridor.jpg',    caption: 'Glazed passage' }
          ] },
          { type: 'grid', cols: 3, ratio: '3 / 2', items: [
            { src: 'assets/images/thesis/int-waiting.jpg',    caption: 'Waiting hall' },
            { src: 'assets/images/thesis/int-hall.jpg',       caption: 'Arrival hall' },
            { src: 'assets/images/thesis/int-processing.jpg', caption: 'Security and processing' }
          ] }
        ]
      },
      {
        label: 'Exhibition',
        heading: 'The graduation board',
        text: 'The final design board (1500 × 2300 mm) as exhibited. Click to view full size.',
        blocks: [
          // The Phase I research board (poster-research.jpg) is kept in assets but not shown.
          { type: 'plate', size: 'medium', blend: false,
            img: { src: 'assets/images/thesis/poster-design.jpg', caption: 'Phase II: Landscape of Passage' } }
        ]
      }
    ]
  },

  /* ── DESIGN 6 · Boutique hotel ──────────────────────────────────────── */
  {
    id: 'rooted-in-heritage',
    category: 'academic',
    title: 'Rooted in Heritage',
    subtitle: 'Boutique hotel in Iraq al-Amir: three restored stone buildings and two new linear wings set along the contours',
    year: '2025',
    cover: { src: 'assets/images/hotel/aerial-vray.jpg', label: 'Aerial view' },
    hero:  { src: 'assets/images/hotel/aerial-vray.jpg', label: 'Aerial view' },
    facts: [
      ['Type',     'Boutique hotel · adaptive reuse'],
      ['Location', 'Iraq al-Amir, Amman'],
      ['Year',     '2025 · Design 6'],
      ['Context',  'Design studio, University of Jordan'],
      ['Instructor', 'Arch. Ahmad Ziad'],
      ['Team',     'Sarry Dwairy, Ahmad Al-Odat']
    ],
    summary: [
      'In Iraq al-Amir, every stone tells a story. The hotel embraces this living heritage by reusing three existing buildings on the site, restored with local vernacular materials and techniques so that they keep speaking for the land and the people who shaped it.',
      'Two new linear masses are added: contemporary in form, quiet in presence. Set with care along the natural contours, they extend the old buildings rather than compete with them, building a dialogue between old and new, shadow and light.'
    ],
    sections: [
      {
        label: 'Context',
        heading: 'A hillside of olive terraces',
        blocks: [
          { type: 'split', plate: true,
            img: { src: 'assets/images/hotel/site-context.jpg', caption: 'Site context', scale: '1:1000' },
            heading: 'Reading the slope',
            text: 'The site lies on a terraced hillside of olive groves, between winding roads and scattered stone houses that all follow the contours. The new buildings take the same direction, so they sit into the land rather than across it.' },
          { type: 'plate', img: { src: 'assets/images/hotel/site-plan.jpg', caption: 'Site plan: the hotel among the olive groves' } }
        ]
      },
      {
        label: 'Concept',
        heading: 'Past and present, side by side',
        blocks: [
          { type: 'quote', text: 'Rooted in heritage, shaped by the land: where past and present live side by side.' },
          { type: 'plate', img: { src: 'assets/images/hotel/morphology.jpg', caption: 'Morphology: one platform across the slope is cut into bars, levelled to the terraces, shifted along the contours, linked by a through-route and settled among the trees' } },
          { type: 'split', side: 'right', plate: true,
            img: { src: 'assets/images/hotel/massing-exploded.jpg', caption: 'Exploded massing' },
            heading: 'Old and new, layered',
            text: 'The exploded massing separates the parts of the project: the restored volumes, the new linear wing and the long walls that tie both to the slope.' }
        ]
      },
      {
        label: 'Drawings',
        heading: 'Plans, sections & elevations',
        blocks: [
          { type: 'grid', cols: 2, plate: true, ratio: '6 / 5', items: [
            { src: 'assets/images/hotel/ground-floor.jpg', caption: 'Ground floor' },
            { src: 'assets/images/hotel/first-floor.jpg',  caption: 'First floor' }
          ] },
          { type: 'stack', items: [
            { src: 'assets/images/hotel/sections.jpg',   caption: 'Sections: through the guest wing (top) and along the slope (bottom)' },
            { src: 'assets/images/hotel/elevations.jpg', caption: 'Elevations' }
          ] },
          { type: 'split', plate: true,
            imgs: [
              { src: 'assets/images/hotel/structure.jpg',       caption: 'Structural diagram' },
              { src: 'assets/images/hotel/structure-model.jpg', caption: 'Structural model' }
            ],
            heading: 'Structure',
            text: 'A regular column grid carries the stacked slabs of the new wing, leaving the plan free for rooms and open galleries.' }
        ]
      },
      {
        label: 'Spaces',
        heading: 'Stone, shade & courtyards',
        blocks: [
          { type: 'split',
            img: { src: 'assets/images/hotel/courtyard-dusk.jpg', caption: 'Between old and new' },
            heading: 'One stone, two ways of cutting it',
            text: 'The restored buildings keep their rough, hand-laid rubble limestone. The new wings use the same honey stone from the same land, cut into long, thin, chisel-dressed courses with tight joints, so old and new read as one family that differs only in how the stone is worked.' },
          { type: 'split', side: 'right',
            img: { src: 'assets/images/hotel/court-olive.jpg', caption: 'The olive court' },
            heading: 'Courts between the walls',
            text: 'Between the old stone buildings, a lawn court gathers around a single olive tree. A mirror wall closes its far end, so the court reflects back into itself instead of leading on: a quiet outdoor room for guests.' },
          { type: 'grid', cols: 2, ratio: '16 / 9', items: [
            { src: 'assets/images/hotel/stair-passage.jpg', caption: 'Covered stair passage under the open slot' },
            { src: 'assets/images/hotel/lobby-bar.jpg',     caption: 'Reception bar looking onto the court' }
          ] }
        ]
      }
    ]
  },

  /* ── DESIGN 5 · Center of Excellence ───────────────────────────────── */
  {
    id: 'center-of-excellence',
    category: 'academic',
    title: 'Center of Excellence',
    subtitle: 'A medical education centre in the pine woods of the University of Jordan, broken into pavilions around green courts',
    year: '2024–25',
    cover: { src: 'assets/images/coe/pool-court.jpg', label: 'The court' },
    hero:  { src: 'assets/images/coe/pool-court.jpg', label: 'The court' },
    facts: [
      ['Type',     'Education · medical training'],
      ['Location', 'University of Jordan, Amman'],
      ['Year',     '2024–2025 · Design 5'],
      ['Context',  'Design studio, University of Jordan'],
      ['Program',  'Auditorium, library, OSCE exams, simulation labs, fabrication lab, exhibition, café']
    ],
    summary: [
      'A centre for training medical students, set in the pine woods of the university campus.',
      'Instead of one large block, the programme is broken into separate pavilions that follow the slope, with green courts opening up between them. Brick screens filter the light into the studios, labs and reading rooms.'
    ],
    sections: [
      {
        label: 'Concept',
        heading: 'From one block to pavilions',
        blocks: [
          { type: 'grid', cols: 3, plate: true, ratio: '3 / 1', items: [
            { src: 'assets/images/coe/morph-1-topography.jpg', caption: 'Initial form follows the topography' },
            { src: 'assets/images/coe/morph-2-green.jpg',      caption: 'Green spaces opened in between' },
            { src: 'assets/images/coe/morph-3-break.jpg',      caption: 'The programme broken into functions' }
          ] },
          { type: 'split', plate: true, ratio: '4 / 3',
            img: { src: 'assets/images/coe/morph-4-final.jpg', caption: 'Final form: pavilions around open courts' },
            heading: 'Courts between the trees',
            text: 'Each function gets its own pavilion. The gaps between them become shaded courts and paths through the existing pines, so the woods run through the building instead of stopping at its edge.' },
          { type: 'plate', img: { src: 'assets/images/coe/dwg-site-plan.jpg', caption: 'Site plan: the pavilions among the pines' } }
        ]
      },
      {
        label: 'Drawings',
        heading: 'Plans, sections & elevations',
        blocks: [
          { type: 'grid', cols: 2, plate: true, ratio: '5 / 4', items: [
            { src: 'assets/images/coe/dwg-ground-floor.jpg', caption: 'Ground floor: auditorium, library, OSCE exams, café' },
            { src: 'assets/images/coe/dwg-first-floor.jpg',  caption: 'First floor: lecture halls, studios, exhibition, offices' }
          ] },
          { type: 'plate', size: 'medium', img: { src: 'assets/images/coe/dwg-second-floor.jpg', caption: 'Second floor: simulation labs in the east wing' } },
          { type: 'stack', items: [
            { src: 'assets/images/coe/dwg-elevation-north.jpg', caption: 'North elevation: brick screens over glazing' },
            { src: 'assets/images/coe/dwg-elevation-south.jpg', caption: 'South elevation: the screens from the pine lawn' },
            { src: 'assets/images/coe/dwg-section-long.jpg',    caption: 'Long section: three pavilions, the auditorium and the parking below' },
            { src: 'assets/images/coe/dwg-section-court.jpg',   caption: 'Section through the court' }
          ] },
          { type: 'plate', size: 'medium', img: { src: 'assets/images/coe/dwg-wall-section.jpg', caption: 'Wall section through the brick screen' } },
          { type: 'plate', size: 'medium', img: { src: 'assets/images/coe/detail-plan.jpg', caption: 'Detail plan' } }
        ]
      },
      {
        label: 'Climate & structure',
        heading: 'Air, light & a lighter slab',
        blocks: [
          { type: 'split', plate: true,
            img: { src: 'assets/images/coe/climate.jpg', caption: 'Climate diagram' },
            heading: 'Passive climate',
            text: 'Warm air rises through the stair and leaves at high level; fresh air enters low. The perforated brick screen shades the glazing from low sun while keeping the views to the woods.' },
          { type: 'split', side: 'right', plate: true,
            img: { src: 'assets/images/coe/slab-system.jpg', caption: 'Waffle slab compared with a conventional slab' },
            heading: 'A lighter slab',
            text: 'A waffle slab replaces the conventional beam-and-slab system: lower floor heights, fewer columns, less concrete and steel and smaller foundations, with services running inside the slab.' }
        ]
      },
      {
        label: 'Spaces',
        heading: 'Brick, shade & the pines',
        blocks: [
          { type: 'full', img: { src: 'assets/images/coe/pool-court.jpg', caption: 'The court: pool, benches and brick screens' } },
          { type: 'grid', cols: 2, ratio: '16 / 9', items: [
            { src: 'assets/images/coe/court-hero.jpg',     caption: 'The screen pavilion from the pine lawn' },
            { src: 'assets/images/coe/context-aerial.jpg', caption: 'Five pavilions around a court in the pine woods' }
          ] },
          { type: 'split', side: 'right',
            img: { src: 'assets/images/coe/screen-walk.jpg', caption: 'Covered walk behind the screen' },
            heading: 'Filtered light',
            text: 'Covered walks run along the brick screens, which cast moving patterns of light and shadow into the circulation and the rooms behind.' },
          { type: 'grid', cols: 2, ratio: '16 / 9', items: [
            { src: 'assets/images/coe/library-screen.jpg', caption: 'Library beside the screen' },
            { src: 'assets/images/coe/simlab-seated.jpg',  caption: 'Simulation lab' }
          ] },
          { type: 'grid', cols: 2, ratio: '16 / 9', items: [
            { src: 'assets/images/coe/auditorium-back.jpg',  caption: 'Auditorium from the back rows' },
            { src: 'assets/images/coe/auditorium-stage.jpg', caption: 'Auditorium from the stage' }
          ] },
          { type: 'plate', size: 'medium', img: { src: 'assets/images/coe/key-plan.jpg', caption: 'Key plan: where each view was taken' } }
        ]
      }
    ]
  }
];
