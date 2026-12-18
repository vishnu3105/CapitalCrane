export type CranePresetId =
  | 'eot-double'
  | 'eot-single'
  | 'gantry'
  | 'jib'
  | 'underslung'
  | 'monorail'
  | 'hoist'
  | 'lcs';

export interface ProductSpec {
  id: CranePresetId;
  code: string;
  name: string;
  category: string;
  capacity: string;
  span: string;
  standard: string;
  tagline: string;
  description: string;
  highlights: string[];
  photo: string;
}

export interface ServiceItem {
  code: string;
  title: string;
  metric: string;
  description: string;
  bullets: string[];
}

export interface PartnerItem {
  name: string;
  origin: string;
  specialty: string;
  description: string;
  accent: string;
  logo: string;
  photo: string;
}

export interface CatalogueItem {
  id: string;
  title: string;
  publisher: string;
  pages: string;
  summary: string;
  highlights: string[];
  pdfUrl?: string;
}

export interface BlogPost {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string;
}

export const CAREER_INFO = {
  heading: 'Join Us!',
  intro:
    'Capital Cranes® is looking for energetic & enthusiastic Service Engineers for our locations in:',
  locations: ['Chennai', 'Bangalore', 'Delhi', 'Mumbai', 'Hyderabad', 'Sricity'],
};

export const COMPANY_INFO = {
  brand: 'Capital Cranes®',
  legalName: 'Capital Technical Services',
  tagline: 'Your Trusted Partner — Limitless Possibilities',
  certification: 'ISO 9001 Certified Manufacturer',
  foundedNote: 'Established 2019 · 20+ Years Collective Engineering Expertise',
  clientCount: '200+ Industrial Clients',
  regions: 'Chennai · South India · Pan-India · MENA',
  aboutIntro:
    "We're your trusted partner for premium industrial cranes and material handling solutions. With a strong focus on exceptional sales and service, we deliver innovative equipment that meets your unique needs.",
  hours: 'Mon – Sat: 09:00 AM – 06:00 PM · Sunday: Closed',
  phones: {
    sales: '+91 80 12 03 03 03',
    salesRaw: '+918012030303',
    service: '+91 99526 93693',
    serviceRaw: '+919952693693',
  },
  emails: {
    sales: 'sales@capitalcranes.in',
    support: 'support@capitalcranes.in',
    design: 'design@capitalcranes.in',
  },
  units: [
    {
      name: 'Manufacturing Unit I',
      city: 'Amarambedu, Chennai',
      coords: '13.0012° N · 79.9612° E',
      address:
        'Plot No #82, Parvathi Nagar Extn.-1, Kundrathur – Sriperumbudur High Road, Amarambedu, Chennai – 600 069, India',
    },
    {
      name: 'Manufacturing Unit II',
      city: 'Vayalur, Tamil Nadu',
      coords: '13.2140° N · 80.3281° E',
      address:
        'Shed No #1, S.N 254, 2-13, Vayalur Road, Vayalur, Tamil Nadu – 602 105, India',
    },
  ],
};

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Our Promise',
    points: [
      'Uncompromising quality and precision',
      'Reliable and efficient operation',
      'Deep experience and expertise to ensure your success',
    ],
  },
  {
    index: '02',
    title: 'Our Support',
    points: [
      '24/7 breakdown assistance',
      'Comprehensive service agreements',
      'Upgrades and replacements',
      'Expert modernization services to enhance safety, productivity, and equipment lifespan',
    ],
  },
  {
    index: '03',
    title: 'Our Commitment',
    body: "We're dedicated to delivering lasting performance and exceptional after-sales service. At Capital Cranes®, we assure quality in every product and strive to exceed industry benchmarks.",
  },
];

export const PRODUCTS: ProductSpec[] = [
  {
    id: 'eot-double',
    code: 'CC-EOT-DG',
    name: 'Double Girder EOT Cranes',
    category: 'Overhead Bridge Systems',
    capacity: 'Up to 100+ Tonnes',
    span: 'Up to 35 Meters',
    standard: 'IS 3177 / FEM / ISO 9001',
    tagline: 'Heavy-duty twin-box girder precision for high-duty cycles.',
    description:
      'Engineered with twin fabricated box girders and top-running open winch or wire rope crab trolleys for maximum hook height, structural rigidity, and synchronized factory-wide material flow.',
    highlights: [
      'VFD stepless speed control on LT, CT & Hoist motions',
      'Integrated overload limiter & anti-collision sensors',
      'Full-length maintenance walkway & Festoon / DSL busbar',
    ],
    photo: '/assets/photos/project-p-1.webp',
  },
  {
    id: 'eot-single',
    code: 'CC-EOT-SG',
    name: 'Single Girder EOT Cranes',
    category: 'Overhead Bridge Systems',
    capacity: '0.5 T – 20 Tonnes',
    span: 'Up to 25 Meters',
    standard: 'IS 3177 / DIN',
    tagline: 'Optimal dead-weight-to-capacity ratio for industrial bays.',
    description:
      'Compact single box or rolled I-beam bridge paired with underslung Capital Maroon wire-rope or KITO chain hoists, reducing building column loads while maximizing floor coverage.',
    highlights: [
      'Low-headroom hoist profile maximizes vertical lift',
      'Soft-start geared motors eliminate load swing',
      'Radio remote + pendant dual-control ready',
    ],
    photo: '/assets/photos/project-p-2.webp',
  },
  {
    id: 'lcs',
    code: 'CC-LCS-AL',
    name: 'Light Crane Systems (LCS)',
    category: 'Modular Workstation Tracks',
    capacity: '125 kg – 2,000 kg',
    span: 'Custom Curved & Linear Grids',
    standard: 'eepos Aluminium / Modular Steel',
    tagline: 'Effortless ergonomic overhead handling along curved aluminium tracks.',
    description:
      'Modular overhead workstation crane tracks in high-strength anodized aluminium and safety-yellow steel profiles, allowing assembly lines to move loads smoothly across curved spurs and multi-bay transfer switches.',
    highlights: [
      'Feather-light manual & motorized travel along curved rails',
      'Zero-weld modular ceiling or floor-column suspension',
      'Seamless eepos & KITO electric chain hoist integration',
    ],
    photo: '/assets/photos/main-slider-image-1.webp',
  },
  {
    id: 'hoist',
    code: 'CC-WRH-01',
    name: 'Electric Wire Rope & Chain Hoists',
    category: 'Core Lifting Machinery',
    capacity: '250 kg – 50 Tonnes',
    span: 'Lift Height Up to 36 m',
    standard: 'IS 3938 / FEM 2m–4m',
    tagline: 'Signature Capital Cranes® modular drive units & KITO hoists.',
    description:
      'Precision-machined grooved rope drums, helical hardened gearboxes, fail-safe electromagnetic disc brakes, and forged alloy steel hook blocks designed for continuous industrial duty.',
    highlights: [
      'True vertical lift & dual-speed micro-inching option',
      'Upper/lower rotary gear limit switches',
      'Available in Capital Wire Rope & KITO Electric Chain configurations',
    ],
    photo: '/assets/photos/project-p-4.webp',
  },
  {
    id: 'gantry',
    code: 'CC-GNT-PF',
    name: 'Gantry & Semi-Gantry Cranes',
    category: 'Portal & Yard Lifting',
    capacity: '1 T – 80 Tonnes',
    span: 'Up to 32 Meters',
    standard: 'IS 3177 / Outdoor IP65',
    tagline: 'Self-supporting portal structures for yards and open bays.',
    description:
      'Full portal and single-leg semi-gantry cranes riding on floor-mounted rails—eliminating overhead building columns while delivering heavy-tonnage outdoor steel yard, precast, and logistics handling.',
    highlights: [
      'Rail clamps, storm anchors & anemometer wind protection',
      'Single or double girder portal geometry',
      'Weatherproof IP65 electrical enclosures & anti-skew drives',
    ],
    photo: '/assets/photos/project-p-3.webp',
  },
  {
    id: 'jib',
    code: 'CC-JIB-270',
    name: 'Pillar & Wall-Mounted Jib Cranes',
    category: 'Localized Cell Handling',
    capacity: '250 kg – 10 Tonnes',
    span: 'Radius 2 m – 8 Meters',
    standard: '360° / 270° Slewing',
    tagline: 'Dedicated localized lifting coverage right at the machine tool.',
    description:
      'Floor-mounted pillar and column-mounted wall jib cranes built for CNC loading, welding stations, and assembly cells without tying up main bay EOT cranes.',
    highlights: [
      'Manual push or motorized slewing drive',
      'Low-headroom underbraced or overbraced boom options',
      'Collector-ring continuous 360° power rotation',
    ],
    photo: '/assets/photos/project-p-5.webp',
  },
  {
    id: 'underslung',
    code: 'CC-USL-RF',
    name: 'Underslung Overhead Cranes',
    category: 'Roof-Suspended Bridges',
    capacity: '0.5 T – 10 Tonnes',
    span: 'Up to 18 Meters',
    standard: 'IS 3177 / Roof Truss Hung',
    tagline: 'Suspended directly from roof trusses where columns cannot stand.',
    description:
      'Suspended on the bottom flange of existing roof-truss runway beams with cantilevered bridge extensions to reach right up to bay walls.',
    highlights: [
      'Zero floor column footprint',
      'Articulated end-trucks absorb rail tolerance variations',
      'Latch-lock transfer capability to adjacent monorails',
    ],
    photo: '/assets/photos/project-p-6.webp',
  },
  {
    id: 'monorail',
    code: 'CC-MNR-CRV',
    name: 'Monorail Systems',
    category: 'Point-to-Point Track',
    capacity: '0.5 T – 15 Tonnes',
    span: 'Linear & Curved Circuits',
    standard: 'Custom Track Routing',
    tagline: 'Guided overhead path through paint booths, dip tanks & bays.',
    description:
      'Dedicated I-beam or enclosed-track overhead monorails with curves, turntables, and track switches tailored to sequential manufacturing lines.',
    highlights: [
      'Articulated bogie trolleys navigate tight radii smoothly',
      'Automated dispatch & station dwell programming',
      'Seamless link between indoor assembly and dispatch docks',
    ],
    photo: '/assets/photos/project-p-8.webp',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    code: '01',
    title: 'Commitment to Quality',
    summary:
      'ISO 9001-certified design and manufacturing processes ensure structural precision, fatigue endurance, and full regulatory safety compliance on every girder and hoist.',
  },
  {
    code: '02',
    title: 'Tailored for Your Industry',
    summary:
      'Custom-engineered material handling and crane automation built around your exact bay clearances, duty class, workflow sequence, and load envelope.',
  },
  {
    code: '03',
    title: 'End-to-End Lifecycle Support',
    summary:
      'Single-partner accountability from initial bay consultation and CAD structural design through in-house fabrication, erection, load testing, and ongoing service.',
  },
  {
    code: '04',
    title: 'Price-to-Performance Value',
    summary:
      'Heavy-duty reliability and global brand components delivered at competitive project economics with disciplined on-time commissioning.',
  },
  {
    code: '05',
    title: 'Emergency Ready (24/7 Support)',
    summary:
      'Rapid-response breakdown crews, genuine spares inventory, and structured Annual Service Contracts (ASC) built to keep production lines moving.',
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    name: 'KITO',
    origin: 'Japan · KITO India',
    specialty: 'Electric Chain Hoists & Manual Lifting Gear',
    description:
      'World-renowned Japanese hoisting technology integrated across Capital Cranes® light and medium duty bays for unmatched brake longevity and quiet precision.',
    accent: '#D97706',
    logo: '/assets/brand/kito.png',
    photo: '/assets/photos/kito-electric-er2-series-01.webp',
  },
  {
    name: 'eepos',
    origin: 'Germany · Modular Aluminium Systems',
    specialty: 'Lightweight Aluminium Crane Tracks & Jibs',
    description:
      'High-strength anodized aluminium rail profiles delivering feather-light ergonomic movement for automotive, EV, and precision assembly lines.',
    accent: '#0284C7',
    logo: '/assets/brand/eep.png',
    photo: '/assets/photos/eepos-01.jpg',
  },
  {
    name: 'Gunnebo',
    origin: 'Sweden · Lifting & Rigging',
    specialty: 'Grade 100 Forged Shackles, Hooks & Rigging',
    description:
      'Certified high-tensile lifting components, master links, and below-the-hook hardware engineered for extreme safety margins.',
    accent: '#6E142C',
    logo: '/assets/brand/gunnebo.png',
    photo: '/assets/photos/gunnebo-Lifiting-01.webp',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    code: 'SRV-01',
    title: '24/7 Emergency Breakdown Support',
    metric: 'Rapid Field Dispatch',
    description:
      'Round-the-clock diagnostic troubleshooting and mechanical/electrical repair by certified crane technicians backed by ready spare parts.',
    bullets: [
      'Direct hotline +91 99526 93693',
      'VFD, contactor, brake & limit-switch diagnostics',
      'Minimal unplanned line stoppage',
    ],
  },
  {
    code: 'SRV-02',
    title: 'Annual Service Contracts (ASC)',
    metric: 'Preventive Health Checkups',
    description:
      'Scheduled preventive maintenance programs—lubrication, wire-rope & brake wear inspections, rail alignment checks, and detailed Crane Health Checkup reports.',
    bullets: [
      'Quarterly & monthly compliance checklists',
      'Extends hoist & gearbox operational life',
      'Prevents costly emergency downtime',
    ],
  },
  {
    code: 'SRV-03',
    title: 'Crane Retrofitting & Modernization',
    metric: 'Upgrade Without Full Capex',
    description:
      'Revitalize aging cranes with modern VFD drives, PLC panels, wireless radio remotes, overload limiters, and laser anti-collision systems.',
    bullets: [
      'Precision micro-speed positioning upgrades',
      'Panel rewiring & festoon busbar replacement',
      'Boosts safety and throughput on existing girders',
    ],
  },
  {
    code: 'SRV-04',
    title: 'Hoist Replacement & Specialized Hoists',
    metric: 'Zero-Gap Drop-In Upgrades',
    description:
      'Fast replacement of worn hoists on existing bridges with Capital Wire Rope Hoists or KITO Electric Chain Hoists engineered for cleanroom or hazardous bays.',
    bullets: [
      'Low-headroom & explosion-proof options',
      'Structural girder inspection prior to mount',
      'Minimal bay disruption during swap',
    ],
  },
  {
    code: 'SRV-05',
    title: 'Certified Load Testing',
    metric: '125% Proof-Load Verification',
    description:
      'Authorized static and dynamic proof-load testing with calibrated load cells, deflection measurement, and statutory compliance certification.',
    bullets: [
      'Girder camber & deflection verification',
      'Brake slip & overload cutoff calibration',
      'Audit-ready statutory test certificates',
    ],
  },
  {
    code: 'SRV-06',
    title: 'Crane Automation & Tandem Lifting',
    metric: 'Dual-Crane Sync Control',
    description:
      'Synchronized multi-hoist tandem lifting systems and PLC-automated crane cycles for oversized turbines, dies, and high-throughput manufacturing lines.',
    bullets: [
      'Closed-loop encoder load & height sync',
      'Automated pick-and-place bay positioning',
      'Real-time telemetry & safety interlocks',
    ],
  },
  {
    code: 'SRV-07',
    title: 'Installation & On-Site Commissioning',
    metric: 'Turnkey Erection',
    description:
      'End-to-end mechanical erection, runway rail alignment, DSL busbar installation, and site-managed commissioning by certified field teams.',
    bullets: [
      'Laser-checked runway span & elevation',
      'Zero-disruption bay scheduling',
      'Operator handover & safety briefing',
    ],
  },
  {
    code: 'SRV-08',
    title: 'Genuine Spares & Inventory Support',
    metric: 'All Major Crane Makes',
    description:
      'Ready-to-dispatch inventory of wire ropes, brake coils, contactors, festoon trolleys, pendants, and KITO/eepos/Gunnebo spares.',
    bullets: [
      'OEM-spec mechanical & electrical spares',
      'Support for Capital & third-party cranes',
      'Same-day Chennai dispatch readiness',
    ],
  },
];

export const CATALOGUES: CatalogueItem[] = [
  {
    id: 'cat-capital',
    title: 'Capital Cranes® General Engineering Catalogue',
    publisher: 'Capital Technical Services',
    pages: '44 Pages · Technical Specs & GA Drawings',
    summary:
      'Complete engineering reference covering Single & Double Girder EOT Cranes, Gantry/Semi-Gantry Cranes, Jib Cranes, Underslung Systems, and Capital Wire Rope Hoists.',
    highlights: [
      'Span vs. Headroom clearance tables (0.5T to 100T)',
      'IS 3177 / FEM duty group selection matrix',
      'Standard wheel load & runway beam guidelines',
    ],
  },
  {
    id: 'cat-kito',
    title: 'KITO Industrial Hoists General Catalogue',
    publisher: 'KITO Corporation / KITO India',
    pages: '68 Pages · Electric & Manual Hoists',
    summary:
      'Full specification sheets for ER2 / EQ electric chain hoists, RY wire rope hoists, lever blocks, and motorized trolleys.',
    highlights: [
      '2-Speed Inverter (VFD) standard performance curves',
      'Thermal overload & friction clutch safety data',
      'Hook dimensions & suspension clearances',
    ],
    pdfUrl: '/pdf/KITO-General-catalogue.pdf',
  },
  {
    id: 'cat-eepos',
    title: 'eepos Modular Aluminium Crane Catalogue',
    publisher: 'eepos GmbH Germany',
    pages: '52 Pages · LCS Profile & Workstation Grids',
    summary:
      'Design guide for anodized aluminium crane profiles (S, M, L, XL), curved tracks, switch points, and ergonomic slewing jib systems.',
    highlights: [
      'Profile load-span deflection curves up to 2,000 kg',
      'Curved monorail radii & media-duct integration',
      'Ceiling truss & pillar column mounting hardware',
    ],
    pdfUrl: '/pdf/eepos-catalogue.pdf',
  },
];

export const CUSTOMER_SECTORS = [
  { sector: 'Automotive & EV Assembly', count: '65+ Bays', detail: 'LCS curved workstation grids & press-shop die-handling EOTs' },
  { sector: 'Heavy Engineering & Fabrication', count: '80+ Cranes', detail: 'Double-girder 20T–100T cranes & tandem weldment lifts' },
  { sector: 'Logistics, Steel & Warehousing', count: '40+ Systems', detail: 'Outdoor Gantry cranes, coil lifters & rapid dispatch hoists' },
  { sector: 'Power, Construction & MENA Export', count: '200+ Clients', detail: 'ISO-certified export systems across South India, Africa & MENA' },
];

export const GLOBAL_COUNTRIES: { country: string; role: string; code: string; flag?: string }[] = [
  { country: 'India', role: 'HQ · Chennai Units I & II', code: 'IN' },
  { country: 'Ghana', role: 'West Africa Operations', code: 'GH', flag: '/assets/clients/g-1.webp' },
  { country: 'DR Congo', role: 'Mining & Material Handling', code: 'CD', flag: '/assets/clients/g-2.webp' },
  { country: 'UAE', role: 'Middle East Industrial', code: 'AE', flag: '/assets/clients/g-3.webp' },
  { country: 'Qatar', role: 'Energy & Logistics', code: 'QA', flag: '/assets/clients/g-4.webp' },
  { country: 'Kuwait', role: 'Industrial Fabrication', code: 'KW', flag: '/assets/clients/g-5.webp' },
  { country: 'Oman', role: 'Ports & Manufacturing', code: 'OM', flag: '/assets/clients/g-6.webp' },
  { country: 'Saudi Arabia', role: 'Heavy Infrastructure', code: 'SA', flag: '/assets/clients/g-7.webp' },
  { country: 'Tanzania', role: 'East Africa Export', code: 'TZ', flag: '/assets/clients/g-8.webp' },
];

export const CLIENT_LOGO_TRACKS: string[][] = [
  Array.from({ length: 21 }, (_, i) => `/assets/clients/${String(i + 1).padStart(2, '0')}.webp`),
  Array.from({ length: 20 }, (_, i) => `/assets/clients/${String(i + 22).padStart(2, '0')}.webp`),
  [
    ...Array.from({ length: 20 }, (_, i) => `/assets/clients/${String(i + 42).padStart(2, '0')}.webp`),
    '/assets/clients/62.png',
  ],
];

export const GALLERY_PHOTOS: { src: string; title: string; category: string }[] = [
  { src: '/assets/photos/main-slider-image-1.webp', title: 'Curved eepos Aluminium LCS Bay', category: 'Light Crane Systems' },
  { src: '/assets/photos/project-p-1.webp', title: 'Double Girder EOT Crane Installation', category: 'EOT Bridge' },
  { src: '/assets/photos/project-p-2.webp', title: 'Single Girder EOT Material Bay', category: 'EOT Bridge' },
  { src: '/assets/photos/project-p-3.webp', title: 'Heavy Portal Gantry Yard System', category: 'Gantry Cranes' },
  { src: '/assets/photos/project-p-4.webp', title: 'Capital Wire Rope Hoist Unit', category: 'Hoists' },
  { src: '/assets/photos/project-p-5.webp', title: 'Pillar Slewing Jib Crane Cell', category: 'Jib Cranes' },
  { src: '/assets/photos/project-p-6.webp', title: 'Underslung Roof-Suspended Crane', category: 'Underslung' },
  { src: '/assets/photos/gallery-1.webp', title: 'Chennai Fabrication & Assembly Floor', category: 'Manufacturing' },
  { src: '/assets/photos/gallery-2.webp', title: 'Tandem & Heavy Girder Commissioning', category: 'Services' },
  { src: '/assets/photos/gallery-3.webp', title: 'Precision Hoist & Structural Testing', category: 'Quality' },
  { src: '/assets/photos/gallery-4.webp', title: 'Industrial Bay Overhead System', category: 'Installations' },
  { src: '/assets/photos/gallery-5.webp', title: 'High-Capacity Lifting Deployment', category: 'Installations' },
  { src: '/assets/photos/eepos-05.jpg', title: 'eepos Curved Overhead Track Assembly', category: 'Partner · eepos' },
  { src: '/assets/photos/kito-wire-01.webp', title: 'KITO Wire Rope & Electric Hoist Line', category: 'Partner · KITO' },
  { src: '/assets/photos/gunnebo-shackles-01.webp', title: 'Gunnebo Grade-100 Forged Shackles & Slings', category: 'Partner · Gunnebo' },
  { src: '/assets/photos/about-3.webp', title: 'Capital Cranes® Fabrication Bay', category: 'Chennai Units' },
];

export const CUSTOMER_MARQUEE_ROWS: { name: string; sector?: string }[][] = [
  [
    { name: 'BMW', sector: 'Automotive' },
    { name: 'MITSUBISHI ELECTRIC', sector: 'Automation' },
    { name: 'CATERPILLAR', sector: 'Heavy Equipment' },
    { name: 'HYUNDAI', sector: 'Automotive' },
    { name: 'SAINT-GOBAIN', sector: 'Industrial Glass' },
    { name: 'EATON', sector: 'Power Systems' },
    { name: 'ISUZU', sector: 'Commercial Vehicles' },
    { name: 'MICHELIN', sector: 'Tyre Manufacturing' },
    { name: 'SAFRAN', sector: 'Aerospace' },
    { name: 'LARSEN & TOUBRO', sector: 'Engineering & EPC' },
    { name: 'WIPRO', sector: 'Industrial Hydraulics' },
    { name: 'KOBELCO', sector: 'Machinery' },
  ],
  [
    { name: 'APOLLO TYRES', sector: 'Tyre Manufacturing' },
    { name: 'JK TYRE', sector: 'Tyre Manufacturing' },
    { name: 'ELGI', sector: 'Compressors' },
    { name: 'SCHWING STETTER', sector: 'Construction Equipment' },
    { name: 'SHIMIZU CORPORATION', sector: 'Infrastructure' },
    { name: 'SIMPSON & CO.', sector: 'Engines' },
    { name: 'AMALGAMATIONS GROUP', sector: 'Automotive' },
    { name: 'BHARAT FIH', sector: 'Electronics Mfg' },
    { name: 'MONTRA', sector: 'EV Mobility' },
    { name: 'SMCC CONSTRUCTION', sector: 'EPC' },
    { name: 'FORBES', sector: 'Precision Engineering' },
    { name: 'COLGATE-PALMOLIVE', sector: 'FMCG Plant' },
  ],
  [
    { name: 'TSUGAMI', sector: 'CNC Machine Tools' },
    { name: 'INDORAMA VENTURES', sector: 'Petrochemicals' },
    { name: 'ROOFINGS MIDDLE EAST', sector: 'Steel Buildings' },
    { name: 'ALWAHA CRANES', sector: 'GCC Cranes' },
    { name: 'KC COTTRELL', sector: 'Environmental Systems' },
    { name: 'ENABL', sector: 'Wind Engineering' },
    { name: 'SUPREME', sector: 'Industrial Plastics' },
    { name: 'ELITE ELEVATORS', sector: 'Vertical Mobility' },
    { name: 'AMSTEEL', sector: 'Port & Steel' },
    { name: 'ROSTI', sector: 'Precision Molding' },
    { name: 'SATRAC', sector: 'Trailers & Bodies' },
    { name: 'INZI CONTROLS', sector: 'Auto Components' },
    { name: 'TD CONNEX', sector: 'Precision Stamping' },
    { name: 'THAAI CASTING', sector: 'Die Casting' },
    { name: 'UNILIFT', sector: 'Lifting Solutions' },
    { name: 'DONRACKS', sector: 'Storage Systems' },
    { name: 'GOODWIN', sector: 'Submersible Pumps' },
  ],
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-eot',
    tag: 'Engineering Guide',
    readTime: '4 min read',
    title: 'Single vs. Double Girder EOT Cranes: Selecting the Optimal Headroom & Duty Class',
    excerpt:
      'How span, hook-approach requirements, and FEM duty cycles determine whether a single box girder or twin-girder crab trolley saves structural steel cost.',
    body: 'Choosing between Single and Double Girder EOT cranes goes beyond rated tonnage. Up to 15T and 22m spans, a low-headroom Single Girder reduces dead load on building columns. Above 20T, high-duty cycle lines, or when walkway access and extra hook height between girders are required, Double Girder cranes deliver superior stiffness and long-term drive longevity.',
  },
  {
    id: 'blog-tandem',
    tag: 'Safety & Automation',
    readTime: '5 min read',
    title: 'Tandem Lifting Synchronization: Eliminating Load Skew on Oversized Assemblies',
    excerpt:
      'Why closed-loop encoder feedback and master-slave VFD drives are essential when two overhead bridges share a single critical lift.',
    body: 'Whenever a single turbine casing, die, or structural beam exceeds a single hoist envelope, tandem lifting allows two bridges or trolleys to share the mass. Capital Cranes® implements synchronized VFD frequency matching, cross-checked load-cell limiters, and dual emergency stop interlocks so both hooks stay level within millimeter tolerances.',
  },
  {
    id: 'blog-asc',
    tag: 'Lifecycle Maintenance',
    readTime: '3 min read',
    title: 'Inside an ISO 9001 Crane Health Checkup: Preventing Unplanned Bay Downtime',
    excerpt:
      'The 7 critical mechanical and electrical wear points inspected during our Annual Service Contracts (ASC).',
    body: 'Unscheduled crane stoppage halts entire assembly bays. During a Capital Cranes® Health Checkup, engineers measure wire rope lay diameter, inspect grooved drum wear, test electromagnetic brake air-gaps, verify runway rail span tolerances, and log thermal signatures inside VFD panels—keeping breakdown risk near zero.',
  },
];
