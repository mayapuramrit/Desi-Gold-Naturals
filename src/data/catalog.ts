export interface Product {
  id: string;
  sizeLabel: string;
  name: string;
  subtitle: string;
  price: number;
  idealFor: string;
  packagingNote: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface QualityPillar {
  number: string;
  title: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  packPurchased: string;
  rating: number;
  quote: string;
}

export const BUSINESS = {
  brand: 'Desi Gold Naturals',
  productLine: 'Mayapur Amrit Ghee',
  tagline: 'Pure Taste. Golden Tradition.',
  closingLine: 'Desi Gold Naturals – A Golden Touch to Every Meal.',
  phoneDisplay: '+91 6290341208',
  phoneHref: 'tel:+916290341208',
  whatsappNumber: '916290341208',
  region: 'West Bengal',
  officeAddress: 'Sodpur, Panihati, Natagarh, Ukil Barir More, Kolkata - 700113',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_amrit_ghee_labeled_1798179750810.jpg',
  alt: 'Glass jar of Mayapur Amrit Ghee wearing the Desi Gold Naturals label, beside a hammered brass spoon on limestone',
};

export const EDITORIAL_IMAGE = {
  src: '/src/assets/images/editorial_ghee_pouring_1798178948237.jpg',
  alt: 'Warm golden Mayapur Amrit Ghee pouring gently from a hammered brass spoon over steaming aromatic basmati rice',
};

export const PRODUCTS: Product[] = [
  {
    id: 'ghee-250ml',
    sizeLabel: '250 ml',
    name: 'Mayapur Amrit Ghee',
    subtitle: '250 ml Jar',
    price: 449,
    idealFor: 'Everyday trial & small kitchens',
    packagingNote: 'Sealed glass jar with protective brass-toned cap',
    description:
      'An ideal first jar for tasting the rich aroma and traditional flavour of Desi Cow Ghee over daily rice, dal, or warm rotis.',
    image: '/src/assets/images/product_ghee_250ml_labeled_1798179751216.jpg',
    imageAlt: '250 ml glass jar of Mayapur Amrit Ghee with Desi Gold Naturals label on a pale alabaster stone pedestal',
    highlights: [
      'Quality-focused desi cow ghee',
      'Compact, easy-to-store kitchen size',
      'Hygienically sealed for freshness',
    ],
  },
  {
    id: 'ghee-500g',
    sizeLabel: '500 ml',
    name: 'Mayapur Amrit Ghee',
    subtitle: '500 ml Jar',
    price: 849,
    idealFor: 'Regular family cooking',
    packagingNote: 'Wide-mouth premium jar for convenient spooning',
    description:
      'Our balanced household pack crafted for everyday meals, tadkas, festive sweets, and traditional Bengali dishes.',
    image: '/src/assets/images/product_ghee_500g_labeled_1798179752930.jpg',
    imageAlt: '500 ml wide glass jar of Mayapur Amrit Ghee with Desi Gold Naturals label and brass tasting spoon on stone pedestal',
    highlights: [
      'Most chosen household pack size',
      'Rich granular texture and warm aroma',
      'Available for single or retail orders',
    ],
  },
  {
    id: 'ghee-1kg',
    sizeLabel: '1 Litre',
    name: 'Mayapur Amrit Ghee',
    subtitle: '1 Litre Jar',
    price: 1499,
    idealFor: 'Value pack & bulk kitchens',
    packagingNote: 'Heavy-duty family jar suited for pantry storage',
    description:
      'Generous value pack designed for larger families, regular ghee users, festive preparation, and retail resale enquiries.',
    image: '/src/assets/images/product_ghee_1kg_labeled_1798179750875.jpg',
    imageAlt: '1 Litre heirloom glass jar of Mayapur Amrit Ghee with Desi Gold Naturals label and brass ladle on stone pedestal',
    highlights: [
      'Best value per ml across all packs',
      'Well suited for homes, temples & kitchens',
      'Wholesale pricing available on bulk orders',
    ],
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    number: '01',
    title: 'Quality-focused sourcing',
    description:
      'Carefully sourced Desi Cow Ghee selected with steady attention to purity, colour, and traditional flavour.',
  },
  {
    number: '02',
    title: 'Carefully packaged for your kitchen',
    description:
      'Handled and packed cleanly with attention to hygiene so every jar arrives ready for everyday family meals.',
  },
  {
    number: '03',
    title: 'Premium packaging',
    description:
      'Thoughtfully presented containers that protect aroma and keep the ghee sealed neatly on your kitchen shelf.',
  },
  {
    number: '04',
    title: 'Laboratory-tested product',
    description:
      'Tested for quality assurance, subject to the available laboratory test report for the current batch.',
  },
  {
    number: '05',
    title: 'Retail and wholesale availability',
    description:
      'Ready to serve individual homes as well as retail shops, bulk buyers, and wholesale partners throughout West Bengal.',
  },
];

export const RATING_SUMMARY = {
  score: 4.6,
  outOf: 5,
  label: 'Customer rating',
};

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Ananya Mukherjee',
    location: 'Salt Lake, Kolkata',
    packPurchased: '500 ml Jar',
    rating: 5,
    quote:
      'The aroma reminds me of homemade ghee from my grandmother’s kitchen. We use it daily over hot rice and dal, and the glass jar arrived sealed neatly with zero leakage.',
  },
  {
    id: 'rev-2',
    author: 'Subrata Ghosh',
    location: 'Sodpur, North 24 Parganas',
    packPurchased: '1 Litre Jar',
    rating: 5,
    quote:
      'Ordered the 1 Litre pack for our family and festive puja cooking. Rich golden colour, clean granular texture, and honest pricing compared to other packaged brands.',
  },
  {
    id: 'rev-3',
    author: 'Rituparna Banerjee',
    location: 'Burdwan',
    packPurchased: '250 ml Jar',
    rating: 4,
    quote:
      'Bought the 250 ml jar first to try the taste and quality. Very pleased with the freshness and presentation—will be picking up the 500 ml jar next time.',
  },
  {
    id: 'rev-4',
    author: 'Debashis Saha',
    location: 'Krishnanagar, Nadia',
    packPurchased: 'Wholesale Order',
    rating: 5,
    quote:
      'We stock Mayapur Amrit Ghee in our retail store. Customers appreciate the label quality and consistent flavour, and ordering restocks over WhatsApp is straightforward.',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface CartEntry {
  productId: string;
  quantity: number;
}

export function formatBagSummary(
  items: CartEntry[],
  orderType: 'retail' | 'wholesale' = 'retail',
  customer?: { name?: string; phone?: string; city?: string; notes?: string }
): string {
  const lines: string[] = [
    `Hello Desi Gold Naturals,`,
    `I would like to place a ${orderType === 'wholesale' ? 'Wholesale / Bulk Enquiry' : 'Retail Order Enquiry'} for Mayapur Amrit Ghee:`,
    '',
  ];

  let total = 0;
  items.forEach((entry) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    if (!product || entry.quantity <= 0) return;
    const lineTotal = product.price * entry.quantity;
    total += lineTotal;
    lines.push(`- ${product.sizeLabel} x ${entry.quantity} (${formatINR(lineTotal)})`);
  });

  if (total > 0) {
    lines.push('');
    lines.push(
      orderType === 'wholesale'
        ? `Indicative retail value: ${formatINR(total)} (requesting wholesale rates)`
        : `Estimated total: ${formatINR(total)}`
    );
  }

  if (customer?.name) lines.push(`Name: ${customer.name}`);
  if (customer?.phone) lines.push(`Phone: ${customer.phone}`);
  if (customer?.city) lines.push(`Location (West Bengal): ${customer.city}`);
  if (customer?.notes) lines.push(`Notes: ${customer.notes}`);

  return lines.join('\n');
}
