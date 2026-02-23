import { Breadcrumbs } from '@/features/category/components/Breadcrumbs';

interface CompareHeaderProps {
  title: string;
  subcategoryHref?: string;
}

export const CompareHeader = ({ title, subcategoryHref }: CompareHeaderProps) => {
  return (
    <div className="space-y-3">
      <Breadcrumbs
        title="Compare"
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Electronics', to: '/category/electronics' },
          { label: title, to: subcategoryHref ?? '/category/electronics?sub=laptops' },
          { label: 'Compare' },
        ]}
      />
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-text-primary">Compare {title}</h1>
        <p className="text-sm text-text-tertiary">
          Side-by-side comparison to help you make the right choice
        </p>
      </div>
    </div>
  );
};

export default CompareHeader;
