interface ProductStockBarProps {
  inStock: boolean;
}

export const ProductStockBar = ({ inStock }: ProductStockBarProps) => {
  return (
    <div className="flex items-center justify-between rounded-[12px] bg-[#7F63D3] px-6 py-4 text-white">
      <h2 className="text-lg font-semibold">Stock Status</h2>
      <div className="flex items-center gap-3">
        {inStock ? (
          <button className="rounded-[8px] bg-white px-4 py-2 text-sm font-semibold text-primary">
            In stock
          </button>
        ) : null}
        <button
          className={
            inStock
              ? 'rounded-[8px] bg-white/20 px-4 py-2 text-sm font-semibold text-white'
              : 'rounded-[8px] bg-white px-4 py-2 text-sm font-semibold text-primary'
          }
        >
          Out of Stock
        </button>
        <button className="rounded-[8px] bg-white/20 px-4 py-2 text-sm font-semibold text-white">
          Low Stock
        </button>
      </div>
    </div>
  );
};

export default ProductStockBar;
