import { createHashRouter } from 'react-router-dom';
import {
  DemoPage,
  Home,
  Explore,
  MyRide,
  Receipts,
  Profile,
  SignUp,
  SignUpSuccess,
  SignIn,
  SignInSuccess,
} from '@/pages';

export const router = createHashRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/explore',
    element: <Explore />,
  },
  {
    path: '/my-ride',
    element: <MyRide />,
  },
  {
    path: '/receipts',
    element: <Receipts />,
  },
  {
    path: '/profile',
    element: <Profile />,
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
    path: '/login',
    element: <SignIn />,
  },
  {
    path: '/signin-success',
    element: <SignInSuccess />,
  },
]);
