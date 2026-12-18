/**
 * Ravi Electricals - Wholesale & Retail Product Catalog Data
 *
 * HOW TO SWAP IN OFFICIAL BRAND LOGOS:
 * Drop your logo files into `assets/images/brands/` matching the filenames below
 * (or update the path in `BRAND_LOGOS` if using `.png` instead of `.svg`).
 *
 * HOW TO ADD REAL PRODUCT PHOTOS LATER:
 * 1. Save your product image inside `assets/images/products/` (e.g., `assets/images/products/led-flood-light.jpg`).
 * 2. Set the `image` property on that item to `'assets/images/products/led-flood-light.jpg'`.
 *    When `image` is empty (`''`), the UI automatically displays a crisp SVG category emblem.
 */

const BRAND_LOGOS = {
  'Philips': 'assets/images/brands/philips.webp',
  'Orange': 'assets/images/brands/orange.webp',
  'Sturlite': 'assets/images/brands/sturlite.webp',
  'Wipro' : 'assets/images/brands/wipro.webp',
  'Crompton': 'assets/images/brands/crompton.webp',
  'Polar': 'assets/images/brands/polar.webp',
  'Anchor': 'assets/images/brands/anchor.webp',
  'Atomberg': 'assets/images/brands/atomberg.webp',
  'Surya Gold': 'assets/images/brands/surya-gold.webp',
  'Almonard' : 'assets/images/brands/almonard.webp',
  'Orient' : 'assets/images/brands/orient.webp',
  'Panasonic': 'assets/images/brands/panasonic.webp',
  'Finolex': 'assets/images/brands/finolex.webp',
  'Polycab': 'assets/images/brands/polycab.webp',
  'RR Kabel': 'assets/images/brands/rr-kabel.webp',
  'Goldmedal': 'assets/images/brands/goldmedal.webp',
  'V-Guard': 'assets/images/brands/v-guard.webp',
  'Sudhakar': 'assets/images/brands/sudhakar.webp',
  'Vasavi': 'assets/images/brands/vasavi.webp',
  'Star Gold': 'assets/images/brands/star-gold.webp',
  
  'Legrand' : 'assets/images/brands/legrand.webp',
  'Havells' : 'assets/images/brands/havells.webp',

  'Koncept' : 'assets/images/brands/koncept.webp',
  'Akari' : 'assets/images/brands/akari.webp',
  'Evereday' : 'assets/images/brands/evereday.webp',
  'Duracell' : 'assets/images/brands/duracell.webp',
  'Nippo' : 'assets/images/brands/nippo.webp',
  'Prestige' : 'assets/images/brands/prestige.webp',
  'Preethi' : 'assets/images/brands/preethi.webp'
  
};

const PRODUCT_CATEGORIES = [
  {
    id: 'led-lights',
    name: 'LED Lights',
    shortLabel: 'LED Lights',
    brandList: ['Philips', 'Orange', 'Sturlite', 'Crompton', 'Panasonic','Wipro'],
    description: 'Indoor, outdoor, commercial, and architectural LED lighting solutions.'
  },
  {
    id: 'wires',
    name: 'Wires',
    shortLabel: 'Wires',
    brandList: ['Finolex', 'Polycab', 'RR Kabel', 'Goldmedal', 'V-Guard'],
    description: 'ISI-certified flame-retardant housing, underground, and solar DC cables.'
  },
  {
    id: 'pvc-pipes',
    name: 'PVC Pipes',
    shortLabel: 'PVC Pipes',
    brandList: ['Sudhakar', 'Goldmedal','Vasavi', 'Star Gold'],
    description: 'Heavy & medium gauge electrical conduit pipes, bends, and fittings.'
  },
  {
    id: 'fans',
    name: 'Fans',
    shortLabel: 'Fans',
    brandList: ['Crompton', 'Orient','Polar', 'Anchor', 'Atomberg', 'Surya Gold'],
    description: 'High-speed, decorative, BLDC energy-saving fans, commercial ventilators, and exhaust fans.'
  },
  {
    id: 'decoration-lightings',
    name: 'Decoration Lightings',
    shortLabel: 'Decoration Lightings',
    brandList: ['Wholesale Grade', 'Commercial Grade', 'Event & Festival Decor'],
    description: 'Festival, event, wedding, and architectural decorative lighting.'
  },
  {
    id: 'housing-essentials',
    name: 'All Housing Electrical Essentials',
    shortLabel: 'Housing Essentials',
    brandList: ['Akari','Evereday','Duracell','Nippo','Multi-Brand Genuine'],
    description: 'Everyday domestic appliances, protective accessories, and home electricals.'
  },
  {
    id: 'switches-accessories',
    name: 'Switches & Accessories',
    shortLabel: 'Switches & Accessories',
    brandList: ['Legrand','Goldmedal','Anchor','Koncept'],
    description: 'Modular switches, circuit protection MCBs, changeovers, and distribution boards for homes and commercial projects.'
  }
];

const PRODUCTS = [
  // 1. LED Lights
  {
    id: 'led-flood-lights',
    name: 'LED Flood Lights',
    category: 'LED Lights',
    shortSpec: '50W – 200W IP66 weatherproof outdoor luminaires for warehouses, grounds, and commercial facades.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Philips', 'Orange', 'Sturlite', 'Crompton', 'Panasonic'],
    image: 'assets/images/products/led-flood-lights.webp'
  },
  {
    id: 'led-street-lights',
    name: 'LED Street Lights',
    category: 'LED Lights',
    shortSpec: '30W – 150W high-lumen roadway & campus fixtures with built-in surge protection and die-cast housing.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Philips', 'Crompton', 'Sturlite', 'Orange'],
    image: 'assets/images/products/led-street-lights.webp'
  },
  {
    id: 'led-wall-ceiling-lights',
    name: 'LED Wall & Ceiling Lights',
    category: 'LED Lights',
    shortSpec: 'Slim recessed panels, COB spotlights, surface downlights, and decorative wall sconces in 3000K–6500K.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Wipro', 'Philips', 'Sturlite', 'Crompton','Panasonic'],
    image: 'assets/images/products/led-wall-ceiling-lights.webp'
  },
  {
    id: 'led-tube-lights',
    name: 'LED Tube Lights & Battens',
    category: 'LED Lights',
    shortSpec: '20W – 40W flicker-free 4ft LED battens and T8 retrofit tubes for homes, shops, and offices.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Philips', 'Crompton', 'Sturlite', 'Panasonic'],
    image: 'assets/images/products/led-tube-lights.webp'
  },

  // 2. Wires
  {
    id: 'wires-housing-commercial',
    name: 'Housing & Commercial FR/FRLS Wires',
    category: 'Wires',
    shortSpec: '99.97% pure electrolytic copper 1.0 to 6.0 sq.mm coils with flame-retardant low-smoke insulation.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Finolex', 'Polycab', 'RR Kabel', 'Goldmedal', 'V-Guard'],
    image: 'assets/images/products/wires-housing-commercial.webp'
  },
  {
    id: 'wires-underground',
    name: 'Underground Armoured Cables',
    category: 'Wires',
    shortSpec: 'Heavy-duty multi-core PVC & XLPE insulated armoured cables engineered for sub-mains and outdoor trenching.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Finolex', 'Polycab', 'RR Kabel', 'Goldmedal'],
    image: 'assets/images/products/wires-underground.webp'
  },
  {
    id: 'wires-solar',
    name: 'Solar Panel DC Wires',
    category: 'Wires',
    shortSpec: 'UV-stabilized, electron-beam cross-linked tinned copper 4 sq.mm & 6 sq.mm DC cables for rooftop solar arrays.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Finolex','Polycab'],
    image: 'assets/images/products/wires-solar.webp'
  },

  // 3. PVC Pipes
  {
    id: 'pvc-conduit-pipes',
    name: 'Electrical Conduit PVC Pipes (Heavy & Medium)',
    category: 'PVC Pipes',
    shortSpec: 'ISI-marked high-impact FRLS rigid PVC conduit pipes (19mm – 50mm) for concealed slab and wall wiring.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Sudhakar', 'Vasavi', 'Goldmedal', 'Star Gold'],
    image: 'assets/images/products/pvc-conduit-pipes.webp'
  },
  {
    id: 'pvc-fittings-accessories',
    name: 'PVC Conduit Bends, Junction Boxes & Fittings',
    category: 'PVC Pipes',
    shortSpec: 'Complete range of long bends, circular deep boxes, couplers, saddles, and fan boxes in heavy & medium gauges.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Sudhakar', 'Vasavi', 'Star Gold'],
    image: 'assets/images/products/pvc-fittings-accessories.webp'
  },

  // 4. Fans (including Exhaust Fans moved from Housing Essentials)
  {
    id: 'fans-high-speed',
    name: 'High-Speed Ceiling Fans',
    category: 'Fans',
    shortSpec: '600mm, 1200mm & 1400mm high-RPM copper-wound motors with double ball bearings for maximum air delivery.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Crompton', 'Orient', 'Polar', 'Havells', 'Anchor'],
    image: 'assets/images/products/fans-high-speed.webp'
  },
  {
    id: 'fans-bldc',
    name: 'BLDC Energy-Saving Ceiling Fans',
    category: 'Fans',
    shortSpec: '28W – 35W Brushless BLDC motor fans with remote control, delivering up to 65% electricity savings.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Atomberg', 'Crompton', 'Surya Gold', 'Havells', 'Orient'],
    image: 'assets/images/products/fans-bldc.webp'
  },
  {
    id: 'fans-decorative',
    name: 'Decorative Designer Ceiling Fans',
    category: 'Fans',
    shortSpec: 'Premium metallic-finish blades, silent operation, and anti-dust coatings tailored for living rooms and showrooms.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Crompton', 'Orient', 'Polar'],
    image: 'assets/images/products/fans-decorative.webp'
  },
  {
    id: 'fans-commercial-ventilators',
    name: 'Commercial Ventilators',
    category: 'Fans',
    shortSpec: 'Industrial-grade heavy-duty air circulators and louvers engineered for halls, godowns, and workshops.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Crompton', 'Almonard','Surya Gold'],
    image: 'assets/images/products/commercial-ventilators.webp'
  },
  {
    id: 'fans-exhaust',
    name: 'Exhaust Fans (Domestic & Commercial)',
    category: 'Fans',
    shortSpec: 'Compact ABS bathroom exhaust and heavy-duty metal kitchen/commercial exhaust fans (150mm – 450mm).',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Crompton', 'Polar', 'Anchor', 'Surya Gold'],
    image: 'assets/images/products/fans-exhaust.webp'
  },

  // 5. Decoration Lightings
  {
    id: 'decor-serial-lights',
    name: 'Commercial Serial & String Lights',
    category: 'Decoration Lightings',
    shortSpec: 'Heavy-gauge copper serial lights in warm white, cool white, and RGB pixel patterns for festivals and events.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Wholesale Grade', 'Commercial Grade', 'Event & Festival Decor'],
    image: 'assets/images/products/decor-serial-lights.webp'
  },
  {
    id: 'decor-rope-lights',
    name: 'Waterproof LED Rope Lights',
    category: 'Decoration Lightings',
    shortSpec: 'Flexible 50,100 -meter rolls and cut-to-length high-brightness SMD rope lights for ceiling coves, facades, and signage.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Wholesale Grade', 'Commercial Grade', 'Architectural Decor'],
    image: 'assets/images/products/decor-rope-lights.webp'
  },
  {
    id: 'decor-parken-lights',
    name: 'LED Parken (PAR Can) Architectural Lights',
    category: 'Decoration Lightings',
    shortSpec: 'High-output RGBW & warm-amber PAR can uplighters for function halls, mandapams, and building exteriors.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Wholesale Grade', 'Commercial Grade', 'Stage & Facade Lighting'],
    image: 'assets/images/products/decor-parken-lights.webp'
  },

  // 6. All Housing Electrical Essentials
  {
    id: 'essentials-night-lamps-extension',
    name: 'Night Lamps & Extension Boards',
    category: 'All Housing Electrical Essentials',
    shortSpec: 'Heavy-duty surge-protected multi-socket power strips with master switches and low-watt LED plug-in night lamps.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Goldmedal','Koncept', 'Multi-Brand Genuine',],
    image: 'assets/images/products/essentials-night-lamps-extension.webp'
  },
  {
    id: 'essentials-mosquito-repelling',
    name: 'Mosquito Repelling Equipment',
    category: 'All Housing Electrical Essentials',
    shortSpec: 'Electric UV mosquito killer lamps, rechargeable swatter bats, and plug-in vaporizer units for homes and shops.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Akari', 'Evereday', 'Nippo', 'Multi-Brand Genuine', 'Retail & Wholesale Stock'],
    image: 'assets/images/products/essentials-mosquito-repelling.webp'
  },
  {
    id: 'essentials-water-heaters',
    name: 'Instant & Storage Water Heaters',
    category: 'All Housing Electrical Essentials',
    shortSpec: '3L instant and 10L–25L shockproof storage geysers with heavy copper heating elements and thermal cut-off.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Crompton','Orient','V-Guard','Havells','Multi-Brand Genuine', 'Retail & Wholesale Stock'],
    image: 'assets/images/products/essentials-water-heaters.webp'
  },
  {
    id: 'essentials-mixer-grinders',
    name: 'Mixer Grinders',
    category: 'All Housing Electrical Essentials',
    shortSpec: '750W+ copper-motor mixer grinders with stainless steel jars and overload protection built for daily reliability.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Crompton','Preethi','Prestige', 'Multi-Brand Genuine', 'Retail & Wholesale Stock'],
    image: 'assets/images/products/essentials-mixer-grinders.webp'
  },

  // 7. Switches & Accessories
  {
    id: 'switches-modular',
    name: 'Modular Switches',
    category: 'Switches & Accessories',
    shortSpec: 'Sleek, flame-retardant polycarbonate modular switches, sockets, regulators, and designer cover plates.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Goldmedal','Legrand','Anchor','Koncept'],
    image: 'assets/images/products/modular-switches.webp'
  },
  {
    id: 'switches-mcbs-changeovers',
    name: 'MCBs & Changeovers',
    category: 'Switches & Accessories',
    shortSpec: 'ISI-certified single & multi-pole MCBs, isolators, RCCBs, and heavy-duty changeover switches for overload protection.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Legrand', 'Goldmedal', 'Koncept'],
    image: 'assets/images/products/mcb.webp'
  },
  {
    id: 'switches-mcb-dbs',
    name: 'MCB DBs',
    category: 'Switches & Accessories',
    shortSpec: 'Powder-coated SPN & TPN double-door MCB distribution boxes engineered for safe residential and commercial circuits.',
    highlightTag: 'Available in Wholesale & Retail',
    brands: ['Legrand','Goldmedal'],
    image: 'assets/images/products/spn-tpn.webp'
  }
];
