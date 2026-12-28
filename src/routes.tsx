// routes.tsx
import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';

function PageFallback() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ color: 'var(--muted-foreground)' }}
    >
      Loading...
    </div>
  );
}

export const router = createBrowserRouter(
  [
    {
      path: '/admin',
      HydrateFallback: PageFallback,
      lazy: async () => ({
        Component: (await import('./pages/Admin')).default,
      }),
    },
    {
      path: '/',
      Component: Layout,
      HydrateFallback: PageFallback,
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
