import clsx from 'clsx';
import categoryBoxUrl from '@/assets/icons/category-box.svg';
import categoryChairUrl from '@/assets/icons/category-chair.svg';
import categoryHomeUrl from '@/assets/icons/category-home.svg';
import categoryPlaneUrl from '@/assets/icons/category-plane.svg';
import categoryTagUrl from '@/assets/icons/category-tag.svg';
import chevronDownUrl from '@/assets/icons/chevron-down.svg';
import collapseLeftUrl from '@/assets/icons/collapse-left.svg';
import { Link } from 'react-router-dom';
import { IconCircleButton } from '@/design-system';

interface SidebarCategoriesProps {
  isCollapsed: boolean;
  expandedCategory: string;
  onToggleCollapse: () => void;
  onToggleCategory: (category: string) => void;
}

const categories = [
  {
    name: 'Electronics',
    icon: categoryBoxUrl,
    children: ['Laptop', 'Tab', 'Phone'],
  },
  { name: 'Furniture', icon: categoryChairUrl },
  { name: 'Home Essentials', icon: categoryHomeUrl },
  { name: 'Travel Essentials', icon: categoryPlaneUrl },
  { name: 'Accessories', icon: categoryTagUrl },
];

export const SidebarCategories = ({
  isCollapsed,
  expandedCategory,
  onToggleCollapse,
  onToggleCategory,
}: SidebarCategoriesProps) => {
  return (
    <aside
      className={clsx(
        'relative w-full rounded-[16px] border border-border bg-white p-6 shadow-sm transition-all lg:w-auto',
        isCollapsed ? 'lg:w-[80px]' : 'lg:w-[267px]'
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className={clsx('text-lg font-semibold text-text-primary', isCollapsed && 'sr-only')}>
          ShopHub
        </h2>
        <IconCircleButton
          aria-label="Collapse"
          size="sm"
          onClick={onToggleCollapse}
          className="!bg-primary text-white shadow-[0px_6px_12px_rgba(0,0,0,0.15)]"
        >
          <img
            src={collapseLeftUrl}
            alt=""
            aria-hidden="true"
            className={clsx('h-4 w-4', isCollapsed && 'rotate-180')}
          />
        </IconCircleButton>
      </div>
      <p
        className={clsx(
          'mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-text-tertiary',
          isCollapsed && 'sr-only'
        )}
      >
        Categories
      </p>
      <div className="mt-4 space-y-2">
        {categories.map(category => {
          const isExpanded = expandedCategory === category.name;
          return (
            <div key={category.name}>
              <button
                type="button"
                onClick={() => onToggleCategory(category.name)}
                className={clsx(
                  'flex w-full items-center justify-between rounded-[10px] px-3 py-2 text-sm font-medium',
                  isExpanded ? 'bg-primary/10 text-primary' : 'text-text-secondary'
                )}
              >
                <span className="flex items-center gap-3">
                  <img src={category.icon} alt="" aria-hidden="true" className="h-4 w-4" />
                  {category.name === 'Electronics' ? (
                    <Link
                      to="/category/electronics"
                      className={clsx(isCollapsed && 'sr-only')}
                      onClick={event => event.stopPropagation()}
                    >
                      {category.name}
                    </Link>
                  ) : (
                    <span className={clsx(isCollapsed && 'sr-only')}>{category.name}</span>
                  )}
                </span>
                <img
                  src={chevronDownUrl}
                  alt=""
                  aria-hidden="true"
                  className={clsx(
                    'h-4 w-4 transition-transform',
                    isExpanded ? 'rotate-180' : 'rotate-0',
                    isCollapsed && 'hidden'
                  )}
                />
              </button>
              {category.children && isExpanded && !isCollapsed ? (
                <div className="ml-10 mt-2 space-y-2 text-sm text-text-secondary">
                  {category.children.map(child => {
                    const childSlug =
                      child.toLowerCase() === 'laptop' ? 'laptops' : child.toLowerCase();
                    return (
                      <Link
                        key={child}
                        to={`/category/electronics?sub=${childSlug}`}
                        className="block w-full text-left"
                      >
                        {child}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default SidebarCategories;
