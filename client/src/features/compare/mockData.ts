import dellImg from '@/assets/images/compare/dell-xps.jpg';
import asusImg from '@/assets/images/compare/asus-rog.jpg';
import macbookImg from '@/assets/images/compare/macbook.jpg';

export interface CompareProduct {
  id: string;
  title: string;
  image: string;
  rating: number;
  reviewCount: number;
  price: number;
  oldPrice: number;
  discountLabel: string;
}

export interface CompareSpecRow {
  label: string;
  values: string[];
}

export const compareProducts: CompareProduct[] = [
  {
    id: 'dell-xps-15',
    title: 'Dell XPS 15 Professional',
    image: dellImg,
    rating: 4.8,
    reviewCount: 542,
    price: 1499.99,
    oldPrice: 1799.99,
    discountLabel: '17% OFF',
  },
  {
    id: 'asus-rog-g15',
    title: 'ASUS ROG Strix G15 Gaming',
    image: asusImg,
    rating: 4.7,
    reviewCount: 328,
    price: 1899.99,
    oldPrice: 2299.99,
    discountLabel: '17% OFF',
  },
  {
    id: 'macbook-pro-14',
    title: 'MacBook Pro 14" M3',
    image: macbookImg,
    rating: 4.9,
    reviewCount: 789,
    price: 2199.99,
    oldPrice: 2499.99,
    discountLabel: '12% OFF',
  },
];

export const compareSpecs: CompareSpecRow[] = [
  {
    label: 'Processor',
    values: ['Intel Core i7 11th Gen', 'AMD Ryzen 9 5900HX', 'Apple M3 Chip'],
  },
  {
    label: 'RAM',
    values: ['16GB DDR5', '32GB DDR4', '16GB Unified Memory'],
  },
  {
    label: 'Storage',
    values: ['512GB NVMe SSD', '1TB NVMe SSD', '512GB SSD'],
  },
  {
    label: 'Display',
    values: ['15.6" FHD (1920×1080)', '15.6" QHD (2560×1440) 165Hz', '14.2" Liquid Retina XDR'],
  },
  {
    label: 'Battery Life',
    values: ['Up to 12 hours', 'Up to 8 hours', 'Up to 18 hours'],
  },
  {
    label: 'Graphics',
    values: ['Intel Iris Xe Graphics', 'NVIDIA RTX 3070 8GB', 'Integrated 10-core GPU'],
  },
  {
    label: 'Weight',
    values: ['1.83 kg', '2.3 kg', '1.6 kg'],
  },
  {
    label: 'Warranty',
    values: ['2 years', '1 year', '1 year (AppleCare available)'],
  },
];
