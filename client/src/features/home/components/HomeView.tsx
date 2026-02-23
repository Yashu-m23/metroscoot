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
  featuredViewAllHref: string;
  trendingViewAllHref: string;
  categoryCards: CategoryCardItem[];
  promoSlides: PromoSlide[];
  quickAccess: {
    id: string;
    title: string;
    icon: string;
    items: { label: string; meta?: string; price?: string; status?: string }[];
    linkText?: string;
    emptyMessage?: string;
  }[];
  footerCategories: string[];
  onProductClick: (id: string) => void;
  onExploreCategory: (slug: string) => void;
  statusMessage?: string;
  onRetry?: () => void;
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
  featuredViewAllHref,
  trendingViewAllHref,
  categoryCards,
  promoSlides,
  quickAccess,
  footerCategories,
  onProductClick,
  onExploreCategory,
  statusMessage,
  onRetry,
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
      {statusMessage ? (
        <div className="mx-auto mt-4 max-w-[1189px] rounded-[10px] border border-border bg-white px-4 py-3 text-sm text-text-tertiary">
          {statusMessage}{' '}
          {onRetry ? (
            <button type="button" onClick={onRetry} className="font-semibold text-primary">
              Retry
            </button>
          ) : null}
        </div>
      ) : null}
      <HeroBanner onExplore={() => onExploreCategory('electronics')} />
      <FeaturedProducts
        items={featuredProducts}
        favoriteIds={state.favoriteIds}
        onToggleFavorite={state.toggleFavorite}
        onProductClick={onProductClick}
        viewAllHref={featuredViewAllHref}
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
        onProductClick={onProductClick}
        viewAllHref={trendingViewAllHref}
      />
      <QuickAccess items={quickAccess} />
    </ShopShell>
  );
};

export default HomeView;
