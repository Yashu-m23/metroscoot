import { createBrowserRouter } from 'react-router-dom';
import { Showcase,DemoPage } from '@/pages';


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
