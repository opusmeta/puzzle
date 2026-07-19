'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export default function ScrollOptimizer() {
  useLayoutEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      
      // Global ScrollTrigger configuration for maximum smoothness
      ScrollTrigger.config({
        limitCallbacks: true,
        ignoreMobileResize: true,
      });

      // Normalize scroll only on macOS Chrome.
      //
      // - macOS Chrome: WITHOUT normalizeScroll the heavy WebGL canvas + pinned
      //   ScrollTriggers desync from native trackpad scroll → laggy pin sections.
      // - Safari: handles WebGL + scroll well natively, normalizeScroll only adds
      //   overhead.
      // - Windows: discrete mouse-wheel deltas are smoothed by the OS / browser;
      //   normalizing them through GSAP makes the scroll feel "stepped".
      // - Mobile: native touch input has prediction + event coalescing for ultra
      //   smooth micro-scrolling; normalizeScroll bypasses that and makes tiny
      //   finger movements feel laggy.
      const ua = navigator.userAgent;
      const isMacOS = /Mac OS X/i.test(ua) && !/Mobi|Android|iPhone|iPad|iPod/i.test(ua);
      const isChromeBrowser = /Chrome\//.test(ua) && !/Edg\/|OPR\/|Brave\//.test(ua);
      const shouldNormalizeScroll = isMacOS && isChromeBrowser;

      const normalizer = shouldNormalizeScroll
        ? ScrollTrigger.normalizeScroll({
            allowNestedScroll: true,
            momentum: 1, // Use number 1 instead of boolean true to satisfy TS
          })
        : null;

      // Force recalculation on refresh to prevent jumps — desktop only.
      // On mobile (touch devices), toggling body overflow kills the native
      // momentum scroll pipeline, causing the "stop-lag-jump" stuttering.
      const isTouchDevice =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        /Mobi|Android|iPhone|iPad|iPod/i.test(ua);

      if (!isTouchDevice) {
        ScrollTrigger.addEventListener('refreshInit', () => {
          gsap.set('body', { overflowY: 'hidden' });
        });
        ScrollTrigger.addEventListener('refresh', () => {
          gsap.set('body', { clearProps: 'overflow' });
        });
      }

      return () => {
        if (normalizer) normalizer.disable();
      };
    }
  }, []);

  return null;
}
