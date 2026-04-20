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

export default function manifest(): MetadataRoute.Manifest {
  const baseUrl = getBaseUrl();
  const name = 'gakuse.ai';

  return {
    name,
    short_name: name,
    description:
      'gakuse.ai は、AIを武器に「自分の可能性」を広げる学生AIコミュニティ。',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0b1020',
    lang: 'ja',
    scope: '/',
    icons: [
      {
        src: new URL('/gakuse-ai-logo-icon.png', baseUrl).pathname,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: new URL('/gakuse-ai-logo-icon.png', baseUrl).pathname,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}


