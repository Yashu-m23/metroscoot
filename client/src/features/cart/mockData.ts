import productImg from '@/assets/images/cart/dell-xps.jpg';

export const cartItem = {
  id: 'dell-xps-15',
  title: 'Dell XPS 15 Professional Laptop',
  image: productImg,
  ram: '16GB',
  processor: 'Intel Core i7',
  storage: '512GB SSD',
  color: 'Space Gray',
  price: 2149.99,
  oldPrice: 2579.99,
  savings: 430,
};

export const couponCodes = ['SAVE10', 'SAVE15', 'WELCOME20'];

export const orderSummaryDefaults = {
  taxRate: 0.08,
  shippingLabel: 'FREE',
};
