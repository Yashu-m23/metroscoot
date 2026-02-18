import { createBrowserRouter } from 'react-router-dom';
import { Showcase,DemoPage } from '@/pages';


export const router = createBrowserRouter([
  {
    path: '/showcase',
    element: <Showcase />,
  },
  {
    path: '/demo',
    element: <DemoPage />,
  },
]);
