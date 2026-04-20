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

function isProduction(): boolean {
  if (process.env.VERCEL_ENV) return process.env.VERCEL_ENV === 'production';
  return process.env.NODE_ENV === 'production';
}

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();
  const prod = isProduction();

  return {
    rules: prod
      ? {
          userAgent: '*',
          allow: '/',
        }
      : {
          userAgent: '*',
          disallow: '/',
        },
    sitemap: new URL('/sitemap.xml', baseUrl).toString(),
    host: baseUrl.host,
  };
}


