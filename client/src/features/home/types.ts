export interface ProductItem {
  id: string;
  title: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  tag?: string;
  image: string;
}

export interface PromoSlide {
  id: string;
  title: string;
  headline: string;
  subheadline: string;
  image: string;
}

export interface CategoryCardItem {
  id: string;
  title: string;
  items: string;
  image: string;
}
