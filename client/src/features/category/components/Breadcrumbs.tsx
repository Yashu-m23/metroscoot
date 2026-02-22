import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  title: string;
  trail?: BreadcrumbItem[];
}

export const Breadcrumbs = ({ title, trail }: BreadcrumbsProps) => {
  const items = trail ?? [{ label: 'Home', to: '/' }, { label: title }];

  return (
    <div className="text-sm text-text-tertiary">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {item.to ? (
            <Link to={item.to} className="text-text-secondary hover:text-text-primary">
              {item.label}
            </Link>
          ) : (
            <span className="text-text-primary">{item.label}</span>
          )}
          {index < items.length - 1 ? <span className="mx-2 text-text-tertiary">&gt;</span> : null}
        </span>
      ))}
    </div>
  );
};

export default Breadcrumbs;
