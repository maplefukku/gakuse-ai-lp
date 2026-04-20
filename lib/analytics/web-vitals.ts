'use client';

import { onINP, onLCP, onCLS, onFCP, onTTFB } from 'web-vitals';

export function reportWebVitals() {
  onINP(console.log);
  onLCP(console.log);
  onCLS(console.log);
  onFCP(console.log);
  onTTFB(console.log);
}
