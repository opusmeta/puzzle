'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import dynamic from 'next/dynamic';
import ScrambleText from './ScrambleText';
import ShinyButton from './ShinyButton';
import { IconHover3D } from './ui/icon-3d-hover';

const PuzzleScene = dynamic(() => import('./PuzzleScene'), { ssr: false });
import styles from './Hero.module.css';
import shinyStyles from './ShinyButton.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef   = useRef<HTMLElement>(null);
  const logoInnerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const section   = sectionRef.current;
    const logoInner = logoInnerRef.current;
    if (!section || !logoInner) return;

    // --- Scroll: rotate + scale (only torus animation, no title GSAP) ---
    const scrollTween = gsap.to(logoInner, {
      rotation: 360,
      scale: 0.8,
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    return () => {
      scrollTween.scrollTrigger?.kill();
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <section className={styles.hero} ref={sectionRef}>

      {/* Torus Logo Container */}
      <div className={styles.torusLogoContainer}>
          <PuzzleScene shouldManifest={true} debug={false} />
      </div>

      {/* Left content */}
      <div className={styles.leftContent}>
        <p className={styles.title}>
          <ScrambleText text="Run Nano" trigger="scroll" characters="letters" delay={0} speed={2.5} /><br />
          <ScrambleText text="Banana & Veo" trigger="scroll" characters="letters" delay={150} speed={2.5} /><br />
          <ScrambleText text="via one API" trigger="scroll" characters="letters" delay={300} speed={2.5} />
        </p>
        <div className={styles.desktopButtons}>
          <Link href="/docs" className={styles.iconLink}>
            <IconHover3D
              heading="Docs"
              text="Quickstart guides, API reference, and SDK integration examples. Everything you need to go from zero to production."
            />
          </Link>
        </div>
      </div>

      {/* Right text */}
      <div className={styles.rightText}>
        <ScrambleText text="Same models. Same output." trigger="scroll" characters="letters" delay={200} speed={2.5} /><br />
        <ScrambleText text="One endpoint. A fraction" trigger="scroll" characters="letters" delay={350} speed={2.5} /><br />
        <ScrambleText text="of the cost." trigger="scroll" characters="letters" delay={500} speed={2.5} />
      </div>

      {/* Mobile buttons (rendered below rightText via flex order) */}
      <div className={styles.mobileButtons}>
        <Link href="/docs" className={styles.iconLink}>
          <IconHover3D
            heading="Docs"
            text="Quickstart guides, API reference, and SDK integration examples. Everything you need to go from zero to production."
          />
        </Link>
      </div>

    </section>
  );
}

