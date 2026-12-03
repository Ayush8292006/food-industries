import { IMAGES } from './images';

/**
 * Editable product categories, featured SKUs, process stages, and B2B content.
 * All product names, pack sizes, and testimonials are clearly marked placeholders
 * ready for the client's final catalogue.
 */

export const PRODUCT_CATEGORIES = [
  {
    id: 'grains-flours',
    name: 'Grains & Flours',
    shortLine: 'Stone-milled and roller-milled everyday staples with consistent grain purity.',
    image: IMAGES.catGrains,
    skuCount: 'Placeholder Range',
  },
  {
    id: 'pulses',
    name: 'Pulses & Lentils',
    shortLine: 'Unpolished, sortex-cleaned dals graded for uniform cooking and nutrition.',
    image: IMAGES.catPulses,
    skuCount: 'Placeholder Range',
  },
  {
    id: 'spices-masalas',
    name: 'Spices & Masalas',
    shortLine: 'Low-temperature ground whole spices and balanced blends that retain natural oils.',
    image: IMAGES.catSpices,
    skuCount: 'Placeholder Range',
  },
  {
    id: 'ready-to-cook',
    name: 'Ready-to-Cook',
    shortLine: 'Convenient, clean-label meal bases and breakfast mixes for modern households.',
    image: IMAGES.catReadyToCook,
    skuCount: 'Placeholder Range',
  },
  {
    id: 'snacks-packaged',
    name: 'Snacks & Packaged Foods',
    shortLine: 'Hygienically sealed savoury staples and roasted grain snacks with long shelf life.',
    image: IMAGES.catSnacks,
    skuCount: 'Placeholder Range',
  },
  {
    id: 'bulk-ingredients',
    name: 'Bulk Ingredients',
    shortLine: 'Institutional and HoReCa-grade packs supplied in moisture-safe multi-wall sacks.',
    image: IMAGES.catBulk,
    skuCount: 'Placeholder Range',
  },
];

/**
 * Editable placeholder products for the horizontal showcase.
 * Replace names, pack sizes, and descriptions in this array once the final SKU sheet is ready.
 */
export const FEATURED_PRODUCTS = [
  {
    id: 'chakki-wheat-flour',
    categoryId: 'grains-flours',
    categoryLabel: 'Grains & Flours',
    name: 'Sharbati Whole Wheat Atta',
    placeholderTag: 'Editable SKU Placeholder',
    packSizes: ['1 kg', '5 kg', '10 kg', '25 kg Bulk'],
    description:
      'Fine, soft whole wheat flour milled from cleaned single-origin wheat lots for uniform hydration and natural aroma.',
    mockupType: 'pouch-tall',
    accentColor: '#E3A82B',
    badge: 'Bestseller',
  },
  {
    id: 'unpolished-toor-dal',
    categoryId: 'pulses',
    categoryLabel: 'Pulses & Lentils',
    name: 'Unpolished Toor Dal',
    placeholderTag: 'Editable SKU Placeholder',
    packSizes: ['500 g', '1 kg', '5 kg', '30 kg Sack'],
    description:
      'Sortex-cleaned, zero-artificial-polish split pigeon peas graded for consistent grain size and rich protein content.',
    mockupType: 'pouch-stand',
    accentColor: '#3F7D3A',
    badge: null,
  },
  {
    id: 'haldi-turmeric-powder',
    categoryId: 'spices-masalas',
    categoryLabel: 'Spices & Masalas',
    name: 'Pure Turmeric Powder',
    placeholderTag: 'Editable SKU Placeholder',
    packSizes: ['100 g', '200 g', '500 g', '5 kg Bulk'],
    description:
      'Vibrant, cool-ground turmeric processed to preserve natural curcumin colour and fresh earthy fragrance.',
    mockupType: 'box',
    accentColor: '#E3A82B',
    badge: 'New',
  },
  {
    id: 'multigrain-dalia-mix',
    categoryId: 'ready-to-cook',
    categoryLabel: 'Ready-to-Cook',
    name: 'Roasted Multigrain Mix',
    placeholderTag: 'Editable SKU Placeholder',
    packSizes: ['500 g', '1 kg', 'Institutional Pack'],
    description:
      'Wholesome pre-cleaned blend of cracked grains and millets, hygienically roasted for quick everyday preparation.',
    mockupType: 'box',
    accentColor: '#3F7D3A',
    badge: 'New',
  },
  {
    id: 'kashmiri-chilli-powder',
    categoryId: 'spices-masalas',
    categoryLabel: 'Spices & Masalas',
    name: 'Signature Chilli Powder',
    placeholderTag: 'Editable SKU Placeholder',
    packSizes: ['100 g', '250 g', '500 g', '10 kg Bulk'],
    description:
      'Stemless, sun-dried chillies milled under strict hygiene protocols for rich natural hue and balanced heat.',
    mockupType: 'pouch-stand',
    accentColor: '#C8452B',
    badge: null,
  },
  {
    id: 'bulk-basmati-rice',
    categoryId: 'bulk-ingredients',
    categoryLabel: 'Bulk Ingredients',
    name: 'Long-Grain Aged Rice',
    placeholderTag: 'Editable SKU Placeholder',
    packSizes: ['5 kg', '10 kg', '25 kg', '50 kg Export'],
    description:
      'Carefully aged, moisture-verified long-grain rice packaged in breathable food-grade sacks for retail and HoReCa.',
    mockupType: 'sack',
    accentColor: '#153B2B',
    badge: 'Bulk Ready',
  },
];

export const FARM_TO_PACK_STEPS = [
  {
    step: '01',
    title: 'Farm Sourcing',
    subtitle: 'Direct procurement from trusted agricultural belts',
    description:
      'Raw grains, pulses, and spices are procured directly from vetted farming regions at peak harvest maturity to lock in natural flavour and nutrition.',
    image: IMAGES.storySourcing,
  },
  {
    step: '02',
    title: 'Cleaning & Grading',
    subtitle: 'Multi-stage de-stoning, sieving & optical sorting',
    description:
      'Every incoming lot undergoes mechanical cleaning, gravity separation, and optical sorting to remove dust, husks, and foreign matter before processing.',
    image: IMAGES.storyCleaning,
  },
  {
    step: '03',
    title: 'Processing',
    subtitle: 'Controlled milling, blending & minimal human touch',
    description:
      'Stainless-steel, food-grade processing lines maintain optimal temperatures so natural aroma, texture, and nutritional integrity stay intact.',
    image: IMAGES.storyProcessing,
  },
  {
    step: '04',
    title: 'Quality Testing',
    subtitle: 'In-house physical, moisture & safety verification',
    description:
      'Dedicated quality personnel inspect samples at every stage against strict internal benchmarks before approving any batch for packaging.',
    image: IMAGES.storyQuality,
  },
  {
    step: '05',
    title: 'Packaging',
    subtitle: 'Automated, moisture-barrier sealing & batch coding',
    description:
      'Products are filled and sealed in multi-layer barrier pouches, cartons, or bulk sacks with clear lot numbers and shelf-life markings.',
    image: IMAGES.storyPackaging,
  },
  {
    step: '06',
    title: 'Dispatch',
    subtitle: 'Palletized warehousing & timely pan-India delivery',
    description:
      'Finished goods move through clean dry storage into scheduled distribution vehicles, ensuring dependable stock availability for trade partners.',
    image: IMAGES.storyDispatch,
  },
];

export const MANUFACTURING_TILES = [
  {
    id: 'lines',
    title: 'Modern Processing Lines',
    description:
      'Food-grade stainless steel machinery engineered for uniform output, gentle grain handling, and scalable batch runs.',
    icon: 'Cog',
  },
  {
    id: 'hygiene',
    title: 'Hygienic Environment',
    description:
      'Zoned production floors, protective staff attire, and documented sanitation protocols minimize contamination risks.',
    icon: 'ShieldCheck',
  },
  {
    id: 'storage',
    title: 'Cold & Dry Storage',
    description:
      'Clean, pest-monitored dry warehousing and temperature-controlled zones preserve freshness from raw intake to dispatch.',
    icon: 'Warehouse',
  },
  {
    id: 'packaging',
    title: 'Automated Packaging',
    description:
      'Precision weighing, nitrogen-flush or vacuum options, and tamper-evident sealing across retail and bulk formats.',
    icon: 'PackageCheck',
  },
];

export const MANUFACTURING_GALLERY = [
  {
    image: IMAGES.plantLine,
    caption: 'Stainless-steel food processing & milling bay',
  },
  {
    image: IMAGES.plantHygiene,
    caption: 'Strict hygiene protocols & monitored production controls',
  },
  {
    image: IMAGES.plantWarehouse,
    caption: 'Organized palletized storage for rapid dispatch',
  },
];

export const QUALITY_STEPS = [
  {
    number: '01',
    title: 'Raw Material Inspection',
    description: 'Every incoming agricultural lot is checked for moisture, purity, grain uniformity, and visual cleanliness.',
  },
  {
    number: '02',
    title: 'In-Process Checks',
    description: 'Continuous line monitoring verifies grind fineness, blend consistency, weight accuracy, and seal integrity.',
  },
  {
    number: '03',
    title: 'Final Product Testing',
    description: 'Finished batches undergo sensory, physical, and shelf-stability verification prior to warehouse release.',
  },
  {
    number: '04',
    title: 'Batch Traceability',
    description: 'Structured lot coding links every packed unit back to its raw material intake and processing shift.',
  },
];

export const CERTIFICATION_PLACEHOLDERS = [
  {
    code: 'FSSAI',
    title: 'Food Safety Compliance',
    note: 'Placeholder slot — insert verified FSSAI badge',
  },
  {
    code: 'ISO',
    title: 'Quality Management',
    note: 'Placeholder slot — insert verified ISO certificate',
  },
  {
    code: 'HACCP',
    title: 'Hazard Control System',
    note: 'Placeholder slot — insert verified HACCP badge',
  },
];

export const PRIVATE_LABEL_BENEFITS = [
  {
    title: 'Custom Packaging Formats',
    description: 'Retail pouches, stand-up zippers, mono-cartons, jars, and institutional bulk sacks tailored to your brand.',
  },
  {
    title: 'Flexible MOQs',
    description: 'Structured minimum order quantities that support both emerging regional labels and established retail chains.',
  },
  {
    title: 'Consistent Supply',
    description: 'Year-round raw material planning and scheduled production slots keep your shelves continuously stocked.',
  },
  {
    title: 'Export-Ready Documentation',
    description: 'Organized packing lists, batch quality reports, and compliant palletization for international buyers.',
  },
];

export const WHY_CHOOSE_US = [
  {
    id: 'sourcing',
    title: 'Farm-Direct Sourcing',
    description: 'Close procurement relationships across key growing regions ensure clean, traceable raw ingredients.',
    icon: 'Sprout',
  },
  {
    id: 'quality',
    title: 'Consistent Quality',
    description: 'Standardized cleaning, processing, and lab checks deliver identical taste and texture in every lot.',
    icon: 'Award',
  },
  {
    id: 'supply',
    title: 'Timely Supply',
    description: 'Disciplined production scheduling and dependable logistics prevent stock-outs for distributors and retailers.',
    icon: 'Truck',
  },
  {
    id: 'pricing',
    title: 'Competitive Pricing',
    description: 'Direct procurement and efficient in-house manufacturing create strong margins for B2B trade partners.',
    icon: 'Scale',
  },
];

export const DISTRIBUTOR_BENEFITS = [
  'Protected regional trade support & dedicated account coordination',
  'Attractive wholesale margins across fast-moving staple categories',
  'Reliable dispatch timelines with palletized, transit-safe cartons',
  'Point-of-sale display support & product catalogue materials',
];

/**
 * Editable placeholder testimonials — replace with real verified partner quotes.
 */
export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Consistency from batch to batch is what matters most to our retail buyers. Every shipment arrives cleanly packed, accurately weighted, and right on schedule.',
    role: 'Regional Wholesale Distributor',
    location: 'North India Trade Partner',
    placeholderNote: 'Editable Placeholder Testimonial',
  },
  {
    id: 't2',
    quote:
      'Their private label team made packaging coordination straightforward—from sample approval to final carton dispatch, communication stayed transparent and dependable.',
    role: 'Supermarket Private-Label Buyer',
    location: 'Modern Trade Retail Chain',
    placeholderNote: 'Editable Placeholder Testimonial',
  },
  {
    id: 't3',
    quote:
      'For institutional kitchens, clean raw staples save hours of prep time. The sortex-cleaned pulses and uniform flour quality have earned steady repeat orders.',
    role: 'HoReCa & Institutional Procurement Lead',
    location: 'Hospitality Supply Partner',
    placeholderNote: 'Editable Placeholder Testimonial',
  },
];
