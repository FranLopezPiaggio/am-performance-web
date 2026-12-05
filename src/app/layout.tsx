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
import JsonLd from '@/components/seo/JsonLd';
import { organizationJsonLd, websiteJsonLd } from '@/lib/seo/structured-data';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/config/site';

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Equipamiento para gimnasios`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    icon: [{ url: '/logo/AMPerformance_Favicon_verde.png', type: 'image/png' }],
    apple: [{ url: '/logo/AMPerformance_Favicon_verde.png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Equipamiento para gimnasios`,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Equipamiento para gimnasios`,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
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
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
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
