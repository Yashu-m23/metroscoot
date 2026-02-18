import { createBrowserRouter } from 'react-router-dom';
import { Showcase, DemoPage, Home } from '@/pages';

const basename = import.meta.env.VITE_BASENAME ?? '/';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/showcase',
    element: <Showcase />,
  },
  {
    path: '/demo',
    element: <DemoPage />,
  },
], { basename });
