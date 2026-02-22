import { HeaderBar } from './HeaderBar';
import { SidebarCategories } from './SidebarCategories';
import { HeroBanner } from './HeroBanner';
import { FeaturedProducts } from './FeaturedProducts';
import { PromoSlider } from './PromoSlider';
import { CategoryGrid } from './CategoryGrid';
import { ImpactBanner } from './ImpactBanner';
import { TrendingProducts } from './TrendingProducts';
import { QuickAccess } from './QuickAccess';
import { Footer } from './Footer';
import type { CategoryCardItem, ProductItem, PromoSlide } from '../types';
import locationIconUrl from '@/assets/icons/location.svg';
import truckIconUrl from '@/assets/icons/truck.svg';
import offerIconUrl from '@/assets/icons/offer.svg';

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
    <div className="bg-[#F5F6FA]">
      <div className="h-[42px] bg-[#3F3F3F]">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 text-sm text-white/90">
          <span>Welcome to Shophub</span>
          <div className="flex items-center gap-6 text-white/80">
            <span className="flex items-center gap-2">
              <img src={locationIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              Deliver to 423651
            </span>
            <span className="flex items-center gap-2">
              <img src={truckIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              Track your order
            </span>
            <span className="flex items-center gap-2">
              <img src={offerIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
              All Offers
            </span>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-6 py-4">
        <HeaderBar />
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <SidebarCategories
            isCollapsed={state.isSidebarCollapsed}
            expandedCategory={state.expandedCategory}
            onToggleCollapse={() => state.setIsSidebarCollapsed(!state.isSidebarCollapsed)}
            onToggleCategory={state.toggleCategory}
          />
          <div className="flex-1">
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
          </div>
        </div>
      </div>
      <Footer categories={footerCategories} />
    </div>
  );
};

export default HomeView;
