import type { MetadataRoute } from 'next';

function getBaseUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://gakuse.ai';
  try {
    return new URL(raw);
  } catch {
    return new URL('https://gakuse.ai');
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const now = new Date();

  return [
    {
      url: new URL('/', baseUrl).toString(),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}


