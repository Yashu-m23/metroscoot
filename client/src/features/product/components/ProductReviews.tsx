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
  isLoading?: boolean;
  error?: string | null;
  isFormEnabled?: boolean;
  isSubmitting?: boolean;
  onSubmit?: (payload: { rating: number; reviewText: string }) => Promise<void>;
  onSignIn?: () => void;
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
  isLoading = false,
  error = null,
  isFormEnabled = false,
  isSubmitting = false,
  onSubmit,
  onSignIn,
}: ProductReviewsProps) => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'faqs'>('reviews');
  const [selectedRating, setSelectedRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!onSubmit) return;
    if (!reviewText.trim()) {
      setFormError('Please enter your review.');
      return;
    }
    setFormError(null);
    try {
      await onSubmit({ rating: selectedRating, reviewText: reviewText.trim() });
      setReviewText('');
      setSelectedRating(5);
    } catch {
      setFormError('Unable to submit review. Please try again.');
    }
  };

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
          <div className="mt-6 rounded-[12px] border border-border p-6">
            <h4 className="text-base font-semibold text-text-primary">Write a review</h4>
            {isFormEnabled ? (
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-text-tertiary">Your rating</span>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map(value => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setSelectedRating(value)}
                        className={
                          value <= selectedRating ? 'text-[#FACC15]' : 'text-text-tertiary'
                        }
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  className="h-28 w-full rounded-[10px] border border-border bg-white p-3 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Share your experience..."
                  value={reviewText}
                  onChange={event => setReviewText(event.target.value)}
                />
                {formError ? <p className="text-sm text-error">{formError}</p> : null}
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="rounded-[8px] bg-primary px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            ) : (
              <div className="mt-3 flex items-center gap-3 text-sm text-text-tertiary">
                <span>Sign in to write a review.</span>
                {onSignIn ? (
                  <button type="button" onClick={onSignIn} className="font-semibold text-primary">
                    Sign In
                  </button>
                ) : null}
              </div>
            )}
          </div>
          {isLoading ? (
            <div className="mt-6 text-sm text-text-tertiary">Loading reviews...</div>
          ) : null}
          {error ? <div className="mt-6 text-sm text-text-tertiary">{error}</div> : null}
          <div className="mt-6 space-y-6">
            {reviews.length === 0 && !isLoading ? (
              <div className="rounded-[12px] border border-border p-6 text-sm text-text-tertiary">
                No reviews yet. Be the first to review this product.
              </div>
            ) : (
              reviews.map(review => (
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
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="px-6 py-8 text-sm text-text-tertiary">No FAQs added yet.</div>
      )}
    </section>
  );
};

export default ProductReviews;
