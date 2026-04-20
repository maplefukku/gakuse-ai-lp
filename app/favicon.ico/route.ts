import { NextResponse } from 'next/server';

export const runtime = 'edge';

export function GET() {
  // Serve the favicon as our PNG (browsers accept redirect for /favicon.ico)
  const res = NextResponse.redirect('/gakuse-ai-logo-icon.png', 307);
  res.headers.set('Cache-Control', 'public, max-age=86400, s-maxage=86400');
  return res;
}


