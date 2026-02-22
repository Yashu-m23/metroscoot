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
