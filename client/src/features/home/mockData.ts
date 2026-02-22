import headphonesImg from '@/assets/images/home/headphones.jpg';
import watchImg from '@/assets/images/home/watch.jpg';
import sneakersImg from '@/assets/images/home/sneakers.jpg';
import cameraImg from '@/assets/images/home/camera.jpg';
import smartwatchImg from '@/assets/images/home/smartwatch.png';

export const featuredProducts = [
  {
    id: 'p1',
    title: 'Premium Wireless Headphones',
    price: 299.99,
    oldPrice: 349.99,
    rating: 4.8,
    reviews: 1240,
    tag: 'Best Seller',
    image: headphonesImg,
  },
  {
    id: 'p2',
    title: 'Luxury Smart Watch Pro',
    price: 449.99,
    rating: 4.6,
    reviews: 856,
    tag: 'New',
    image: watchImg,
  },
  {
    id: 'p3',
    title: 'Premium Designer Sneakers',
    price: 189.99,
    oldPrice: 239.99,
    rating: 4.9,
    reviews: 2103,
    tag: 'Limited',
    image: sneakersImg,
  },
  {
    id: 'p4',
    title: 'Laptop Professional Sleek',
    price: 5499.99,
    rating: 4.7,
    reviews: 432,
    tag: 'Limited',
    image: cameraImg,
  },
];

export const trendingProducts = [
  {
    id: 't1',
    title: 'Premium Wireless Headphones',
    price: 299.99,
    oldPrice: 349.99,
    rating: 4.8,
    reviews: 1240,
    image: headphonesImg,
  },
  {
    id: 't2',
    title: 'Luxury Smart Watch Pro',
    price: 449.99,
    rating: 4.6,
    reviews: 856,
    image: watchImg,
  },
  {
    id: 't3',
    title: 'Premium Designer Sneakers',
    price: 189.99,
    oldPrice: 239.99,
    rating: 4.9,
    reviews: 2103,
    image: sneakersImg,
  },
  {
    id: 't4',
    title: 'Professional DSLR Camera Kit',
    price: 1299.99,
    rating: 4.7,
    reviews: 432,
    image: cameraImg,
  },
];

export const categoryCards = [
  {
    id: 'c1',
    title: 'Electronics',
    items: '1245 items',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c2',
    title: 'Fashion',
    items: '3567 items',
    image:
      'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c3',
    title: 'Accessories',
    items: '892 items',
    image:
      'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c4',
    title: 'Sports',
    items: '678 items',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c5',
    title: 'Gaming',
    items: '1432 items',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'c6',
    title: "Men's Style",
    items: '2134 items',
    image:
      'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=700&q=80',
  },
];

export const promoSlides = [
  {
    id: 's1',
    title: 'Best Deal Online on smart watches',
    headline: 'SMART WEARABLE.',
    subheadline: 'UP to 80% OFF',
    image: smartwatchImg,
  },
  {
    id: 's2',
    title: 'Mega Deals for sound lovers',
    headline: 'AUDIO PRO.',
    subheadline: 'UP to 60% OFF',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 's3',
    title: 'Upgrade your workspace',
    headline: 'PRO GEAR.',
    subheadline: 'UP to 40% OFF',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
  },
];

export const quickAccess = [
  {
    id: 'q1',
    title: 'Your Orders',
    icon: 'box',
    items: [
      { label: 'Wireless Headphones', meta: 'Feb 14', status: 'Delivered' },
      { label: 'Smart Watch', meta: 'Feb 16', status: 'In Transit' },
      { label: 'Designer Sneakers', meta: 'Feb 16', status: 'Processing' },
    ],
    linkText: 'View all orders',
  },
  {
    id: 'q2',
    title: 'Recently Viewed',
    icon: 'clock',
    items: [
      { label: 'Professional Camera', price: '$1299.99' },
      { label: 'Travel Backpack', price: '$129.99' },
      { label: 'Gaming Console', price: '$499.99' },
    ],
    linkText: 'View history',
  },
  {
    id: 'q3',
    title: 'Cart Items',
    icon: 'cart',
    items: [
      { label: 'Wireless Headphones', meta: 'Qty: 1', price: '$279.99' },
      { label: 'Designer Sunglasses', meta: 'Qty: 2', price: '$199.99' },
    ],
  },
];

export const footerCategories = [
  'Staples',
  'Beverages',
  'Personal Care',
  'Home Care',
  'Baby Care',
  'Vegetables & Fruits',
  'Snacks & Foods',
  'Dairy & Bakery',
];
