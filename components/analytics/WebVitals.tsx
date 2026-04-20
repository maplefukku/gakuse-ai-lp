'use client';

import { useEffect } from 'react';
import { reportWebVitals } from '@/lib/analytics/web-vitals';

export function WebVitals() {
  useEffect(() => {
    reportWebVitals();
  }, []);
  return null;
}
