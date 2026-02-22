import type { ReactNode } from 'react';
import { HeaderBar } from './HeaderBar';
import { SidebarCategories } from './SidebarCategories';
import { Footer } from './Footer';
import { TopBar } from './TopBar';

interface ShopShellProps {
  children: ReactNode;
  isSidebarCollapsed: boolean;
  expandedCategory: string;
  onToggleCollapse: () => void;
  onToggleCategory: (category: string) => void;
  footerCategories: string[];
}

export const ShopShell = ({
  children,
  isSidebarCollapsed,
  expandedCategory,
  onToggleCollapse,
  onToggleCategory,
  footerCategories,
}: ShopShellProps) => {
  return (
    <div className="bg-[#F5F6FA]">
      <TopBar />
      <div className="mx-auto max-w-[1440px] px-6 py-4">
        <HeaderBar />
        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
          <SidebarCategories
            isCollapsed={isSidebarCollapsed}
            expandedCategory={expandedCategory}
            onToggleCollapse={onToggleCollapse}
            onToggleCategory={onToggleCategory}
          />
          <div className="flex-1">{children}</div>
        </div>
      </div>
      <Footer categories={footerCategories} />
    </div>
  );
};

export default ShopShell;
