import { Button } from '@/design-system';

export const CategorySupportBanner = () => {
  return (
    <section className="pt-10">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[14px] border border-border bg-[#E7F1FF] px-8 py-8 lg:flex-row lg:items-center">
        <div>
          <h3 className="text-2xl font-semibold text-text-primary">
            Can&apos;t find what you&apos;re looking for?
          </h3>
          <p className="mt-2 text-sm text-text-secondary">
            Browse our full electronics collection or contact our experts for help
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="ghost"
            className="h-[52px] rounded-[8px] border-2 border-primary px-6 text-primary"
          >
            Contact Support
          </Button>
          <Button className="h-[52px] rounded-[8px] px-6">Browse All Products</Button>
        </div>
      </div>
    </section>
  );
};

export default CategorySupportBanner;
