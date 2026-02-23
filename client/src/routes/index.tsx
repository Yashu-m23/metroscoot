import { createHashRouter } from 'react-router-dom';
import {
  Showcase,
  DemoPage,
  Home,
  SignUp,
  SignUpSuccess,
  SignIn,
  SignInSuccess,
  Category,
  Product,
  Compare,
  Cart,
} from '@/pages';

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
  {
    path: '/signup',
    element: <SignUp />,
  },
  {
    path: '/signup-success',
    element: <SignUpSuccess />,
  },
  {
    path: '/signin',
    element: <SignIn />,
  },
  {
    path: '/signin-success',
    element: <SignInSuccess />,
  },
  {
    path: '/category/:slug',
    element: <Category />,
  },
  {
    path: '/product/:id',
    element: <Product />,
  },
  {
    path: '/compare',
    element: <Compare />,
  },
  {
    path: '/cart',
    element: <Cart />,
  },
]);
