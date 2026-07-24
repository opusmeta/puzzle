'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import AnimatedLogo from './AnimatedLogo';
import ScrambleText from './ScrambleText';
import SectionDivider from './SectionDivider';
import { useTranslation } from './LanguageContext';
import styles from './IpadSection.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function IpadSection() {
  const ipadSectionRef = useRef<HTMLDivElement>(null);
  const ipadRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const ipad = ipadRef.current;
    const section = sectionRef.current;
    if (!ipad || !section) return;

    // Планшет начинает скрытым ниже контейнера (overflow:hidden его обрезает)
    gsap.set(ipad, { yPercent: 65 });

    const tween = gsap.to(ipad, {
      yPercent: 0,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'top 10%',
        scrub: 1.5,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      gsap.set(ipad, { clearProps: 'transform' });
    };
  }, []);

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className={styles.bgContainerWrapper}>
        <div className={styles.bgContainer} ref={ipadSectionRef}>
          {/* Background Image */}
          <Image
            src="/ipad_backgroud.webp"
            alt="iPad Background"
            fill
            priority
            sizes="100vw"
            className={styles.bgImage}
          />

          <div className={styles.contentWrapper}>
            <div className={styles.ipadContainer} ref={ipadRef}>
              {/* iPad Mockup Desktop */}
              <Image
                src="/Ipad.webp"
                alt="iPad Mockup"
                fill
                sizes="(min-width: 769px) 960px, 0vw"
                className={`${styles.ipadImage} ${styles.desktopIpad}`}
              />
              {/* iPad Mockup Mobile */}
              <Image
                src="/Ipad_full.webp"
                alt="iPad Mockup Full"
                fill
                sizes="(max-width: 768px) 75vw, 0vw"
                className={`${styles.ipadImage} ${styles.mobileIpad}`}
              />

              {/* Screen Area containing the Logo */}
              <div className={styles.screenArea}>
                <div className={styles.logoWrapper}>
                  <AnimatedLogo hoverTargetRef={ipadSectionRef} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact us button fixed to bottom right of the bg container on desktop, full width below on mobile */}
        <div className={styles.launchAppWrapper}>
          <a href="#book" className={styles.launchAppBtn} aria-label="Contact us">
            <ScrambleText text={t('ipad.btn.contact')} trigger="hover" speed={0.5} />
          </a>
        </div>
      </div>

      {/* Section Divider Below */}
      <div className={styles.dividerWrapper}>
        <SectionDivider title={t('ipad.divider')} />
      </div>
    </section>
  );
}
