// src/core/hooks/useViewport.js
import { useEffect, useState } from 'react';

export function useViewport() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return {
    width,
    isTablet: width >= 768 && width < 1024,
    isDesktop: width >= 1024,
    isMobile: width < 768,
  };
}

/**
 * Hook to observe the header DOM element and dynamically set
 * CSS custom property --header-h to prevent phase viewport clipping.
 */
export function useHeaderHeight(headerRef) {
  useEffect(() => {
    if (!headerRef.current || typeof ResizeObserver === 'undefined') return;

    const updateHeight = (entries) => {
      for (const entry of entries) {
        const box = Array.isArray(entry.borderBoxSize) ? entry.borderBoxSize[0] : entry.borderBoxSize;
        const height = box?.blockSize ?? entry.contentRect?.height ?? 0;
        if (height > 0) {
          const totalHeaderH = Math.round(height + 24); // include margin/gap
          document.documentElement.style.setProperty('--header-h', `${totalHeaderH}px`);
        }
      }
    };

    const observer = new ResizeObserver(updateHeight);
    observer.observe(headerRef.current);

    return () => observer.disconnect();
  }, [headerRef]);
}
