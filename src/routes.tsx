// routes.tsx
import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';

export const router = createBrowserRouter(
  [
    {
      path: '/admin',
      lazy: async () => ({
        Component: (await import('./pages/Admin')).default,
      }),
    },
    {
      path: '/',
      Component: Layout,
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
