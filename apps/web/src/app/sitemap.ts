import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aurelexnotaria.vercel.app';
  const routes = [
    '',
    '/etude',
    '/expertises',
    '/equipe',
    '/actualites',
    '/contact',
    '/rendez-vous',
    '/mentions-legales',
    '/confidentialite',
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of ['fr', 'en']) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' || route === '/actualites' ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : route === '/expertises' || route === '/rendez-vous' ? 0.9 : 0.7,
      });
    }
  }

  return entries;
}
