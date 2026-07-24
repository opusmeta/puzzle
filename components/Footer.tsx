'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import PuzzleWordmark from './PuzzleWordmark';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useTranslation } from './LanguageContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Footer() {
  const logoRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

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
              <p className={styles.colTitle}>{t('footer.site')}</p>
              <div className={styles.links}>
                <a href="#the-setup" className={styles.link}>{t('nav.setup').toUpperCase()}</a>
                <a href="#how-it-works" className={styles.link}>{t('nav.howItWorks').toUpperCase()}</a>
                <a href="#why-puzzle" className={styles.link}>{t('nav.whyPuzzle').toUpperCase()}</a>
                <a href="#faq" className={styles.link}>{t('nav.faq').toUpperCase()}</a>
              </div>
            </div>

            <div className={styles.column}>
              <p className={styles.colTitle}>{t('footer.docs')}</p>
              <div className={styles.links}>
                <Link href="/docs" className={styles.link}>{t('footer.docs').toUpperCase()}</Link>
                <Link href="/docs#api-reference" className={styles.link}>{t('footer.apiReference').toUpperCase()}</Link>
              </div>
            </div>

            <div className={styles.column}>
              <p className={styles.colTitle}>{t('footer.socials')}</p>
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
              <span className={styles.infoText}>{t('footer.rights').toUpperCase()}</span>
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
