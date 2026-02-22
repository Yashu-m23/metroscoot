export interface ProductVariantOption {
  id: string;
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ProductDetail {
  id: string;
  title: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviewCount: number;
  discountLabel: string;
  emiText: string;
  stockText: string;
  inStock: boolean;
  ramOptions: ProductVariantOption[];
  storageOptions: ProductVariantOption[];
  processorOptions: ProductVariantOption[];
  colors: { id: string; name: string; hex: string }[];
  gallery: string[];
}

export interface RatingBreakdown {
  label: string;
  percent: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  helpful: number;
}

export interface RecentlyViewedItem {
  id: string;
  title: string;
  category: string;
  rating: number;
  price: number;
  oldPrice?: number;
  image: string;
}
