'use client';

import React from 'react';
import Image from 'next/image';
import SectionDivider from './SectionDivider';
import ScrambleText from './ScrambleText';
import styles from './MechanicsSection.module.css';
import LeftSideMechanicsSVG from './LeftSideMechanicsSVG';
import RightSideMechanicsSVG from './RightSideMechanicsSVG';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MechanicsSection() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const leftColRef = React.useRef<HTMLDivElement>(null);
  const rightColRef = React.useRef<HTMLDivElement>(null);
  const leftTitleRef = React.useRef<HTMLHeadingElement>(null);
  const rightTitleRef = React.useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    // Left column animation
    gsap.from(leftColRef.current, {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: leftColRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Left Title diagonal entrance
    gsap.fromTo(leftTitleRef.current?.querySelectorAll('.scramble-container') || [], 
      { opacity: 0 }, 
      { 
        opacity: 1, 
        duration: 1.2, 
        stagger: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: leftColRef.current,
          start: 'top 85%',
        }
      }
    );

    // Right column animation
    gsap.from(rightColRef.current, {
      x: 50,
      opacity: 0,
      duration: 1,
      delay: 0.2, // Slight stagger
      ease: 'power3.out',
      scrollTrigger: {
        trigger: rightColRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Right Title diagonal entrance
    gsap.fromTo(rightTitleRef.current?.querySelectorAll('.scramble-container') || [], 
      { opacity: 0 }, 
      { 
        opacity: 1, 
        duration: 1.2, 
        stagger: 0.3,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: rightColRef.current,
          start: 'top 85%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section className={styles.section} ref={containerRef}>
      <div className={styles.dividerWrapper}>
        <SectionDivider title="MECHANICS" />
      </div>
      
      <div className={styles.container}>
        <div className={styles.columns}>
          {/* LEFT COLUMN: ONE ENDPOINT */}
          <div className={styles.columnLeft} ref={leftColRef}>
            <div className={styles.block}>
              <h2 className={styles.title} ref={leftTitleRef}>
                <ScrambleText text="One" trigger="scroll" characters="letters" delay={0} /><br />
                <ScrambleText text="Endpoint" trigger="scroll" characters="letters" delay={300} />
              </h2>
              <p className={styles.description}>
                Keep the same Google APIs, SDKs, prompts and application logic. Update a single endpoint and you're done — no migration, no rewrites.
              </p>
            </div>

            <div className={styles.contentArea}>
              <div className={styles.gridHorizontals} />
              <div className={styles.gridVerticals} />
              <div className={styles.svgWrapper}>
                <LeftSideMechanicsSVG className={styles.mechanicsSvg} />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INFRASTRUCTURE */}
          <div className={styles.columnRight} ref={rightColRef}>
            <div className={styles.block}>
              <h2 className={styles.title} ref={rightTitleRef}>
                <ScrambleText text="Our" trigger="scroll" characters="letters" delay={0} /><br />
                <ScrambleText text="Network" trigger="scroll" characters="letters" delay={300} />
              </h2>
              <p className={styles.description}>
                We negotiate volume rates with Google and pass the savings to you. Post-paid billing. Built for production traffic — up to 30,000 RPM and 99.99% uptime.
              </p>
            </div>

            <div className={styles.contentArea}>
              <div className={styles.gridHorizontals} />
              <div className={styles.gridVerticals} />
              <div className={styles.svgWrapper}>
                <RightSideMechanicsSVG className={styles.mechanicsSvg} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
