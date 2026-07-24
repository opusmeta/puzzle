'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrambleText from './ScrambleText';
import ShinyButton from './ShinyButton';
import styles from './Header.module.css';
import shinyStyles from './ShinyButton.module.css';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/dist/ScrollToPlugin';
import { usePathname } from 'next/navigation';
import { useTranslation } from './LanguageContext';

gsap.registerPlugin(ScrollToPlugin);

export default function Header() {
  const pathname = usePathname();
  const [isDocsPage, setIsDocsPage] = useState(false);
  const { t } = useTranslation();

  const navLinks = [
    { label: t('nav.setup'), href: '#the-setup', targetId: 'the-setup' },
    { label: t('nav.howItWorks'), href: '#how-it-works', targetId: 'how-it-works' },
    { label: t('nav.whyPuzzle'), href: '#why-puzzle', targetId: 'why-puzzle' },
    { label: t('nav.coverage'), href: '#coverage', targetId: 'coverage' },
    { label: t('nav.faq'), href: '#faq', targetId: 'faq' },
  ];

  useEffect(() => {
    if (pathname && pathname.startsWith('/docs')) {
      setIsDocsPage(true);
    } else {
      setIsDocsPage(false);
    }
  }, [pathname]);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 44;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      gsap.to(window, {
        duration: 1.5,
        scrollTo: { y: offsetPosition, autoKill: false },
        ease: 'expo.inOut'
      });
    } else {
      window.location.href = `/#${targetId}`;
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.sideLine} />
      <div className={styles.mainContent}>
        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          aria-label="Puzzle Home"
          onClick={(e) => {
            const hasHero = !!document.getElementById('the-setup');
            if (hasHero) {
              e.preventDefault();
              gsap.to(window, { duration: 1.5, scrollTo: 0, ease: 'expo.inOut' });
            }
          }}
        >
          <Image
            src="/puzzle/logo-white.png"
            alt="Puzzle Logo"
            width={24}
            height={27}
            priority
            className={styles.logoImg}
          />
        </Link>

        {/* Navigation */}
        <nav className={styles.nav} aria-label="Main navigation">
          {navLinks.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              className={styles.navLink}
              onClick={(e) => handleScroll(e, link.targetId)}
            >
              <ScrambleText text={link.label} trigger="hover" />
            </a>
          ))}
        </nav>

        {/* Action buttons */}
        <div className={styles.actions}>
          <ShinyButton href="/auth" ariaLabel="Sign in" className={shinyStyles.compact}>
            <ScrambleText text={t('nav.contact')} trigger="hover" speed={1.8} />
          </ShinyButton>
        </div>
      </div>
      <div className={styles.sideLine} />
    </header>
  );
}
