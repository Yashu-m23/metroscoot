import { useParams } from 'react-router-dom';
import { PageLayout } from '@/layouts';

/**
 * Category Page Stub
 */
export const Category = () => {
  const { slug } = useParams();

  return (
    <PageLayout>
      <div className="rounded-[16px] bg-white p-10 shadow-sm">
        <h1 className="text-2xl font-semibold text-text-primary">Category: {slug}</h1>
        <p className="mt-2 text-text-secondary">This is a placeholder category page.</p>
      </div>
    </PageLayout>
  );
};

export default Category;
