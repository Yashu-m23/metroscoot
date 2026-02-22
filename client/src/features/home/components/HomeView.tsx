import { HeroBanner } from './HeroBanner';
import { FeaturedProducts } from './FeaturedProducts';
import { PromoSlider } from './PromoSlider';
import { CategoryGrid } from './CategoryGrid';
import { ImpactBanner } from './ImpactBanner';
import { TrendingProducts } from './TrendingProducts';
import { QuickAccess } from './QuickAccess';
import { ShopShell } from './ShopShell';
import type { CategoryCardItem, ProductItem, PromoSlide } from '../types';

interface HomeViewProps {
  featuredProducts: ProductItem[];
  trendingProducts: ProductItem[];
  categoryCards: CategoryCardItem[];
  promoSlides: PromoSlide[];
  quickAccess: {
    id: string;
    title: string;
    icon: string;
    items: { label: string; meta?: string; price?: string; status?: string }[];
    linkText?: string;
  }[];
  footerCategories: string[];
  state: {
    isSidebarCollapsed: boolean;
    setIsSidebarCollapsed: (value: boolean) => void;
    expandedCategory: string;
    toggleCategory: (category: string) => void;
    promoIndex: number;
    nextPromo: (count: number) => void;
    prevPromo: (count: number) => void;
    favoriteIds: Set<string>;
    toggleFavorite: (id: string) => void;
  };
}

export const HomeView = ({
  featuredProducts,
  trendingProducts,
  categoryCards,
  promoSlides,
  quickAccess,
  footerCategories,
  state,
}: HomeViewProps) => {
  return (
    <ShopShell
      isSidebarCollapsed={state.isSidebarCollapsed}
      expandedCategory={state.expandedCategory}
      onToggleCollapse={() => state.setIsSidebarCollapsed(!state.isSidebarCollapsed)}
      onToggleCategory={state.toggleCategory}
      footerCategories={footerCategories}
    >
      <HeroBanner />
      <FeaturedProducts
        items={featuredProducts}
        favoriteIds={state.favoriteIds}
        onToggleFavorite={state.toggleFavorite}
      />
      <PromoSlider
        slides={promoSlides}
        activeIndex={state.promoIndex}
        onPrev={() => state.prevPromo(promoSlides.length)}
        onNext={() => state.nextPromo(promoSlides.length)}
      />
      <CategoryGrid items={categoryCards} />
      <ImpactBanner />
      <TrendingProducts
        items={trendingProducts}
        favoriteIds={state.favoriteIds}
        onToggleFavorite={state.toggleFavorite}
      />
      <QuickAccess items={quickAccess} />
    </ShopShell>
  );
};

export default HomeView;
