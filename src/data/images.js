/**
 * Central image registry for DAN Agro Food Industries.
 * Swap any URL below with the client's real photography without touching components.
 * Every image is rendered via <SmartImage> with lazy loading, blur-up transition,
 * and an Oat Sand + Leaf icon fallback if an image fails to load.
 */

export const IMAGES = {
  // Hero — Golden wheat field at warm harvest light
  hero: {
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=85',
    alt: 'Sunlit golden agricultural fields stretching to the horizon at harvest time',
  },

  // About Us — Collage (Farm sourcing, grain sacks, family kitchen)
  aboutHarvest: {
    url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Golden wheat ears ready for harvest in fertile farmland',
  },
  aboutGrains: {
    url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Cleaned whole grains and staple pulses sorted for food processing',
  },
  aboutTable: {
    url: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80',
    alt: 'Wholesome freshly prepared meal served on a warm family kitchen table',
  },

  // Product Categories
  catGrains: {
    url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80',
    alt: 'Golden wheat grains and freshly milled flours',
  },
  catPulses: {
    url: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=900&q=80',
    alt: 'Assorted lentils, dals, and dried pulses in rustic bowls',
  },
  catSpices: {
    url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
    alt: 'Aromatic whole and ground Indian spices arranged in bowls',
  },
  catReadyToCook: {
    url: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=900&q=80',
    alt: 'Wholesome ready-to-cook culinary blends and kitchen ingredients',
  },
  catSnacks: {
    url: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=900&q=80',
    alt: 'Crisp packaged savoury snacks and roasted grain staples',
  },
  catBulk: {
    url: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=900&q=80',
    alt: 'Bulk food-grade sacks and wholesale ingredients prepared for institutional supply',
  },

  // Farm to Pack (6 pinned story stages)
  storySourcing: {
    url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cultivated agricultural fields where raw produce is sourced directly from farming belts',
  },
  storyCleaning: {
    url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Clean, graded grains free from impurities prior to milling and processing',
  },
  storyProcessing: {
    url: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern automated food processing machinery in a hygienic stainless steel facility',
  },
  storyQuality: {
    url: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
    alt: 'Food safety technician conducting laboratory quality and purity checks',
  },
  storyPackaging: {
    url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Packed food cartons stacked neatly on pallets inside a clean warehouse',
  },
  storyDispatch: {
    url: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80',
    alt: 'Logistics and distribution fleet ready for pan-India food dispatch',
  },

  // Manufacturing & Infrastructure Gallery
  plantLine: {
    url: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1100&q=80',
    alt: 'Stainless steel food processing line inside a modern manufacturing facility',
  },
  plantHygiene: {
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1100&q=80',
    alt: 'Food safety specialist in protective hygiene gear inspecting production controls',
  },
  plantWarehouse: {
    url: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1100&q=80',
    alt: 'Temperature-managed dry storage and palletized food inventory warehouse',
  },

  // Quality & Safety Lab
  qualityLab: {
    url: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80',
    alt: 'In-house quality testing laboratory verifying moisture, purity, and batch consistency',
  },

  // Private Label & Export
  privateLabel: {
    url: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    alt: 'Export-ready packaged food shipments and global supply chain logistics',
  },
};
