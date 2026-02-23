import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCategoryState } from '@/features/category/hooks';
import { ShopShell } from '@/features/home/components/ShopShell';
import { footerCategories } from '@/features/home/mockData';
import { useProductState } from '../hooks/useProductState';
import { productDetail, ratingBreakdown, reviews, recentlyViewed } from '../mockData';
import ProductView from '../components/ProductView';
import { useProductQuery } from '@/features/products';
import { addRecentlyViewed } from '@/utils/recentlyViewed';
import { addToCart, addToWishlist } from '@/api-sdk/sdk.gen';
import { useAddProductReviewMutation, useProductReviewsQuery } from '../hooks/useProductReviews';
import { getAuthToken } from '@/utils/authToken';

export const ProductContainer = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [showSignInToast, setShowSignInToast] = useState(false);
  const stockOverride = searchParams.get('stock');
  const isGuest = searchParams.get('guest') === '1';
  const isAuthed = Boolean(getAuthToken());
  const numericId = id ? Number(id) : undefined;
  const shouldUseApi = Number.isFinite(numericId);
  const productQuery = useProductQuery(shouldUseApi ? Number(numericId) : undefined);
  const reviewsQuery = useProductReviewsQuery(shouldUseApi ? Number(numericId) : undefined);
  const addReviewMutation = useAddProductReviewMutation(
    shouldUseApi ? Number(numericId) : undefined
  );
  const queryClient = useQueryClient();
  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!numericId || !Number.isFinite(numericId)) {
        return;
      }
      await addToCart({
        body: {
          product_id: Number(numericId),
          quantity: 1,
        },
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
  const addToWishlistMutation = useMutation({
    mutationFn: async () => {
      if (!numericId || !Number.isFinite(numericId)) {
        return;
      }
      await addToWishlist({
        body: {
          product_id: Number(numericId),
        },
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });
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

  const formattedReviews = useMemo(() => {
    if (!reviewsQuery.data || !shouldUseApi) return reviews;
    return reviewsQuery.data.map(review => ({
      id: review.id.toString(),
      author: review.reviewer_name || 'Anonymous',
      date: new Date(review.created_at).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      rating: review.rating,
      title: review.review_text.split('. ')[0]?.slice(0, 60) || 'Review',
      body: review.review_text,
      helpful: 0,
    }));
  }, [reviewsQuery.data, shouldUseApi]);

  const reviewBreakdown = useMemo(() => {
    if (!shouldUseApi || formattedReviews.length === 0) return ratingBreakdown;
    const total = formattedReviews.length;
    return [5, 4, 3, 2, 1].map(star => {
      const count = formattedReviews.filter(item => item.rating === star).length;
      return {
        label: `${star} star`,
        percent: total === 0 ? 0 : Math.round((count / total) * 100),
      };
    });
  }, [formattedReviews, shouldUseApi]);

  useEffect(() => {
    if (shouldUseApi && productQuery.isLoading) {
      return;
    }

    addRecentlyViewed({
      id: resolvedProduct.id,
      title: resolvedProduct.title,
      price: resolvedProduct.price,
    });
  }, [
    productQuery.isLoading,
    resolvedProduct.id,
    resolvedProduct.price,
    resolvedProduct.title,
    shouldUseApi,
  ]);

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
          breakdown={reviewBreakdown}
          reviews={formattedReviews}
          reviewsLoading={reviewsQuery.isLoading}
          reviewsError={reviewsQuery.error ? 'Failed to load reviews.' : null}
          isReviewFormEnabled={isAuthed && !isGuest}
          isReviewSubmitting={addReviewMutation.isPending}
          onSubmitReview={async payload => {
            await addReviewMutation.mutateAsync(payload);
          }}
          recentlyViewedViewAllHref={isGuest ? '/products?guest=1' : '/products'}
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
          onAddToWishlist={() => {
            if (isGuest) {
              setShowSignInToast(true);
              return;
            }
            if (shouldUseApi) {
              addToWishlistMutation.mutate();
            }
          }}
          onAddToCart={() => {
            if (isGuest) {
              setShowSignInToast(true);
              return;
            }
            if (shouldUseApi) {
              addToCartMutation.mutate();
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
          onAddToCompare={() => {
            if (isGuest) {
              setShowSignInToast(true);
              return;
            }
            const subParam = productQuery.data?.subcategory_name
              ? productQuery.data.subcategory_name.toLowerCase().replace(/\s+/g, '-')
              : resolvedProduct.title.toLowerCase().includes('laptop')
                ? 'laptops'
                : 'products';
            navigate(`/compare?sub=${subParam}`);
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
