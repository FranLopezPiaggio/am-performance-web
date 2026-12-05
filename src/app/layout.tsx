import type { Metadata } from 'next';
import { Inter, Anton } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import { SupabaseProvider } from '@/context/SupabaseProvider';
import MotionProvider from '@/context/MotionProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import dynamic from 'next/dynamic';

const PostHogProvider = dynamic(
  () => import('@/lib/analytics/posthog-provider').then(m => m.PostHogProvider)
);
import { CategoriesProvider } from '@/context/CategoriesContext';
import { getCachedCategories } from '@/lib/supabase/queries';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'AM Performance | Equipamiento deportivo',
  description: 'Equipamiento deportivo de alto rendimiento.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const categories = await getCachedCategories();

  return (
    <html lang="es" className={`${inter.variable} ${anton.variable}`}>
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://us.i.posthog.com" />
        <link rel="preconnect" href="https://us-assets.i.posthog.com" crossOrigin="" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ErrorBoundary>
          <PostHogProvider>
            <AuthProvider>
              <MotionProvider>
                <SupabaseProvider>
                <CategoriesProvider initialCategories={categories}>
                <CartProvider>
                  {children}
                </CartProvider>
              </CategoriesProvider>
              </SupabaseProvider>
              </MotionProvider>
            </AuthProvider>
          </PostHogProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
