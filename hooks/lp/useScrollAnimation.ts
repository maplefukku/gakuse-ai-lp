'use client';

import { useEffect } from 'react';

export const useScrollAnimation = () => {
  useEffect(() => {
    const observeElements = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      }, {
        threshold: 0.1
      });

      document.querySelectorAll('.scroll-animate').forEach((el) => {
        (el as HTMLElement).style.opacity = '0';
        (el as HTMLElement).style.transform = 'translateY(30px)';
        (el as HTMLElement).style.transition = 'all 0.8s ease-out';
        observer.observe(el);
      });

      document.querySelectorAll('.scroll-animate-left').forEach((el) => {
        (el as HTMLElement).style.opacity = '0';
        (el as HTMLElement).style.transform = 'translateX(-50px)';
        (el as HTMLElement).style.transition = 'all 0.8s ease-out';
        observer.observe(el);
      });

      document.querySelectorAll('.scroll-animate-right').forEach((el) => {
        (el as HTMLElement).style.opacity = '0';
        (el as HTMLElement).style.transform = 'translateX(50px)';
        (el as HTMLElement).style.transition = 'all 0.8s ease-out';
        observer.observe(el);
      });

      document.querySelectorAll('.scroll-animate-scale').forEach((el) => {
        (el as HTMLElement).style.opacity = '0';
        (el as HTMLElement).style.transform = 'scale(0.8)';
        (el as HTMLElement).style.transition = 'all 0.8s ease-out';
        observer.observe(el);
      });
    };

    observeElements();
  }, []);
};
