'use client';

import { useRef } from 'react';
import Image from 'next/image';
import AnimatedLogo from './AnimatedLogo';
import ScrambleText from './ScrambleText';
import SectionDivider from './SectionDivider';
import styles from './IpadSection.module.css';

export default function IpadSection() {
  const ipadSectionRef = useRef<HTMLDivElement>(null);

  // We pass the bgContainer ref to AnimatedLogo so the hover gyroscope
  // reacts to mouse movements across the entire background section.
  return (
    <section className={styles.section}>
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
            <div className={styles.ipadContainer}>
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
            <ScrambleText text="CONTACT US" trigger="hover" speed={0.5} />
          </a>
        </div>
      </div>

      {/* Section Divider Below */}
      <div className={styles.dividerWrapper}>
        <SectionDivider title="The setup" />
      </div>
    </section>
  );
}
