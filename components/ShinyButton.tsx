'use client';

/**
 * Shiny button with a moving gradient sheen.
 *
 * Adapted from the Emerald-UI ShinyButton (Tailwind version) to plain CSS
 * Modules so it fits the Metric/Puzzle codebase, which uses no utility
 * framework. The sheen comes from a 280%-wide linear-gradient background
 * that we slide on hover via background-position; the inset shadows give the
 * "glossy pill" depth. Colour stops are tuned to the site's accent #84E0F7.
 */
import React from 'react';
import styles from './ShinyButton.module.css';

interface ShinyButtonProps {
  children?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

export default function ShinyButton({
  children = 'Contact us',
  href,
  onClick,
  className,
  ariaLabel,
}: ShinyButtonProps) {
  const cls = className ? `${styles.button} ${className}` : styles.button;

  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>
        <span className={styles.label}>{children}</span>
      </a>
    );
  }

  return (
    <button type="button" className={cls} aria-label={ariaLabel} onClick={onClick}>
      <span className={styles.label}>{children}</span>
    </button>
  );
}