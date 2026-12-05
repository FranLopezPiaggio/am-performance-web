import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AM Performance',
    short_name: 'AM Performance',
    description: 'Equipamiento para gimnasios, boxes de CrossFit y home gyms.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    icons: [
      {
        src: '/logo/AMPerformance_Favicon_verde.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  };
}
