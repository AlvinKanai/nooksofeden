import { MetadataRoute } from 'next';
import { NOOK_IDS } from '@/lib/nooks';

const URL = 'https://nooksofeden.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const nooks = NOOK_IDS.map((id) => ({
    url: `${URL}/our-nooks/${id}`,
    lastModified: new Date(),
  }));

  const routes = ['', '/our-nooks', '/book'].map((route) => ({
    url: `${URL}${route}`,
    lastModified: new Date(),
  }));

  return [...routes, ...nooks];
}
