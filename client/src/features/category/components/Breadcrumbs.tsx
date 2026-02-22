import { Link } from 'react-router-dom';

interface BreadcrumbsProps {
  title: string;
}

export const Breadcrumbs = ({ title }: BreadcrumbsProps) => {
  return (
    <div className="text-sm text-text-tertiary">
      <Link to="/" className="text-text-secondary hover:text-text-primary">
        Home
      </Link>
      <span className="mx-2 text-text-tertiary">&gt;</span>
      <span className="text-text-primary">{title}</span>
    </div>
  );
};

export default Breadcrumbs;
