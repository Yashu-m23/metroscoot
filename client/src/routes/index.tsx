import { createBrowserRouter } from 'react-router-dom';
import { Showcase } from '@/pages/Showcase';
import { DemoPage } from '@/pages/Demo';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Showcase />,
  },
  {
    path: '/demo',
    element: <DemoPage />,
  },
]);
