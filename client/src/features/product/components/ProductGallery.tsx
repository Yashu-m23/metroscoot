import clsx from 'clsx';

interface ProductGalleryProps {
  images: string[];
}

export const ProductGallery = ({ images }: ProductGalleryProps) => {
  return (
    <div className="rounded-[12px] border border-border bg-white p-6">
      <div className="flex h-[380px] items-center justify-center">
        <img src={images[0]} alt="Product" className="h-full w-full rounded-[12px] object-cover" />
      </div>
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
    </div>
  );
};

export default ProductGallery;
