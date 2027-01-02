// routes.tsx
import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import { PageLoader } from './components/PageLoader';
import Home from './pages/Home';

const FullScreenFallback = () => <PageLoader fullScreen />;

export const router = createBrowserRouter(
  [
    {
      path: '/admin',
      HydrateFallback: FullScreenFallback,
      lazy: async () => ({
        Component: (await import('./pages/Admin')).default,
      }),
    },
    {
      path: '/',
      Component: Layout,
      HydrateFallback: FullScreenFallback,
      children: [
        { index: true, Component: Home },
        {
          path: 'about',
          lazy: async () => ({
            Component: (await import('./pages/About')).default,
          }),
        },
        {
          path: 'booking',
          lazy: async () => ({
            Component: (await import('./pages/Booking')).default,
          }),
        },
        {
          path: 'medical-intake',
          lazy: async () => ({
            Component: (await import('./pages/MedicalIntake')).default,
          }),
        },
        {
          path: 'gallery',
          lazy: async () => ({
            Component: (await import('./pages/Gallery')).default,
          }),
        },
        {
          path: 'contact',
          lazy: async () => ({
            Component: (await import('./pages/Contact')).default,
          }),
        },
      ],
    },
  ],
  { basename: '/spa-web-app' },
);
