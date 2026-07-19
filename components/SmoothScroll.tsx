'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SmoothScroll() {
  useEffect(() => {
    // Disable Lenis on touch/mobile devices — native iOS Safari & Android
    // momentum scrolling is already buttery-smooth. Lenis fights with the
    // native touch event pipeline and causes visible scroll jumps, especially
    // near GSAP pinned/scrubbed sections.
    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isTouchDevice) {
      // Still need lagSmoothing disabled for GSAP ticker consistency
      gsap.ticker.lagSmoothing(0);
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,        // Длительность инерции (1.0–1.4 = Apple-feel)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Expo-like easing
    });

    // Синхронизируем Lenis с GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(lenis.raf as any);
      lenis.destroy();
    };
  }, []);

  return null;
}
