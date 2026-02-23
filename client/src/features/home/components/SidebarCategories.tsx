import clsx from 'clsx';
import categoryBoxUrl from '@/assets/icons/category-box.svg';
import categoryChairUrl from '@/assets/icons/category-chair.svg';
import categoryHomeUrl from '@/assets/icons/category-home.svg';
import categoryPlaneUrl from '@/assets/icons/category-plane.svg';
import categoryTagUrl from '@/assets/icons/category-tag.svg';
import chevronDownUrl from '@/assets/icons/chevron-down.svg';
import collapseLeftUrl from '@/assets/icons/collapse-left.svg';
import { Link, useSearchParams } from 'react-router-dom';
import { IconCircleButton } from '@/design-system';
import { useCategoriesQuery } from '@/features/products';
import { useQuery } from '@tanstack/react-query';
import { listSubCategories } from '@/api-sdk/sdk.gen';

interface SidebarCategoriesProps {
  isCollapsed: boolean;
  expandedCategory: string;
  onToggleCollapse: () => void;
  onToggleCategory: (category: string) => void;
}

const iconMap: Record<string, string> = {
  electronics: categoryBoxUrl,
  furniture: categoryChairUrl,
  'home essentials': categoryHomeUrl,
  'travel essentials': categoryPlaneUrl,
  accessories: categoryTagUrl,
};

const slugify = (value: string) => value.toLowerCase().replace(/\s+/g, '-');

export const SidebarCategories = ({
  isCollapsed,
  expandedCategory,
  onToggleCollapse,
  onToggleCategory,
}: SidebarCategoriesProps) => {
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get('guest') === '1';
  const categoriesQuery = useCategoriesQuery();
  const subCategoriesQuery = useQuery({
    queryKey: ['subcategories'],
    queryFn: async () => {
      const response = await listSubCategories();
      return response.data;
    },
  });
  const categories =
    categoriesQuery.data?.map(category => ({
      id: category.id,
      name: category.name,
      icon: iconMap[category.name.toLowerCase()] ?? categoryTagUrl,
      children:
        subCategoriesQuery.data
          ?.filter(child => child.category_id === category.id)
          .map(child => child.name) ?? [],
    })) ?? [];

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
        {categoriesQuery.isLoading ? (
          <p className={clsx('text-sm text-text-tertiary', isCollapsed && 'sr-only')}>
            Loading categories...
          </p>
        ) : categories.length === 0 ? (
          <p className={clsx('text-sm text-text-tertiary', isCollapsed && 'sr-only')}>
            No categories available.
          </p>
        ) : (
          categories.map(category => {
            const isExpanded = expandedCategory === category.name;
            const categorySlug = slugify(category.name);
            const categoryLink = `/category/${categorySlug}${isGuest ? '?guest=1' : ''}`;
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
                    <Link
                      to={categoryLink}
                      className={clsx(isCollapsed && 'sr-only')}
                      onClick={event => event.stopPropagation()}
                    >
                      {category.name}
                    </Link>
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
                {category.children && category.children.length > 0 && isExpanded && !isCollapsed ? (
                  <div className="ml-10 mt-2 space-y-2 text-sm text-text-secondary">
                    {category.children.map(child => {
                      const childSlug = slugify(child);
                      const childLink = `/category/${categorySlug}?sub=${childSlug}${
                        isGuest ? '&guest=1' : ''
                      }`;
                      return (
                        <Link key={child} to={childLink} className="block w-full text-left">
                          {child}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default SidebarCategories;
