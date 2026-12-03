/**
 * Editable site configuration for DAN Agro Food Industries.
 * Replace placeholder contact details, stats, and links with the client's final information.
 */

export const SITE_CONFIG = {
  brand: {
    name: 'DAN AGRO',
    subName: 'FOOD INDUSTRIES',
    fullName: 'DAN Agro Food Industries',
    tagline: 'From Farm to Table, Done Right.',
    copyright: '© 2026 DAN Agro Food Industries. All rights reserved.',
    demoNote: 'Demo Website — Replace placeholder figures, certificates & contact details with official company records.',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Products', href: '#products' },
    { label: 'Manufacturing', href: '#manufacturing' },
    { label: 'Quality', href: '#quality' },
    { label: 'Private Label & Export', href: '#private-label' },
    { label: 'Distributors', href: '#distributors' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'FOOD MANUFACTURING • FARM TO SHELF',
    headlineLines: [
      'Wholesome Food,',
      'Made at Scale.',
      'Made with Care.',
    ],
    subtext:
      'We process, test, and package everyday staples and specialty food products with uncompromising hygiene, farm-direct sourcing, and batch-to-batch consistency for distributors, retailers, and institutional kitchens.',
    primaryCta: 'Explore Products',
    secondaryCta: 'Request a Quote',
    trustChips: [
      { label: 'Hygienic Processing', detail: 'Food-grade stainless lines' },
      { label: 'Quality Tested', detail: 'Multi-stage lab checks' },
      { label: 'Pan-India Supply', detail: 'Reliable B2B dispatch' },
    ],
  },

  marqueeItems: [
    'Grains',
    'Pulses',
    'Spices',
    'Flours',
    'Ready-to-Cook',
    'Packaged Foods',
    'Bulk & Private Label',
  ],

  // Editable placeholder stats — replace with verified company figures
  stats: [
    {
      id: 'products',
      value: 45,
      suffix: '+',
      label: 'Packaged SKUs',
      note: 'Placeholder',
    },
    {
      id: 'partners',
      value: 180,
      suffix: '+',
      label: 'Trade & Retail Partners',
      note: 'Placeholder',
    },
    {
      id: 'states',
      value: 14,
      suffix: '+',
      label: 'States & Regions Served',
      note: 'Placeholder',
    },
    {
      id: 'years',
      value: 12,
      suffix: '+',
      label: 'Years in Food Processing',
      note: 'Placeholder',
    },
  ],

  // Editable placeholder contact details
  contact: {
    addressLine1: 'Plot No. 00, Agro Food Park, Industrial Area',
    addressLine2: 'District & State — 000000, India (Editable Placeholder)',
    phoneDisplay: '+91 00000 00000',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '910000000000',
    whatsappMessage:
      'Hello DAN Agro Food Industries, I would like to enquire about your products and wholesale supply.',
    email: 'sales@danagrofoods-example.com',
    businessHours: 'Mon – Sat, 9:00 AM – 6:30 PM IST',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=77.15%2C28.55%2C77.30%2C28.68&layer=mapnik',
  },

  socials: [
    { name: 'LinkedIn', href: '#contact' },
    { name: 'Instagram', href: '#contact' },
    { name: 'Facebook', href: '#contact' },
  ],

  enquiryTypes: [
    'Product Enquiry',
    'Bulk / Institutional Order',
    'Private Label Manufacturing',
    'Export Enquiry',
    'Distributorship',
  ],
};
