'use client';

import { useEffect } from 'react';

export const useParticles = (containerId: string = 'particles') => {
  useEffect(() => {
    const createParticle = () => {
      const particles = document.getElementById(containerId);
      if (!particles) return;

      const particle = document.createElement('div');
      particle.className = 'absolute w-2 h-2 bg-indigo-500/20 rounded-full';

      const startX = Math.random() * window.innerWidth;
      const startY = window.innerHeight;
      particle.style.left = `${startX}px`;
      particle.style.top = `${startY}px`;
      particles.appendChild(particle);

      const animation = particle.animate([
        {
          transform: `translate(0, 0)`,
          opacity: 0.2
        },
        {
          transform: `translate(${(Math.random() - 0.5) * 200}px, -${window.innerHeight}px)`,
          opacity: 0
        }
      ], {
        duration: 3000 + Math.random() * 3000,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
      });

      animation.onfinish = () => {
        particle.remove();
      };
    };

    const particleInterval = setInterval(createParticle, 100);

    return () => {
      clearInterval(particleInterval);
    };
  }, [containerId]);
};
