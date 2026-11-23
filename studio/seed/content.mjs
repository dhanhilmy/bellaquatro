// Fictional sample content for the Bellaquattro concept site.
// Used for: (1) Sanity dataset import (build-seed.mjs) and (2) the web app's local-data mode (content.json).
// All photos are free Unsplash images; company details are placeholders.

const u = (id) => `https://images.unsplash.com/${id}`

const IMG = {
  concrete: u('photo-1536566482680-fca31930a0bd'),
  greyPlaster: u('photo-1533035353720-f1c6a75cd8ab'),
  darkBrick: u('photo-1622126807280-9b5b32b28e77'),
  whiteBrick: u('photo-1531685250784-7569952593d2'),
  linen: u('photo-1528458909336-e7a0adfed0a5'),
  paper: u('photo-1604147706283-d7119b5b822c'),
  paper2: u('photo-1615800098779-1be32e60cca3'),
  whitePlaster: u('photo-1550895030-823330fc2551'),
  waves: u('photo-1558591710-4b4a1ae0f04d'),
  woodWall: u('photo-1600607687939-ce8a6c25118c'),
  woodWall2: u('photo-1604014237800-1c9102c219da'),
  darkSlat: u('photo-1599696848652-f0ff23bc911f'),
  woodSlat: u('photo-1567225557594-88d73e55f2cb'),
  flutedKitchen: u('photo-1622372738946-62e02505feb3'),
  tiles: u('photo-1523413651479-597eb2da0ad6'),
  marbleBath: u('photo-1564540583246-934409427776'),
  bathroom: u('photo-1584622650111-993a426fbf0a'),
  redBrick: u('photo-1495578942200-c5f5d2137def'),
  blackTexture: u('photo-1550684376-efcbd6e3f031'),
  darkWall: u('photo-1617104678098-de229db51175'),
  // interiors
  resortPool: u('photo-1520250497591-112f2f40a3f4'),
  hotelNight: u('photo-1542314831-068cd1dbfeeb'),
  hotelDusk: u('photo-1551882547-ff40c63fe5fa'),
  resortDeck: u('photo-1566073771259-6a8506099945'),
  hotelPool: u('photo-1571896349842-33c89424de2d'),
  hotelRoom: u('photo-1582719478250-c89cae4dc85b'),
  infinityPool: u('photo-1584132967334-10e028bd69f7'),
  bedroom: u('photo-1505693416388-ac5ce068fe85'),
  dining: u('photo-1414235077428-338989a2e8c0'),
  restaurant: u('photo-1517248135467-4c7edcad34c4'),
  cafe: u('photo-1555396273-367ea4eb4db5'),
  restaurantTop: u('photo-1559329007-40df8a9345d8'),
  villaExterior: u('photo-1600047509807-ba8f99d2cdde'),
  villaExterior2: u('photo-1600566753190-17f0baa2a6c3'),
  villaGlass: u('photo-1600573472550-8090b5e0745e'),
  villaNight: u('photo-1600585154340-be6161a56a0c'),
  living: u('photo-1600210492486-724fe5c67fb0'),
  livingWarm: u('photo-1615529182904-14819c35db37'),
  livingBright: u('photo-1618220179428-22790b461013'),
  livingCalm: u('photo-1618221195710-dd6b41faaea6'),
  office: u('photo-1497366216548-37526070297c'),
  office2: u('photo-1497366811353-6870744d04b2'),
  darkOffice: u('photo-1622126807280-9b5b32b28e77'),
  darkBedroom: u('photo-1617104678098-de229db51175'),
}

const img = (url, alt) => ({url, alt})

export const settings = {
  siteName: 'Bellaquattro',
  tagline: 'your personal oasis awaits',
  ctaTitle: 'Ready to start a new project with Bellaquattro?',
  ctaButton: 'Start Create Now',
  copyright: 'Bellaquattro Concept',
  whatsappNumber: '6287875284375',
  whatsappTemplate:
    'Hello Bellaquattro, I would like to order:\n\nProduct: {product}\nType: {type}\nOption: {option}\n\n{url}',
  whatsappGeneral: 'Hello Bellaquattro, I would like to ask about your products.',
  address: 'Jl. Contoh Raya No. 12\nKebayoran Baru, Jakarta Selatan\nJakarta, Indonesia 12345',
  openingHours: [
    {days: 'Monday – Friday', time: '9AM – 5PM'},
    {days: 'Saturday', time: '9AM – 3PM'},
  ],
  email: 'hello@example.com',
  instagram: 'bellaquatro.concept',
  mapsUrl: 'https://maps.google.com/?q=Kebayoran+Baru+Jakarta',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=Kebayoran%20Baru%20Jakarta&z=15&output=embed',
  footerNote: 'Concept project — not an official company website. Sample data and stock photos.',
  seo: {
    title: 'Bellaquattro — Architectural Surface Materials',
    description:
      'Concept showroom for premium architectural surface materials: Polyrock, Textured Paper, HPL Bendable and more.',
  },
}

export const categories = [
  {
    slug: 'polyrock',
    name: 'Polyrock',
    description: 'Lightweight polyurethane panels with the depth and texture of natural stone.',
    cover: img(IMG.concrete, 'Grey stone-textured wall panel'),
  },
  {
    slug: 'textured-paper',
    name: 'Textured Paper',
    description: 'Wall coverings with tactile fibres, from fine linen weaves to raw handmade paper.',
    cover: img(IMG.linen, 'Linen-textured wall covering'),
  },
  {
    slug: 'hpl-bendable',
    name: 'HPL Bendable',
    description: 'Flexible high-pressure laminate for curved walls, columns and furniture.',
    cover: img(IMG.waves, 'White curved laminate surface'),
  },
  {
    slug: 'easy-roster',
    name: 'Easy Roster',
    description: 'Slatted and fluted panels with a click-in system for fast installation.',
    cover: img(IMG.darkSlat, 'Dark slatted wall panel behind a sofa'),
  },
  {
    slug: 'glazier-box',
    name: 'Glazier Box',
    description: 'Glazed surface tiles and panels for wet areas and feature walls.',
    cover: img(IMG.tiles, 'White glazed tiles in a kitchen'),
  },
  {
    slug: 'natura-rock',
    name: 'Natura Rock',
    description: 'Brick and split-stone looks cast from natural moulds.',
    cover: img(IMG.redBrick, 'Red brick wall texture'),
  },
  {
    slug: 'flexo-rock',
    name: 'Flexo Rock',
    description: 'Thin flexible stone veneer that wraps around corners and curves.',
    cover: img(IMG.whitePlaster, 'White textured plaster surface'),
  },
]

const SPEC = {
  polyrock: {materials: 'Polyurethane (PU)', installation: 'Adhesive or screw mount', finishing: 'Matte'},
  'textured-paper': {materials: 'Non-woven fibre paper', installation: 'Wallpaper paste', finishing: 'Natural'},
  'hpl-bendable': {materials: 'High-pressure laminate', installation: 'Contact adhesive', finishing: 'Matte / Satin'},
  'easy-roster': {materials: 'WPC (wood-plastic composite)', installation: 'Click-in rail', finishing: 'Woodgrain'},
  'glazier-box': {materials: 'Glazed ceramic', installation: 'Tile adhesive', finishing: 'Gloss'},
  'natura-rock': {materials: 'Cast stone composite', installation: 'Mortar adhesive', finishing: 'Raw'},
  'flexo-rock': {materials: 'Stone veneer on fibreglass', installation: 'Flexible adhesive', finishing: 'Natural stone'},
}

const VARIANTS = {
  polyrock: [
    ['A', 'Ash Grey', '3.2 kg/m²', '20 mm', [IMG.concrete, IMG.greyPlaster, IMG.living]],
    ['B', 'Graphite', '3.4 kg/m²', '25 mm', [IMG.greyPlaster, IMG.darkBrick, IMG.darkWall]],
    ['C', 'Chalk White', '3.0 kg/m²', '18 mm', [IMG.whiteBrick, IMG.whitePlaster, IMG.livingCalm]],
  ],
  'textured-paper': [
    ['A', 'Natural Linen', '220 g/m²', '0.6 mm', [IMG.linen, IMG.bedroom, IMG.hotelRoom]],
    ['B', 'Rice White', '200 g/m²', '0.5 mm', [IMG.paper, IMG.livingBright, IMG.paper2]],
    ['C', 'Washi Ivory', '180 g/m²', '0.4 mm', [IMG.paper2, IMG.livingWarm, IMG.linen]],
  ],
  'hpl-bendable': [
    ['A', 'Polar White', '1.4 kg/m²', '0.7 mm', [IMG.waves, IMG.villaGlass, IMG.livingCalm]],
    ['B', 'Walnut', '1.4 kg/m²', '0.7 mm', [IMG.woodWall, IMG.woodWall2, IMG.living]],
    ['C', 'Teak Natural', '1.5 kg/m²', '0.8 mm', [IMG.woodWall2, IMG.villaNight, IMG.woodWall]],
  ],
  'easy-roster': [
    ['A', 'Espresso', '2.8 kg/m', '12 mm', [IMG.darkSlat, IMG.flutedKitchen, IMG.darkBedroom]],
    ['B', 'Oak', '2.6 kg/m', '12 mm', [IMG.woodSlat, IMG.livingWarm, IMG.woodWall]],
    ['C', 'Graphite', '2.8 kg/m', '15 mm', [IMG.flutedKitchen, IMG.darkSlat, IMG.office2]],
  ],
  'glazier-box': [
    ['A', 'Glacier White', '14 kg/m²', '8 mm', [IMG.tiles, IMG.bathroom, IMG.marbleBath]],
    ['B', 'Calacatta', '16 kg/m²', '9 mm', [IMG.marbleBath, IMG.bathroom, IMG.tiles]],
    ['C', 'Soft Grey', '14 kg/m²', '8 mm', [IMG.bathroom, IMG.tiles, IMG.greyPlaster]],
  ],
  'natura-rock': [
    ['A', 'Terracotta', '22 kg/m²', '20 mm', [IMG.redBrick, IMG.cafe, IMG.restaurant]],
    ['B', 'Basalt Black', '24 kg/m²', '25 mm', [IMG.blackTexture, IMG.darkWall, IMG.darkOffice]],
    ['C', 'Slate Grey', '23 kg/m²', '22 mm', [IMG.darkBrick, IMG.concrete, IMG.office]],
  ],
  'flexo-rock': [
    ['A', 'Sandstone', '1.8 kg/m²', '2 mm', [IMG.whitePlaster, IMG.villaExterior2, IMG.greyPlaster]],
    ['B', 'Silver Slate', '2.0 kg/m²', '2 mm', [IMG.greyPlaster, IMG.concrete, IMG.villaExterior]],
    ['C', 'Cloud White', '1.8 kg/m²', '2 mm', [IMG.whiteBrick, IMG.whitePlaster, IMG.livingBright]],
  ],
}

const NEW_PRODUCTS = new Set(['polyrock-a', 'hpl-bendable-a', 'easy-roster-b', 'natura-rock-b', 'flexo-rock-a'])
// the first two (by sort order) are shown on Home
const PICKS = new Set(['natura-rock-a', 'flexo-rock-c'])

export const products = categories.flatMap((cat, ci) =>
  VARIANTS[cat.slug].map(([type, color, weight, thickness, photos], vi) => {
    const slug = `${cat.slug}-${type.toLowerCase()}`
    return {
      slug,
      name: cat.name,
      typeLabel: type,
      category: cat.slug,
      description: [
        `${cat.name} Type ${type} in ${color}. ${cat.description}`,
        'Suitable for hotel lobbies, restaurants, villas and residential feature walls. Samples are available at our showroom.',
      ],
      gallery: photos.map((url, i) => img(url, `${cat.name} Type ${type} — photo ${i + 1}`)),
      specs: {
        ...SPEC[cat.slug],
        color,
        weight,
        type: `Type ${type}`,
        thickness,
      },
      isNew: NEW_PRODUCTS.has(slug),
      isDesignersPick: PICKS.has(slug),
      order: ci * 10 + vi,
    }
  }),
)

// related products: the other types in the same category
for (const p of products) {
  p.relatedProducts = products.filter((o) => o.category === p.category && o.slug !== p.slug).map((o) => o.slug)
}

export const locations = [
  {slug: 'bali', name: 'Bali', order: 0},
  {slug: 'jakarta', name: 'Jakarta', order: 1},
  {slug: 'singapore', name: 'Singapore', order: 2},
]

export const projects = [
  {
    slug: 'azure-cliff-resort',
    name: 'Azure Cliff Resort',
    location: 'bali',
    date: '2025-08-14',
    status: 'finished',
    projectTypes: ['Hospitality', 'Dining'],
    workingArea: 1250,
    areasCovered: 7,
    workingHours: 1440,
    gallery: [IMG.resortPool, IMG.hotelRoom, IMG.infinityPool, IMG.bedroom],
    productsUsed: ['polyrock-a', 'textured-paper-a', 'easy-roster-b'],
    showOnHome: true,
  },
  {
    slug: 'canggu-dining-house',
    name: 'Canggu Dining House',
    location: 'bali',
    date: '2025-03-02',
    status: 'finished',
    projectTypes: ['Dining'],
    workingArea: 420,
    areasCovered: 3,
    workingHours: 520,
    gallery: [IMG.cafe, IMG.restaurant, IMG.dining],
    productsUsed: ['natura-rock-a', 'easy-roster-a'],
    showOnHome: true,
  },
  {
    slug: 'uluwatu-private-villa',
    name: 'Uluwatu Private Villa',
    location: 'bali',
    date: '2026-06-20',
    status: 'ongoing',
    projectTypes: ['Residential'],
    workingArea: 680,
    areasCovered: 3,
    workingHours: 380,
    gallery: [IMG.villaNight, IMG.villaGlass, IMG.livingCalm],
    productsUsed: ['hpl-bendable-c', 'flexo-rock-a', 'glazier-box-b'],
    showOnHome: false,
  },
  {
    slug: 'menteng-grand-hotel',
    name: 'Menteng Grand Hotel',
    location: 'jakarta',
    date: '2025-11-05',
    status: 'finished',
    projectTypes: ['Hospitality'],
    workingArea: 2100,
    areasCovered: 13,
    workingHours: 2600,
    gallery: [IMG.hotelNight, IMG.bedroom, IMG.hotelRoom, IMG.marbleBath],
    productsUsed: ['polyrock-b', 'textured-paper-b', 'glazier-box-a'],
    showOnHome: true,
  },
  {
    slug: 'senopati-bistro',
    name: 'Senopati Bistro',
    location: 'jakarta',
    date: '2026-02-18',
    status: 'finished',
    projectTypes: ['Dining'],
    workingArea: 350,
    areasCovered: 3,
    workingHours: 410,
    gallery: [IMG.restaurant, IMG.restaurantTop, IMG.dining],
    productsUsed: ['natura-rock-b', 'hpl-bendable-b', 'easy-roster-c'],
    showOnHome: false,
  },
  {
    slug: 'sudirman-creative-office',
    name: 'Sudirman Creative Office',
    location: 'jakarta',
    date: '2026-09-01',
    status: 'ongoing',
    projectTypes: ['Office'],
    workingArea: 900,
    areasCovered: 4,
    workingHours: 640,
    gallery: [IMG.office2, IMG.office, IMG.darkOffice],
    productsUsed: ['easy-roster-c', 'polyrock-c', 'natura-rock-c'],
    showOnHome: false,
  },
  {
    slug: 'marina-bay-suites',
    name: 'Marina Bay Suites',
    location: 'singapore',
    date: '2025-06-22',
    status: 'finished',
    projectTypes: ['Hospitality'],
    workingArea: 1600,
    areasCovered: 10,
    workingHours: 1900,
    gallery: [IMG.hotelDusk, IMG.hotelPool, IMG.hotelRoom],
    productsUsed: ['hpl-bendable-a', 'textured-paper-c', 'glazier-box-c'],
    showOnHome: true,
  },
  {
    slug: 'tiong-bahru-kitchen',
    name: 'Tiong Bahru Kitchen',
    location: 'singapore',
    date: '2026-04-10',
    status: 'finished',
    projectTypes: ['Dining'],
    workingArea: 280,
    areasCovered: 3,
    workingHours: 300,
    gallery: [IMG.dining, IMG.cafe, IMG.flutedKitchen],
    productsUsed: ['easy-roster-a', 'flexo-rock-b'],
    showOnHome: false,
  },
  {
    slug: 'sentosa-residence',
    name: 'Sentosa Residence',
    location: 'singapore',
    date: '2026-10-03',
    status: 'ongoing',
    projectTypes: ['Residential'],
    workingArea: 740,
    areasCovered: 3,
    workingHours: 520,
    gallery: [IMG.villaExterior, IMG.livingBright, IMG.livingWarm],
    productsUsed: ['flexo-rock-c', 'polyrock-c', 'hpl-bendable-a'],
    showOnHome: true,
  },
].map((p, i) => ({
  ...p,
  description: [
    `${p.name} is a ${p.projectTypes.join(' and ').toLowerCase()} project in ${p.location[0].toUpperCase() + p.location.slice(1)}. Our team supplied and installed surface materials across ${p.workingArea} sqm and ${p.areasCovered} areas.`,
    'The design brief called for warm, tactile finishes that hold up to heavy daily use. (Sample project description.)',
  ],
  gallery: p.gallery.map((url, gi) => img(url, `${p.name} — photo ${gi + 1}`)),
  order: i,
}))

export const partners = ['Arcadia Studio', 'Linea Hotels', 'Nusa Group', 'Kayu & Co', 'Meridian Build', 'Solace Interiors'].map(
  (name, i) => ({slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, url: 'https://example.com', order: i}),
)

export const homePage = {
  heroTitle: 'Your Personal\nOasis Await',
  heroImage: img(IMG.hotelNight, 'Hotel facade lit at night'),
  // Mixkit "Aerial view of the glass corporate buildings of a big city" (free license). The live site
  // uses a silent 12 s 1080p loop of its second half.
  heroVideo: 'https://assets.mixkit.co/videos/49845/49845-720.mp4',
  heroMusic: 'https://assets.mixkit.co/music/657/657.mp3', // Mixkit "Skyline" (free license)
  heroButtonLabel: 'Get Started',
  heroButtonLink: '#spaces',
  projectsTitle: 'Spaces We’ve Shaped',
  projectsText: 'A curated selection of our work, crafted for spaces where exceptional design meets timeless elegance.',
  partnersTitle: 'Our Valued Partners',
  whatsNewTitle: 'Explore What’s New',
  whatsNewText: 'Explore the latest materials and finishes, chosen for their distinctive textures, enduring quality, and refined appeal.',
  designersPickTitle: 'Designer’s Pick',
  designersPickText: 'Explore our handpicked selection of distinctive materials and refined finishes for exceptional spaces.',
}

export const projectsPage = {
  title: 'Spaces We’ve Shaped',
  text: 'A curated selection of our work, crafted for spaces where exceptional design meets timeless elegance.',
}

export const aboutPage = {
  heroTitle: 'Know Us More',
  heroText:
    'Bellaquattro is a concept showroom for high-end architectural materials, dedicated to transforming spaces with a blend of luxury, innovation and sustainability. We curate materials that meet the aesthetic and functional needs of residential and commercial projects, and give designers, architects and homeowners the tools to bring their vision to life.',
  heroImage: img(IMG.darkWall, 'Dark textured interior wall'),
  stats: [
    {value: '10+', label: 'Years of Experience'},
    {value: '300+', label: 'Satisfied Customers'},
    {value: '120+', label: 'Projects Completed'},
  ],
  featureImage: img(IMG.flutedKitchen, 'Kitchen with fluted wall panels'),
  reasonsTitle: 'The Reason Clients Choose Us',
  // designer's revision: a longer text so the column beside the four reasons looks full
  reasonsText:
    'Bellaquattro is a premier provider of high-end architectural materials, dedicated to transforming spaces with a blend of luxury, innovation, and sustainability. Since our inception, we have been at the forefront of delivering cutting-edge materials that meet the aesthetic and functional needs of both residential and commercial projects. Our range of products is carefully curated to offer designers, architects, and homeowners the tools they need to create unique environments that reflect their vision and style.',
  reasons: [
    {title: 'Unmatched Product Quality', text: 'Every collection is tested for humidity, UV and daily wear in tropical climates.'},
    {title: 'Innovative Solutions', text: 'Flexible veneers and bendable laminates make curved and complex surfaces possible.'},
    {title: 'Sustainability', text: 'Lightweight materials reduce structural load, transport emissions and waste on site.'},
    {title: 'Customized Design', text: 'Every project has its own needs, so we help tailor colour, texture and layout.'},
  ],
  serviceTitle: 'Our Certified Product Installation Service',
  serviceText: 'From surface preparation to the final finish, our trained installers handle every step.',
  services: [
    {title: 'Fully Licensed', text: 'Professional and licensed installation services you can trust.', image: img(IMG.marbleBath, 'Finished marble wall')},
    {title: 'Product Guarantee', text: 'Added assurance with product guarantees for greater confidence.', image: img(IMG.office, 'Project office')},
    {title: 'Stress-Free Experience', text: 'From product selection to installation, we handle it all.', image: img(IMG.livingWarm, 'Warm living room')},
    {title: 'After-Sales Support', text: 'Dedicated support whenever you need assistance.', image: img(IMG.office2, 'Bright studio')},
  ],
}

export const contactPage = {
  mapTitle: 'See Us Directly',
  title: 'Connect with Us for Your Next Projects',
  intro:
    'Tell us about your space, timeline and the look you are after. Our team will recommend materials, prepare samples and estimate installation.',
  image: img(IMG.villaNight, 'Modern building facade at dusk'),
  successMessage: 'Thank you! This is a demo form on a concept site, so no message was sent.',
}
