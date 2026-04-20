'use client';

import { useEffect } from 'react';

export const useHoverEffect = () => {
  useEffect(() => {
    const addHoverEffect = () => {
      const elements = document.querySelectorAll('.hover-effect');
      elements.forEach(element => {
        element.addEventListener('mousemove', (e: any) => {
          const rect = element.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          (element as HTMLElement).style.setProperty('--x', `${x}px`);
          (element as HTMLElement).style.setProperty('--y', `${y}px`);
        });
      });
    };

    addHoverEffect();
  }, []);
};
