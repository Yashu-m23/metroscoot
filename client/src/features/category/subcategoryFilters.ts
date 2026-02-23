import type { LaptopFilterGroup, LaptopFilterOption, LaptopProduct } from './types';

const toKey = (value: string) => value.toLowerCase().replace(/\s+/g, '');

const countBy = (products: LaptopProduct[], predicate: (product: LaptopProduct) => boolean) =>
  products.reduce((sum, product) => sum + (predicate(product) ? 1 : 0), 0);

const buildBrandOptions = (products: LaptopProduct[]): LaptopFilterOption[] => {
  const counts = new Map<string, number>();
  products.forEach(product => {
    const key = product.brand || 'Unknown';
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return Array.from(counts.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([label, count]) => ({
      id: toKey(label),
      label,
      count,
    }));
};

const buildRatingOptions = (products: LaptopProduct[]): LaptopFilterOption[] => {
  const buckets = [
    { id: '4-up', label: '4★ & up', min: 4 },
    { id: '3-up', label: '3★ & up', min: 3 },
    { id: '2-up', label: '2★ & up', min: 2 },
  ];
  return buckets.map(bucket => ({
    id: bucket.id,
    label: bucket.label,
    count: countBy(products, product => product.rating >= bucket.min),
  }));
};

const buildStockOptions = (products: LaptopProduct[]): LaptopFilterOption[] => [
  {
    id: 'in-stock',
    label: 'In Stock',
    count: countBy(products, product => !product.outOfStock),
  },
  {
    id: 'out-of-stock',
    label: 'Out of Stock',
    count: countBy(products, product => Boolean(product.outOfStock)),
  },
];

const featurePresets: Record<string, LaptopFilterOption[]> = {
  laptops: [
    { id: 'gaming', label: 'Gaming Ready', count: 0, keywords: ['gaming', 'rtx', 'rog'] },
    { id: 'ultrabook', label: 'Ultrabook', count: 0, keywords: ['ultra', 'slim', 'light'] },
    { id: 'creator', label: 'Creator Series', count: 0, keywords: ['creator', 'studio', 'pro'] },
  ],
  phones: [
    { id: '5g', label: '5G', count: 0, keywords: ['5g'] },
    { id: 'dual-camera', label: 'Dual Camera', count: 0, keywords: ['dual camera', 'dual'] },
    { id: 'oled', label: 'OLED Display', count: 0, keywords: ['oled'] },
  ],
  tablets: [
    { id: 'stylus', label: 'Stylus Support', count: 0, keywords: ['stylus', 'pen'] },
    { id: 'keyboard', label: 'Keyboard Ready', count: 0, keywords: ['keyboard'] },
    { id: 'lte', label: 'LTE', count: 0, keywords: ['lte', 'cellular'] },
  ],
  cameras: [
    { id: 'mirrorless', label: 'Mirrorless', count: 0, keywords: ['mirrorless'] },
    { id: 'dslr', label: 'DSLR', count: 0, keywords: ['dslr'] },
    { id: '4k', label: '4K Video', count: 0, keywords: ['4k'] },
  ],
  audio: [
    { id: 'noise-cancel', label: 'Noise Canceling', count: 0, keywords: ['noise cancel'] },
    { id: 'wireless', label: 'Wireless', count: 0, keywords: ['wireless', 'bluetooth'] },
    { id: 'bass', label: 'Deep Bass', count: 0, keywords: ['bass'] },
  ],
  gaming: [
    { id: 'console', label: 'Console', count: 0, keywords: ['console'] },
    { id: 'vr', label: 'VR Ready', count: 0, keywords: ['vr'] },
    { id: 'accessories', label: 'Accessories', count: 0, keywords: ['controller', 'headset'] },
  ],
  accessories: [
    { id: 'wireless', label: 'Wireless', count: 0, keywords: ['wireless', 'bluetooth'] },
    { id: 'usb-c', label: 'USB-C', count: 0, keywords: ['usb-c', 'type-c'] },
    { id: 'portable', label: 'Portable', count: 0, keywords: ['portable', 'compact'] },
  ],
};

const resolvePresetKey = (value: string) => {
  const normalized = value.toLowerCase();
  if (normalized.includes('phone')) return 'phones';
  if (normalized.includes('tablet')) return 'tablets';
  if (normalized.includes('camera')) return 'cameras';
  if (normalized.includes('audio') || normalized.includes('headphone')) return 'audio';
  if (normalized.includes('gaming')) return 'gaming';
  if (normalized.includes('accessories')) return 'accessories';
  return 'laptops';
};

const buildFeatureOptions = (
  products: LaptopProduct[],
  subcategoryName: string
): LaptopFilterOption[] => {
  const preset = featurePresets[resolvePresetKey(subcategoryName)] ?? [];
  return preset.map(option => ({
    ...option,
    count: countBy(products, product => {
      const haystack = `${product.title} ${product.description ?? ''}`.toLowerCase();
      return (option.keywords ?? []).some(keyword => haystack.includes(keyword));
    }),
  }));
};

export const buildFiltersForSubcategory = (
  subcategoryName: string,
  products: LaptopProduct[]
): LaptopFilterGroup[] => {
  return [
    {
      id: 'brand',
      label: 'Brand',
      options: buildBrandOptions(products),
    },
    {
      id: 'rating',
      label: 'Rating',
      options: buildRatingOptions(products),
    },
    {
      id: 'stock',
      label: 'Availability',
      options: buildStockOptions(products),
    },
    {
      id: 'feature',
      label: 'Popular Features',
      options: buildFeatureOptions(products, subcategoryName),
    },
  ];
};

export default buildFiltersForSubcategory;
