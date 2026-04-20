'use client';

import { useEffect } from 'react';

export const useMouseTrail = () => {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const trail = document.createElement('div');
      trail.className = 'fixed w-3 h-3 rounded-full pointer-events-none';
      trail.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
      trail.style.left = `${e.clientX}px`;
      trail.style.top = `${e.clientY}px`;
      trail.style.zIndex = '9999';
      document.body.appendChild(trail);

      setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.transform = 'scale(2)';
        trail.style.transition = 'all 0.5s ease';
        setTimeout(() => trail.remove(), 500);
      }, 10);
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
};
