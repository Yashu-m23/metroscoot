import { DemoContainer } from '@/features/demo';

/**
 * Demo Page Component
 */
export const DemoPage = () => {
  return (
    <div className="bg-background text-text-primary min-h-screen p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <DemoContainer />
      </div>
    </div>
  );
};

export default DemoPage;
