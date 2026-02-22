import { Breadcrumbs } from '@/features/category/components/Breadcrumbs';
import type { ProductDetail, RatingBreakdown, ReviewItem, RecentlyViewedItem } from '../types';
import ProductStockBar from './ProductStockBar';
import AddToCartToast from './AddToCartToast';
import ProductGallery from './ProductGallery';
import ProductInfo from './ProductInfo';
import DeliveryCheck from './DeliveryCheck';
import ProductActions from './ProductActions';
import ProductBenefits from './ProductBenefits';
import ProductReviews from './ProductReviews';
import RecentlyViewed from './RecentlyViewed';
import type { ProductVariantOption } from '../types';

interface ProductViewProps {
  product: ProductDetail;
  stockStatus: 'in' | 'out' | 'low';
  breakdown: RatingBreakdown[];
  reviews: ReviewItem[];
  recentlyViewed: RecentlyViewedItem[];
  selectedRam: ProductVariantOption;
  selectedStorage: ProductVariantOption;
  selectedProcessor: ProductVariantOption;
  selectedColorId: string;
  showToast: boolean;
  onSelectRam: (option: ProductVariantOption) => void;
  onSelectStorage: (option: ProductVariantOption) => void;
  onSelectProcessor: (option: ProductVariantOption) => void;
  onSelectColor: (id: string) => void;
  onAddToCart: () => void;
  onCloseToast: () => void;
}

export const ProductView = ({
  product,
  stockStatus,
  breakdown,
  reviews,
  recentlyViewed,
  selectedRam,
  selectedStorage,
  selectedProcessor,
  selectedColorId,
  showToast,
  onSelectRam,
  onSelectStorage,
  onSelectProcessor,
  onSelectColor,
  onAddToCart,
  onCloseToast,
}: ProductViewProps) => {
  return (
    <div className="mx-auto max-w-[1183px] px-6 py-6">
      <ProductStockBar stockStatus={stockStatus} />
      <div className="relative mt-4">
        <AddToCartToast isOpen={showToast} onClose={onCloseToast} />
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[540px_1fr]">
        <div className="space-y-4">
          <Breadcrumbs
            title="Dell XPS 15"
            trail={[
              { label: 'Home', to: '/' },
              { label: 'Electronics', to: '/category/electronics' },
              { label: 'Laptops', to: '/category/electronics?sub=laptops' },
              { label: 'Dell XPS 15' },
            ]}
          />
          <ProductGallery images={product.gallery} stockStatus={stockStatus} />
        </div>
        <div className="space-y-6">
          <ProductInfo
            product={product}
            stockStatus={stockStatus}
            selectedRam={selectedRam}
            selectedStorage={selectedStorage}
            selectedProcessor={selectedProcessor}
            selectedColorId={selectedColorId}
            onSelectRam={onSelectRam}
            onSelectStorage={onSelectStorage}
            onSelectProcessor={onSelectProcessor}
            onSelectColor={onSelectColor}
          />
          <div className="space-y-6">
            {stockStatus === 'in' ? <DeliveryCheck /> : null}
            <ProductActions onAddToCart={onAddToCart} stockStatus={stockStatus} />
            {stockStatus === 'in' ? <ProductBenefits /> : null}
          </div>
        </div>
      </div>
      {stockStatus === 'in' ? (
        <ProductReviews
          rating={product.rating}
          reviewCount={product.reviewCount}
          breakdown={breakdown}
          reviews={reviews}
        />
      ) : null}
      {stockStatus === 'in' ? (
        <RecentlyViewed
          items={recentlyViewed}
          onItemClick={() => {
            // placeholder
          }}
          onLike={() => {
            // placeholder
          }}
        />
      ) : null}
    </div>
  );
};

export default ProductView;
