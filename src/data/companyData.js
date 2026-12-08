export const COMPANY = {
  name: 'ASHOKA POWER LOOMS',
  displayName: 'Ashoka Power Looms',
  tagline: 'Manufacturers of Quality Power Looms.',
  gstin: '33HKCPS9139B1Z2',
  logoSvg: '/images/ashoka-power-looms-logo.svg',
  logoPng: '/images/ashoka-power-looms-logo.png',
  heroFactoryWebp: '/images/ashoka-manufacturing-floor.webp',
  heroFactoryFallback: '/images/ashoka-manufacturing-floor.png',
  buildingWebp: '/images/ashoka-plant-building.webp',
  buildingFallback: '/images/ashoka-contact-building.png',
  powerLoomWebp: '/images/looms/loom-1x2.webp',
  powerLoomFallback: '/images/looms/loom-1x2.png',
  addressLines: [
    '4/118-1, Pethampatti,',
    'Murungapatti (Po.),',
    'Sivathapuram (Via),',
    'Salem District – 636307,',
    'Tamil Nadu, India.',
  ],
  mapsDestination:
    'Ashoka Power Looms, 4/118-1, Pethampatti, Murungapatti, Sivathapuram, Salem, Tamil Nadu 636307, India',
  inHouseStatement:
    'Zero outsourcing, 100% in-house manufacturing—every frame and component is laser-cut, drilled, and CNC-turned right at our own plant before final assembly.',
};

export const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  COMPANY.mapsDestination
)}&travelmode=driving`;

export const GOOGLE_MAPS_VIEW_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.mapsDestination
)}`;

export const CONTACTS = [
  {
    id: 'selvam',
    name: 'C. Selvam',
    phoneDisplay: '63806 29867',
    phoneDigits: '916380629867',
    telHref: 'tel:+916380629867',
    whatsappHref: 'https://wa.me/916380629867',
    gpayDisplay: '98650 88529',
    gpayTelHref: 'tel:+919865088529',
  },
  {
    id: 'raja',
    name: 'C. Raja',
    phoneDisplay: '63809 87431',
    phoneDigits: '916380987431',
    telHref: 'tel:+916380987431',
    whatsappHref: 'https://wa.me/916380987431',
    gpayDisplay: '98650 46214',
    gpayTelHref: 'tel:+919865046214',
  },
];

export const PRODUCTS = [
  {
    id: 'rapier-looms',
    code: '01',
    name: 'Rapier Looms',
    specLabel: 'Available Sizes',
    specValue: '150 cm to 300 cm Width',
    image: '/images/looms/loom-2x2.webp',
    fallbackImage: '/images/looms/loom-2x2.png',
    width: 800,
    height: 608,
    imageAlt:
      'Ashoka Power Looms Rapier Loom complete weaving setup (150 cm to 300 cm Width)',
    descriptions: [
      'Built exclusively using genuine, branded spares and precision-machined parts for smooth, high-speed, and vibration-free operation.',
      'No need to source loom accessories separately - we provide a complete weaving setup including all essential parts and fittings under one roof.',
    ],
    highlights: [
      'Genuine, branded spares and precision-machined parts',
      'Smooth, high-speed, and vibration-free operation',
      'Complete weaving setup with essential parts and fittings under one roof',
    ],
  },
  {
    id: 'electronic-jacquard',
    code: '02',
    name: 'Electronic Jacquard',
    specLabel: 'Available Hooks',
    specValue: '960, 1280, 1536, up to 5,120 Hooks',
    image: '/images/looms/loom-4x4-pick-pick.webp',
    fallbackImage: '/images/looms/loom-4x4-pick-pick.png',
    width: 800,
    height: 608,
    imageAlt:
      'Ashoka Power Looms High-Speed Cam Drive Electronic Jacquard machine with ASHOKA branded modules',
    descriptions: [
      'High-Speed Cam Drive Machine, Precision-engineered for smooth, vibration-free high-speed weaving.',
      "Built with our own 'ASHOKA' branded modules for reliable performance and easy service.",
    ],
    highlights: [
      'High-Speed Cam Drive Machine',
      'Precision-engineered for smooth, vibration-free high-speed weaving',
      "Built with our own 'ASHOKA' branded modules for reliable performance and easy service",
    ],
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', type: 'section', target: 'home', path: '/' },
  { id: 'about', label: 'About Us', type: 'section', target: 'about', path: '/#about' },
  { id: 'products', label: 'Products', type: 'section', target: 'products', path: '/#products' },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    type: 'section',
    target: 'manufacturing',
    path: '/#manufacturing',
  },
  { id: 'career', label: 'Career', type: 'route', target: '/career', path: '/career' },
  { id: 'contact', label: 'Contact Us', type: 'section', target: 'contact', path: '/#contact' },
];
