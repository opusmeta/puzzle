'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

const SYMBOLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_=+*^?#';
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface ScrambleTextProps {
  text: string;
  trigger?: 'hover' | 'scroll';
  className?: string;
  speed?: number;
  characters?: 'symbols' | 'letters';
  delay?: number;
  /** Enable diagonal entrance animation */
  diagonal?: boolean;
  /** Delay before diagonal entrance starts (ms) */
  diagonalDelay?: number;
  /** Direction: 'right' = enters from bottom-right, 'left' = enters from bottom-left */
  diagonalFrom?: 'right' | 'left';
  /** Disable the character-scramble effect, showing the full text immediately (useful with diagonal entrance) */
  shouldScramble?: boolean;
}

export default function ScrambleText({ 
  text, 
  trigger = 'hover', 
  className = '',
  speed = 1,
  characters = 'symbols',
  delay = 0,
  diagonal = false,
  diagonalDelay = 0,
  diagonalFrom = 'right',
  shouldScramble = true,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text.split(''));
  const [revealedIndices, setRevealedIndices] = useState<Set<number>>(() => {
    // If scrambling is disabled, reveal all characters immediately
    if (!shouldScramble) {
      return new Set(text.split('').map((_, i) => i));
    }
    if (trigger === 'scroll' && characters === 'letters') {
      return new Set();
    }
    return new Set(text.split('').map((_, i) => i));
  });

  // Reset state when text prop changes (e.g. language change)
  useEffect(() => {
    setDisplayText(text.split(''));
    setRevealedIndices(() => {
      if (!shouldScramble) {
        return new Set(text.split('').map((_, i) => i));
      }
      if (trigger === 'scroll' && characters === 'letters') {
        return new Set();
      }
      return new Set(text.split('').map((_, i) => i));
    });
    hasTriggeredRef.current = false;
  }, [text, shouldScramble, trigger, characters]);

  const containerRef = useRef<HTMLSpanElement>(null);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number>(0);
  const iterationRef = useRef<number>(-4);
  const isAnimatingRef = useRef(false);
  const hasTriggeredRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const diagAnimRef = useRef<number>(0);
  
  const charSet = characters === 'symbols' ? SYMBOLS : LETTERS;
  const isLetters = characters === 'letters';

  const scramble = useCallback(() => {
    if (isAnimatingRef.current) return;
    if (trigger === 'scroll' && hasTriggeredRef.current) return;
    
    hasTriggeredRef.current = true;
    
    // If scrambling is disabled, we don't start the animation loop
    if (!shouldScramble) return;

    isAnimatingRef.current = true;
    // Start at -3 so scramble noise is visible before letters lock in
    iterationRef.current = -3;

    // For letters mode (titles), start with empty set to reveal one by one
    // For symbols mode (buttons), keep all visible to show the scramble 'noise'
    if (isLetters) {
      setRevealedIndices(new Set());
    } else {
      setRevealedIndices(new Set(text.split('').map((_, i) => i)));
    }

    // TIME-BASED animation: characters per second, independent of monitor refresh rate.
    // At speed=1: letters decode at 12 chars/sec (~80ms per char).
    // For symbols (buttons), scale speed by text length so all buttons take ~0.4s base time.
    // Short words will decode slower, long words will decode faster.
    const CHARS_PER_SECOND = isLetters ? 12 : (text.length + 5) * 2.5;
    const startTime = performance.now();
    const startIteration = iterationRef.current;
    let frameCount = 0;

    const animate = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      iterationRef.current = startIteration + elapsedSec * CHARS_PER_SECOND * speed;

      const shouldUpdateSymbols = isLetters || (frameCount % 3 === 0);
      
      if (shouldUpdateSymbols) {
        setDisplayText(() => {
          return text.split('').map((letter, index) => {
            if (iterationRef.current >= index) {
              return text[index];
            }
            if (letter === ' ') return ' ';
            return charSet[Math.floor(Math.random() * charSet.length)];
          });
        });
        
        if (isLetters) {
          setRevealedIndices(prev => {
            const next = new Set(prev);
            // Reveal characters ahead of the current lock so they can scramble
            for (let i = 0; i <= Math.floor(iterationRef.current + 5); i++) {
              next.add(i);
            }
            return next;
          });
        }
      }

      frameCount++;

      if (iterationRef.current < text.length + (isLetters ? 0 : 5)) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text.split(''));
        setRevealedIndices(new Set(text.split('').map((_, i) => i)));
        isAnimatingRef.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(animate);
  }, [text, speed, trigger, isLetters, charSet]);

  const reset = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    isAnimatingRef.current = false;
    setDisplayText(text.split(''));
    setRevealedIndices(new Set(text.split('').map((_, i) => i)));
    if (trigger === 'hover') {
      hasTriggeredRef.current = false;
    }
  }, [text, trigger]);

  // --- Diagonal entrance animation (runs on the OUTER wrapper, never touched by React re-renders) ---
  useEffect(() => {
    if (!diagonal) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Set initial hidden state via direct DOM manipulation (not React state)
    const startX = diagonalFrom === 'left' ? -40 : 40;
    wrapper.style.transform = `translate(${startX}px, 40px)`;
    wrapper.style.opacity = '0';

    const runDiag = () => {
      const start = performance.now();
      const duration = 1200; // ms

      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutCubic
        const ease = 1 - Math.pow(1 - progress, 3);

        const x = startX * (1 - ease);
        const y = 40 * (1 - ease);
        wrapper.style.transform = `translate(${x}px, ${y}px)`;
        wrapper.style.opacity = String(ease);

        if (progress < 1) {
          diagAnimRef.current = requestAnimationFrame(tick);
        } else {
          wrapper.style.transform = 'translate(0px, 0px)';
          wrapper.style.opacity = '1';
        }
      };
      diagAnimRef.current = requestAnimationFrame(tick);
    };

    if (diagonalDelay > 0) {
      const t = setTimeout(runDiag, diagonalDelay);
      return () => {
        clearTimeout(t);
        cancelAnimationFrame(diagAnimRef.current);
      };
    } else {
      runDiag();
      return () => cancelAnimationFrame(diagAnimRef.current);
    }
  }, [diagonal, diagonalDelay, diagonalFrom]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (trigger === 'hover') {
      const triggerEl = el.closest('a, button') || el;
      const handleMouseEnter = () => scramble();
      const handleMouseLeave = () => reset();
      triggerEl.addEventListener('mouseenter', handleMouseEnter);
      triggerEl.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        triggerEl.removeEventListener('mouseenter', handleMouseEnter);
        triggerEl.removeEventListener('mouseleave', handleMouseLeave);
        reset();
      };
    }

    if (trigger === 'scroll') {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasTriggeredRef.current) {
              if (delay > 0) {
                timeoutRef.current = setTimeout(scramble, delay);
              } else {
                scramble();
              }
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
      return () => {
        observer.unobserve(el);
        reset();
      };
    }
  }, [trigger, scramble, reset]);

  const innerContent = (
    <span ref={containerRef} className={`${className} scramble-container`} style={{ position: 'relative', display: 'inline-block' }}>
      <span style={{ visibility: 'hidden' }}>{text}</span>
      <span style={{ position: 'absolute', top: 0, left: 0, whiteSpace: 'nowrap', display: 'flex' }}>
        {text.split('').map((char, i) => {
          const isRevealed = revealedIndices.has(i);
          const isSpace = char === ' ';
          
          return (
            <span 
              key={i} 
              style={{ 
                opacity: isRevealed ? 1 : 0,
                transition: 'none',
                display: 'inline-block',
                minWidth: isSpace ? '0.25em' : 'auto'
              }}
            >
              {displayText[i]}
            </span>
          );
        })}
      </span>
    </span>
  );

  // If diagonal is enabled, wrap in an outer span that we animate via direct DOM manipulation.
  // Set initial opacity to 0 and apply the starting transform to prevent flashing before JS runs.
  if (diagonal) {
    const isScroll = trigger === 'scroll';
    const startX = diagonalFrom === 'right' ? 20 : -20;
    return (
      <span 
        ref={wrapperRef} 
        style={{ 
          display: 'inline-block', 
          willChange: 'transform, opacity',
          opacity: isScroll ? 0 : 1,
          transform: isScroll ? `translate(${startX}px, 40px)` : 'none'
        }}
      >
        {innerContent}
      </span>
    );
  }

  return innerContent;
}
