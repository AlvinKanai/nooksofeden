import { MetadataRoute } from 'next';
import { NOOK_IDS } from '@/lib/nooks';

const URL = 'https://nooksofeden.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // Individual nook pages with article priority
  const nooks = NOOK_IDS.map((id) => ({
    url: `${URL}/our-nooks/${id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Main routes with their respective priorities
  const routes = [
    {
      url: `${URL}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${URL}/our-nooks`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${URL}/book`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
  ];

  return [...routes, ...nooks];
}
