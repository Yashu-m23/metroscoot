import { useState } from 'react';
import starIconUrl from '@/assets/icons/star.svg';
import starHalfIconUrl from '@/assets/icons/star-half.svg';
import thumbsUpIconUrl from '@/assets/icons/thumbs-up.svg';
import type { RatingBreakdown, ReviewItem } from '../types';

interface ProductReviewsProps {
  rating: number;
  reviewCount: number;
  breakdown: RatingBreakdown[];
  reviews: ReviewItem[];
}

const renderStars = (rating: number) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: fullStars }).map((_, index) => (
        <img key={`full-${index}`} src={starIconUrl} alt="" className="h-5 w-5" />
      ))}
      {hasHalf ? <img src={starHalfIconUrl} alt="" className="h-5 w-5" /> : null}
      {Array.from({ length: 5 - fullStars - (hasHalf ? 1 : 0) }).map((_, index) => (
        <img key={`empty-${index}`} src={starIconUrl} alt="" className="h-5 w-5 opacity-30" />
      ))}
    </div>
  );
};

export const ProductReviews = ({
  rating,
  reviewCount,
  breakdown,
  reviews,
}: ProductReviewsProps) => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'faqs'>('reviews');

  return (
    <section className="mt-12 rounded-[12px] border border-border bg-white">
      <div className="flex items-center gap-8 border-b border-border px-6 py-4">
        <button
          type="button"
          className={activeTab === 'reviews' ? 'text-primary' : 'text-text-tertiary'}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
        <button
          type="button"
          className={activeTab === 'faqs' ? 'text-primary' : 'text-text-tertiary'}
          onClick={() => setActiveTab('faqs')}
        >
          FAQs
        </button>
      </div>
      {activeTab === 'reviews' ? (
        <div className="px-6 py-8">
          <h3 className="text-lg font-semibold text-text-primary">Customer Reviews</h3>
          <div className="mt-6 grid gap-8 rounded-[12px] border border-border p-6 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-2">
              <p className="text-5xl font-semibold text-[#1E5EFF]">{rating.toFixed(1)}</p>
              {renderStars(rating)}
              <p className="text-sm text-text-tertiary">Based on {reviewCount} reviews</p>
            </div>
            <div className="space-y-3">
              {breakdown.map(item => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 text-sm text-text-tertiary"
                >
                  <span className="w-12">{item.label}</span>
                  <div className="h-2 flex-1 rounded-full bg-[#E5E7EB]">
                    <div
                      className="h-2 rounded-full bg-[#FACC15]"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <span className="w-10 text-right">{item.percent}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-6 space-y-6">
            {reviews.map(review => (
              <div key={review.id} className="rounded-[12px] border border-border p-6">
                <div className="flex items-center gap-3 text-sm">
                  <p className="font-semibold text-text-primary">{review.author}</p>
                  <span className="rounded-full bg-[#16A34A] px-3 py-1 text-xs text-white">
                    Verified Purchase
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-3 text-sm text-text-tertiary">
                  {renderStars(review.rating)}
                  <span>{review.date}</span>
                </div>
                <h4 className="mt-3 font-semibold text-text-primary">{review.title}</h4>
                <p className="mt-2 text-sm text-text-secondary">{review.body}</p>
                <button
                  type="button"
                  className="mt-4 flex items-center gap-2 text-sm text-text-tertiary"
                >
                  <img src={thumbsUpIconUrl} alt="" aria-hidden="true" className="h-4 w-4" />
                  Helpful ({review.helpful})
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-6 py-8 text-sm text-text-tertiary">No FAQs added yet.</div>
      )}
    </section>
  );
};

export default ProductReviews;
