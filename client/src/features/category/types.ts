export interface SubcategoryItem {
  id: string;
  title: string;
  items: string;
  image: string;
}

export interface CategoryProduct {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  tag?: string;
  image: string;
}

export interface CategoryPageData {
  slug: string;
  title: string;
  heroDescription: string;
  heroStats: string[];
  subcategories: SubcategoryItem[];
  featuredProducts: CategoryProduct[];
}

export type LaptopSortKey = 'price-asc' | 'price-desc' | 'popularity';

export interface LaptopFilterOption {
  id: string;
  label: string;
  count: number;
  keywords?: string[];
}

export interface LaptopFilterGroup {
  id: string;
  label: string;
  options: LaptopFilterOption[];
}

export interface LaptopProduct {
  id: string;
  title: string;
  brand: string;
  ram: string;
  storage: string;
  processor: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice?: number;
  discountPct?: number;
  tag?: string;
  outOfStock?: boolean;
  image: string;
  description?: string;
}
