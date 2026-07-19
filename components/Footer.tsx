'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import PuzzleWordmark from './PuzzleWordmark';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logoRef.current) {
      gsap.from(logoRef.current, {
        y: 60,
        opacity: 0,
        duration: 2,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: logoRef.current,
          start: 'top 95%',
          toggleActions: 'play none none none'
        }
      });
    }
  }, []);

  return (
    <footer className={styles.footer} id="book">
      <div className={styles.container}>
        {/* Links Grid */}
        <div className={styles.grid}>
          <div className={styles.sideLine}></div>
          <div className={styles.linksArea}>
            <div className={styles.column}>
              <p className={styles.colTitle}>SITE</p>
              <div className={styles.links}>
                <a href="#the-setup" className={styles.link}>THE SETUP</a>
                <a href="#how-it-works" className={styles.link}>HOW IT WORKS</a>
                <a href="#why-puzzle" className={styles.link}>WHY PUZZLE</a>
                <a href="#faq" className={styles.link}>FAQ</a>
              </div>
            </div>

            <div className={styles.column}>
              <p className={styles.colTitle}>DOCS</p>
              <div className={styles.links}>
                <Link href="/docs" className={styles.link}>DOCS</Link>
                <Link href="/docs#api-reference" className={styles.link}>API REFERENCE</Link>
              </div>
            </div>

            <div className={styles.column}>
              <p className={styles.colTitle}>SOCIALS</p>
              <div className={styles.links}>
                <a href="https://t.me/PUZZLE_Support_AI" className={styles.link}>TELEGRAM</a>
                <a href="mailto:hello@puzzle.team" className={styles.link}>EMAIL</a>
                <a href="#book" className={styles.link}>SUPPORT</a>
              </div>
            </div>
          </div>
          <div className={styles.sideLine}></div>
        </div>

        {/* Bottom Logo and Info Grid */}
        <div className={styles.grid}>
          <div className={styles.sideLine}></div>
          <div className={styles.bottomArea}>
            <div className={styles.footerInfo}>
              <img src="/puzzle/logo-white.png" alt="Puzzle Logo" className={styles.infoIcon} />
              <span className={styles.infoText}>ALL RIGHTS RESERVED.</span>
            </div>
            <div className={styles.bigLogoWrapper} ref={logoRef}>
              <PuzzleWordmark className={styles.bigLogoDesktop} />
              <PuzzleWordmark className={styles.bigLogoMobile} />
            </div>
          </div>
          <div className={styles.sideLine}></div>
        </div>
      </div>
    </footer>
  );
}
