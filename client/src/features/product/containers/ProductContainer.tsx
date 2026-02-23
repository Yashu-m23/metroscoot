import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useCategoryState } from '@/features/category/hooks';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useProductState } from '../hooks/useProductState';
import { productDetail, ratingBreakdown, reviews, recentlyViewed } from '../mockData';
import ProductView from '../components/ProductView';
import { useProductQuery } from '@/features/products';

export const ProductContainer = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showSignInToast, setShowSignInToast] = useState(false);
  const stockOverride = searchParams.get('stock');
  const isGuest = searchParams.get('guest') === '1';
  const numericId = id ? Number(id) : undefined;
  const shouldUseApi = Number.isFinite(numericId);
  const productQuery = useProductQuery(shouldUseApi ? Number(numericId) : undefined);
  const baseStockStatus = useMemo(() => {
    if (productQuery.data && shouldUseApi) {
      return productQuery.data.stock > 0 ? 'in' : 'out';
    }
    return productDetail.inStock ? 'in' : 'out';
  }, [productQuery.data, shouldUseApi]);

  const stockStatus =
    stockOverride === 'low'
      ? 'low'
      : stockOverride === 'out'
        ? 'out'
        : stockOverride === 'in'
          ? 'in'
          : baseStockStatus;
  const resolvedProduct = useMemo(() => {
    if (productQuery.data && shouldUseApi) {
      const product = productQuery.data;
      const originalPrice = product.original_price ?? product.price;
      const discountPct =
        originalPrice > product.price
          ? Math.round(((originalPrice - product.price) / originalPrice) * 100)
          : 0;
      const discountLabel = discountPct > 0 ? `${discountPct}% OFF` : productDetail.discountLabel;

      return {
        ...productDetail,
        id: product.id.toString(),
        title: product.name,
        price: product.price,
        oldPrice: originalPrice,
        rating: product.rating ?? 0,
        reviewCount: product.review_count ?? 0,
        discountLabel,
        inStock: product.stock > 0,
        gallery: product.image_url
          ? [product.image_url, ...productDetail.gallery.slice(1)]
          : productDetail.gallery,
      };
    }

    return {
      ...productDetail,
      inStock: stockStatus !== 'out',
    };
  }, [productQuery.data, shouldUseApi, stockStatus]);
  const state = useProductState(resolvedProduct);
  const categoryState = useCategoryState();

  return (
    <ShopShell
      isSidebarCollapsed={categoryState.isSidebarCollapsed}
      expandedCategory={categoryState.expandedCategory}
      onToggleCollapse={() =>
        categoryState.setIsSidebarCollapsed(!categoryState.isSidebarCollapsed)
      }
      onToggleCategory={categoryState.toggleCategory}
      footerCategories={footerCategories}
    >
      {productQuery.isLoading ? (
        <div className="mx-auto max-w-[1183px] px-6 py-10 text-sm text-text-tertiary">
          Loading product...
        </div>
      ) : productQuery.error ? (
        <div className="mx-auto max-w-[1183px] px-6 py-10 text-sm text-text-tertiary">
          Failed to load product.{' '}
          <button
            type="button"
            onClick={() => productQuery.refetch()}
            className="font-semibold text-primary"
          >
            Retry
          </button>
        </div>
      ) : (
        <ProductView
          product={resolvedProduct}
          stockStatus={stockStatus}
          breakdown={ratingBreakdown}
          reviews={reviews}
          recentlyViewed={recentlyViewed}
          selectedRam={state.selectedRam}
          selectedStorage={state.selectedStorage}
          selectedProcessor={state.selectedProcessor}
          selectedColorId={state.selectedColor.id}
          showToast={state.showToast}
          showSignInToast={showSignInToast}
          onSelectRam={state.setSelectedRam}
          onSelectStorage={state.setSelectedStorage}
          onSelectProcessor={state.setSelectedProcessor}
          onSelectColor={id =>
            state.setSelectedColor(resolvedProduct.colors.find(color => color.id === id)!)
          }
          onAddToCart={() => {
            if (isGuest) {
              setShowSignInToast(true);
              return;
            }
            state.setShowToast(true);
          }}
          onBuyNow={() => {
            if (isGuest) {
              setShowSignInToast(true);
              return;
            }
            // placeholder
          }}
          onCloseToast={() => state.setShowToast(false)}
          onCloseSignInToast={() => setShowSignInToast(false)}
          onSignIn={() => navigate('/signin')}
        />
      )}
    </ShopShell>
  );
};

export default ProductContainer;
