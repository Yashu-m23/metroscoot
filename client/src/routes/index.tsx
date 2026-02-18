import { createBrowserRouter } from 'react-router-dom';
import { Showcase, DemoPage, Home } from '@/pages';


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
]);
