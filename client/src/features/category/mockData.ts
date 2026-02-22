import laptopsImg from '@/assets/images/category/electronics/laptops.jpg';
import phonesImg from '@/assets/images/category/electronics/phones.jpg';
import tabletsImg from '@/assets/images/category/electronics/tablets.jpg';
import camerasImg from '@/assets/images/category/electronics/cameras.jpg';
import smartwearablesImg from '@/assets/images/category/electronics/smartwearables.jpg';
import macbookImg from '@/assets/images/category/electronics/macbook.jpg';
import gamingLaptopImg from '@/assets/images/category/electronics/gaming laptop.jpg';
import ultraSlimLaptopImg from '@/assets/images/category/electronics/ultra slim business laptop.jpg';
import premiumHeadphonesImg from '@/assets/images/category/electronics/premium wireless headphones.jpg';
import type { CategoryPageData } from './types';

export const electronicsCategoryData: CategoryPageData = {
  slug: 'electronics',
  title: 'Electronics',
  heroDescription:
    'Discover the latest tech gadgets, from cutting-edge laptops to smart wearables. Find everything you need to stay connected.',
  heroStats: ['1,765 Products', 'Free Shipping', '24/7 Support'],
  subcategories: [
    { id: 'laptops', title: 'Laptops', items: '342 items', image: laptopsImg },
    { id: 'phones', title: 'Phones', items: '568 items', image: phonesImg },
    { id: 'tablets', title: 'Tablets', items: '189 items', image: tabletsImg },
    { id: 'cameras', title: 'Cameras', items: '245 items', image: camerasImg },
    {
      id: 'smart-wearables',
      title: 'Smart Wearables',
      items: '421 items',
      image: smartwearablesImg,
    },
  ],
  featuredProducts: [
    {
      id: 'macbook',
      title: 'MacBook Pro 16" M3',
      price: 2499.99,
      oldPrice: 2799.99,
      rating: 4.8,
      reviews: 1240,
      tag: 'Best Seller',
      image: macbookImg,
    },
    {
      id: 'gaming-laptop',
      title: 'Gaming Laptop RTX 4070',
      price: 1899.99,
      oldPrice: 2299.99,
      rating: 4.6,
      reviews: 856,
      tag: '20% OFF',
      image: gamingLaptopImg,
    },
    {
      id: 'ultra-slim',
      title: 'Ultra Slim Business Laptop',
      price: 1299.99,
      oldPrice: 1599.99,
      rating: 4.7,
      reviews: 642,
      tag: 'New Arrival',
      image: ultraSlimLaptopImg,
    },
    {
      id: 'premium-headphones',
      title: 'Premium Wireless Headphones',
      price: 299.99,
      oldPrice: 399.99,
      rating: 4.9,
      reviews: 1450,
      tag: 'Top Rated',
      image: premiumHeadphonesImg,
    },
  ],
};
