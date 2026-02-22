import mainImg from '@/assets/images/product/main.jpg';
import thumb1 from '@/assets/images/product/thumb-1.jpg';
import thumb2 from '@/assets/images/product/thumb-2.jpg';
import thumb3 from '@/assets/images/product/thumb-3.jpg';
import thumb4 from '@/assets/images/product/thumb-4.jpg';
import recent1 from '@/assets/images/product/recent-1.jpg';
import recent2 from '@/assets/images/product/recent-2.jpg';
import recent3 from '@/assets/images/product/recent-3.jpg';
import recent4 from '@/assets/images/product/recent-4.jpg';
import type { ProductDetail, RatingBreakdown, ReviewItem, RecentlyViewedItem } from './types';

export const productDetail: ProductDetail = {
  id: 'dell-xps-15',
  title: 'Dell XPS 15 Professional Laptop',
  price: 1899.99,
  oldPrice: 2299.99,
  rating: 4.8,
  reviewCount: 542,
  discountLabel: '17% OFF',
  emiText: 'EMI starts at $179.17/month',
  stockText: 'In Stock • Ships in 2-3 business days',
  inStock: false,
  ramOptions: [
    { id: '8gb', label: '8GB', value: '8GB' },
    { id: '16gb', label: '16GB', value: '16GB' },
    { id: '32gb', label: '32GB', value: '32GB', disabled: true },
  ],
  storageOptions: [
    { id: '256gb', label: '256GB', value: '256GB' },
    { id: '512gb', label: '512GB', value: '512GB' },
    { id: '1024gb', label: '1024GB', value: '1024GB' },
  ],
  processorOptions: [
    { id: 'i5', label: 'Intel Core i5', value: 'Intel Core i5' },
    { id: 'i7', label: 'Intel Core i7', value: 'Intel Core i7' },
    { id: 'i9', label: 'Intel Core i9', value: 'Intel Core i9' },
  ],
  colors: [
    { id: 'space-gray', name: 'Space Gray', hex: '#5B5E63' },
    { id: 'silver', name: 'Silver', hex: '#D6D6D6' },
    { id: 'navy', name: 'Navy', hex: '#243B5A' },
  ],
  gallery: [mainImg, thumb1, thumb2, thumb3, thumb4],
};

export const ratingBreakdown: RatingBreakdown[] = [
  { label: '5 star', percent: 65 },
  { label: '4 star', percent: 20 },
  { label: '3 star', percent: 10 },
  { label: '2 star', percent: 3 },
  { label: '1 star', percent: 2 },
];

export const reviews: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'John Davidson',
    date: 'February 10, 2026',
    rating: 5,
    title: 'Excellent Performance for Development Work',
    body: 'This laptop has been perfect for my software development needs. The 16GB RAM handles multiple IDEs and browsers smoothly. Build quality is exceptional.',
    helpful: 24,
  },
  {
    id: 'rev-2',
    author: 'Sarah Chen',
    date: 'February 8, 2026',
    rating: 4,
    title: 'Great Laptop, Minor Battery Concerns',
    body: 'Love the display quality and keyboard feel. Performance is top-notch. Battery life could be better for intensive tasks, but overall very satisfied.',
    helpful: 18,
  },
  {
    id: 'rev-3',
    author: 'Michael Roberts',
    date: 'February 5, 2026',
    rating: 5,
    title: 'Best Laptop Purchase This Year',
    body: 'Upgraded from my 5-year-old laptop and the difference is night and day. Fast, quiet, and the screen is gorgeous. Highly recommend!',
    helpful: 31,
  },
];

export const recentlyViewed: RecentlyViewedItem[] = [
  {
    id: 'recent-1',
    title: 'Dell XPS 15 Professional Laptop',
    category: 'Laptops',
    rating: 4.8,
    price: 1499.99,
    oldPrice: 1799.99,
    image: recent1,
  },
  {
    id: 'recent-2',
    title: 'Wireless Gaming Mouse Pro',
    category: 'Accessories',
    rating: 4.6,
    price: 49.99,
    oldPrice: 69.99,
    image: recent2,
  },
  {
    id: 'recent-3',
    title: 'Mechanical Wireless Keyboard',
    category: 'Accessories',
    rating: 4.7,
    price: 89.99,
    oldPrice: 129.99,
    image: recent3,
  },
  {
    id: 'recent-4',
    title: 'Premium Laptop Backpack',
    category: 'Travel Essentials',
    rating: 4.8,
    price: 79.99,
    oldPrice: 99.99,
    image: recent4,
  },
];
