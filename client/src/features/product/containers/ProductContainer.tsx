import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useCategoryState } from '@/features/category/hooks';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useProductState } from '../hooks/useProductState';
import { productDetail, ratingBreakdown, reviews, recentlyViewed } from '../mockData';
import ProductView from '../components/ProductView';

export const ProductContainer = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showSignInToast, setShowSignInToast] = useState(false);
  const stockOverride = searchParams.get('stock');
  const isGuest = searchParams.get('guest') === '1';
  const stockStatus =
    stockOverride === 'low'
      ? 'low'
      : stockOverride === 'out'
        ? 'out'
        : stockOverride === 'in'
          ? 'in'
          : productDetail.inStock
            ? 'in'
            : 'out';
  const resolvedProduct = {
    ...productDetail,
    inStock: stockStatus !== 'out',
  };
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
    </ShopShell>
  );
};

export default ProductContainer;
