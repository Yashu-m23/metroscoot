import { createHashRouter } from 'react-router-dom';
import { Showcase, DemoPage, Home } from '@/pages';

const basename = import.meta.env.VITE_ROUTER_BASENAME ?? '/';

export const router = createHashRouter([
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
