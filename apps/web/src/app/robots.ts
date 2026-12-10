import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurelexnotaria.vercel.app';
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/fr/', '/en/'],
        disallow: ['/admin/', '/espace-client/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
