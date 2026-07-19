'use client';

import React from 'react';

interface PuzzleWordmarkProps {
  className?: string;
}

/**
 * PUZZLE wordmark mirroring the original footer METRIC asset.
 *
 * The original big_logo_footer_desk.svg is a 3-layer wordmark: three copies of
 * the brand word offset vertically, each at a different opacity, producing a
 * "ghosted stack" effect. The layers, top → bottom:
 *
 *   layer 1 — fill #FCFCF4 @ opacity 0.1  (faint top ghost)
 *   layer 2 — fill #FFFFFF @ opacity 0.4  (mid ghost)
 *   layer 3 — fill #FCFCF4 @ opacity 1.0  (crisp foreground)
 *
 * Here we reproduce that with three SVG <text> elements using the
 * FoundryGridnik webfont (loaded via @font-face in globals.css), since we
 * don't have pre-baked letter outlines for PUZZLE. The GSAP entrance
 * (y:100 → 0, opacity 0 → 1, expo.out, ~2s) is driven by the parent Footer
 * through the ref on .bigLogoWrapper, so this component just needs to fill it.
 *
 * Desktop and mobile variants share the same markup; CSS toggles which one is
 * shown via .bigLogoDesktop / .bigLogoMobile display rules in Footer.module.css.
 */
export default function PuzzleWordmark({ className }: PuzzleWordmarkProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1400 380"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {/* Layer 1 — faint top ghost (#FCFCF4 @ 0.1) */}
      <text
        x="50%"
        y="194"
        textAnchor="middle"
        fill="#FCFCF4"
        opacity="0.1"
        fontFamily="'FoundryGridnik', var(--font-foundry), sans-serif"
        fontWeight={500}
        fontSize={300}
        letterSpacing="-14"
      >
        PUZZLE
      </text>

      {/* Layer 2 — mid ghost (#FFFFFF @ 0.4) */}
      <text
        x="50%"
        y="287"
        textAnchor="middle"
        fill="#FFFFFF"
        opacity="0.4"
        fontFamily="'FoundryGridnik', var(--font-foundry), sans-serif"
        fontWeight={500}
        fontSize={300}
        letterSpacing="-14"
      >
        PUZZLE
      </text>

      {/* Layer 3 — crisp foreground (#FCFCF4 @ 1.0) */}
      <text
        x="50%"
        y="380"
        textAnchor="middle"
        fill="#FCFCF4"
        fontFamily="'FoundryGridnik', var(--font-foundry), sans-serif"
        fontWeight={500}
        fontSize={300}
        letterSpacing="-14"
      >
        PUZZLE
      </text>
    </svg>
  );
}