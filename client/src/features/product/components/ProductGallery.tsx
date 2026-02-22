import clsx from 'clsx';

import boxOutlineUrl from '@/assets/icons/box-outline.svg';

interface ProductGalleryProps {
  images: string[];
  inStock: boolean;
}

export const ProductGallery = ({ images, inStock }: ProductGalleryProps) => {
  return (
    <div className="rounded-[12px] border border-border bg-white p-6">
      <div className="relative flex h-[380px] items-center justify-center">
        <img
          src={images[0]}
          alt="Product"
          className="h-full w-full rounded-[12px] object-cover"
          style={{ opacity: inStock ? 1 : 0.4 }}
        />
        {!inStock ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-text-secondary">
            <img src={boxOutlineUrl} alt="" aria-hidden="true" className="h-12 w-12" />
            <p className="mt-2 text-lg font-semibold text-text-primary">Out of Stock</p>
            <p className="text-sm text-text-tertiary">Get notified when available</p>
          </div>
        ) : null}
      </div>
      {inStock ? (
        <div className="mt-4 flex gap-3">
          {images.slice(0, 5).map((image, index) => (
            <button
              key={image}
              type="button"
              className={clsx(
                'h-20 w-20 overflow-hidden rounded-[8px] border',
                index === 0 ? 'border-primary' : 'border-border'
              )}
            >
              <img src={image} alt="Thumbnail" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default ProductGallery;
