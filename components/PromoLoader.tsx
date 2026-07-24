'use client';

import React, { useLayoutEffect, useRef, useEffect, useMemo } from 'react';
import gsap from 'gsap';
import styles from './PromoLoader.module.css';

/**
 * PromoLoader — pixel-assembly preloader.
 * A pixel-grid PUZZLE wordmark assembles from scattered fragments,
 * glitches subtly while loading, then scatters away on exit.
 * Same public API as before: progress / isExiting / isLanding /
 * onCornersReady / onExitComplete.
 */

interface PromoLoaderProps {
  progress?: number;
  isExiting?: boolean;
  isLanding?: boolean;
  onCornersReady?: () => void;
  onExitComplete?: () => void;
}

/* 5x7 pixel glyphs */
const GLYPHS: Record<string, string[]> = {
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
};

const WORD = 'PUZZLE';
const LETTER_W = 5;
const LETTER_GAP = 2;

interface Cell {
  col: number;
  row: number;
  cyan: boolean;
  blink: boolean;
}

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  WORD.split('').forEach((ch, li) => {
    const glyph = GLYPHS[ch];
    const baseCol = li * (LETTER_W + LETTER_GAP);
    glyph.forEach((rowStr, r) => {
      rowStr.split('').forEach((c, col) => {
        if (c === '#') {
          cells.push({
            col: baseCol + col + 1,
            row: r + 1,
            cyan: li === 0, // the "P" is cyan, echoing the accent letter of the reference
            blink: false,
          });
        }
      });
    });
  });
  // blinking cyan cursor dot after the last letter (top-right, like the reference dot)
  const lastCol = WORD.length * (LETTER_W + LETTER_GAP) - LETTER_GAP;
  cells.push({ col: lastCol + 2, row: 1, cyan: true, blink: true });
  return cells;
}

const TOTAL_COLS = WORD.length * (LETTER_W + LETTER_GAP) - LETTER_GAP + 3;

export default function PromoLoader({
  progress = 0,
  isExiting = false,
  isLanding = false,
  onCornersReady,
  onExitComplete,
}: PromoLoaderProps) {
  const cells = useMemo(buildCells, []);
  const cornersRef = useRef<HTMLDivElement[]>([]);
  const pixelsRef = useRef<HTMLDivElement[]>([]);
  const topRowRef = useRef<HTMLDivElement>(null);
  const loadingAreaRef = useRef<HTMLDivElement>(null);
  const ticksRef = useRef<HTMLDivElement>(null);


  // Guard: prevent onCornersReady from firing more than once (React Strict Mode safe)
  const readyCalled = useRef(false);

  /* Entrance: pixels fly in from scatter, corners + UI fade in */
  useLayoutEffect(() => {
    const pixels = pixelsRef.current.filter(Boolean);
    const corners = cornersRef.current.filter(Boolean);

    // reset to scattered start positions every mount (safe to repeat)
    pixels.forEach((el) => {
      gsap.set(el, {
        x: gsap.utils.random(-80, 80, 1),
        y: gsap.utils.random(-60, 60, 1),
        opacity: 0,
      });
    });
    gsap.set(corners, { opacity: 0, scale: 0.4 });
    gsap.set([topRowRef.current, loadingAreaRef.current, ticksRef.current], { opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        // Only fire once even if strict mode causes double-mount
        if (!readyCalled.current) {
          readyCalled.current = true;
          if (onCornersReady) onCornersReady();
        }
      },
    });

    tl.to(pixels, {
      x: 0,
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
      stagger: { each: 0.004, from: 'center' },
    });
    tl.to(corners, { opacity: 1, scale: 1, duration: 0.4, ease: 'expo.out', stagger: 0.02 }, '-=0.4');
    tl.to([topRowRef.current, loadingAreaRef.current, ticksRef.current], {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out',
    }, '-=0.25');

    return () => { tl.kill(); };
  }, [onCornersReady]);



  /* Exit: blink, scatter pixels, fly corners out */
  useEffect(() => {
    if (!isExiting) return;

    const pixels = pixelsRef.current.filter(Boolean);
    const corners = cornersRef.current.filter(Boolean);
    const ui = [topRowRef.current, loadingAreaRef.current, ticksRef.current];

    const tl = gsap.timeline({
      onComplete: () => { if (onExitComplete) onExitComplete(); },
    });

    // 1. quick glitch blink
    tl.to([...pixels, ...ui], { opacity: 0, duration: 0.015, repeat: 3, yoyo: true });

    // 2. pixels scatter out
    tl.to(pixels, {
      x: () => gsap.utils.random(-180, 180, 1),
      y: () => gsap.utils.random(-130, 130, 1),
      opacity: 0,
      duration: 0.28,
      ease: 'power2.in',
      stagger: { each: 0.002, from: 'random' },
    });

    // 3. UI + corners out
    tl.to(ui, { opacity: 0, duration: 0.15, ease: 'power2.inOut' }, '<');
    tl.to(corners, { opacity: 0, scale: 0.4, duration: 0.25, ease: 'expo.inOut' }, '<0.05');

    return () => { tl.kill(); };
  }, [isExiting, onExitComplete]);

  return (
    <div className={`${styles.loaderContainer} ${isLanding ? styles.landingMode : ''}`}>
      <div className={styles.stage}>
        {/* Corner anchors */}
        <div ref={el => { if (el) cornersRef.current[0] = el; }} className={`${styles.corner} ${styles.topLeft}`} />
        <div ref={el => { if (el) cornersRef.current[1] = el; }} className={`${styles.corner} ${styles.topRight}`} />
        <div ref={el => { if (el) cornersRef.current[2] = el; }} className={`${styles.corner} ${styles.bottomLeft}`} />
        <div ref={el => { if (el) cornersRef.current[3] = el; }} className={`${styles.corner} ${styles.bottomRight}`} />

        {/* Decorative ticks, echo of the reference field marks */}
        <div className={styles.ticks} ref={ticksRef}>
          <span className={`${styles.tick} ${styles.tickA}`} />
          <span className={`${styles.tick} ${styles.tickB}`} />
          <span className={`${styles.tick} ${styles.tickC}`} />
          <span className={`${styles.tick} ${styles.tickD}`} />
        </div>

        {/* Top row: label + percent */}
        <div className={styles.topRow} ref={topRowRef}>
          <span className={styles.label}>LOADING</span>
          <span className={styles.progress}>{progress}</span>
        </div>

        {/* Pixel wordmark */}
        <div className={styles.wordWrap}>
          <div
            className={styles.pixelGrid}
            style={{ gridTemplateColumns: `repeat(${TOTAL_COLS}, var(--px))` }}
          >
            {cells.map((c, i) => (
              <div
                key={i}
                ref={el => { if (el) pixelsRef.current[i] = el; }}
                className={`${styles.px} ${c.cyan ? styles.pxCyan : ''} ${c.blink ? styles.pxBlink : ''}`}
                style={{ gridColumn: c.col, gridRow: c.row }}
              />
            ))}
          </div>
        </div>

        {/* Progress line */}
        <div className={styles.loadingArea} ref={loadingAreaRef}>
          <div className={styles.lineBase} />
          <div
            className={styles.lineProgress}
            style={{
              width: `${progress}%`,
              opacity: progress > 1 ? 1 : 0,
            }}
          />
          <div className={styles.lineMarker} style={{ left: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

