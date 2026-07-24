'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import ScrambleText from './ScrambleText';
import styles from './CoverageSection.module.css';
import SectionDivider from './SectionDivider';
import RiveAnimation from './RiveAnimation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

import { useTranslation } from './LanguageContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CoverageCardProps {
  title: string;
  artboard: string;
  icon: string;
  color?: string;
  bottomBg?: string;
}

const CoverageCard: React.FC<CoverageCardProps> = ({ title, artboard, icon, color = '#FCFCF4', bottomBg }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.riveWrapper} style={{ borderColor: color }}>
          <div className={styles.iconCross1} />
          <div className={styles.iconCross2} />
          <div className={styles.riveContainer}>
            <RiveAnimation 
              src="/assets/animations/metric_-_everything_onchain_priced_to_reality.riv"
              artboard={artboard}
              className={styles.riveIcon}
            />
          </div>
        </div>
      </div>
      
      <div className={styles.cardContent}>
        <div className={styles.smallIconsRow}>
          <div className={styles.smallIconBox}>
            <Image 
              src={icon} 
              alt="token" 
              width={40} 
              height={40} 
              className={styles.smallIcon} 
            />
          </div>
        </div>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
      
      {/* Background diagonal line */}
      <div className={styles.diagonalBg} />
      
      {/* Bottom decorative bar */}
      {bottomBg && (
        <div className={styles.bottomBar}>
          <Image
            src={bottomBg}
            alt=""
            fill
            sizes="25vw"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}
    </div>
  );
};

export const CoverageSection: React.FC = () => {
  const { t } = useTranslation();
  const features = [
    {
      title: 'NANO BANANA',
      artboard: 'commodities/FX',
      icon: '/models/photo.svg',
      color: '#FCFCF4',
      bottomBg: '/card_bg/firstcard_backg.png',
    },
    {
      title: 'VEO',
      artboard: 'equities/RWAs',
      icon: '/models/video.svg',
      color: '#84E0F7',
      bottomBg: '/card_bg/secondcard_backg.png',
    },
    {
      title: 'OMNI',
      artboard: 'majors + tokenized',
      icon: '/models/film.svg',
      color: '#3DB1CF',
      bottomBg: '/card_bg/thirdcard_backg.png',
    },
    {
      title: 'GEMINI',
      artboard: 'options/prediction',
      icon: '/models/text.svg',
      color: '#0096BA',
      bottomBg: '/card_bg/fourthcard_backg.png',
    }
  ];
  
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const titleTween = gsap.fromTo(titleRef.current?.querySelectorAll('.scramble-container') || [], 
      { opacity: 0 }, 
      { 
        opacity: 1, 
        duration: 1.2, 
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    return () => {
      titleTween.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section className={styles.section} ref={sectionRef}>
      <SectionDivider title={t('coverage.divider')} />

      <div className={styles.container}>
        <div className={styles.titleWrapper}>
          <h2 className={styles.title} ref={titleRef}>
            <ScrambleText text={t('coverage.title.line1')} trigger="scroll" characters="letters" delay={0} />{' '}
            <br className={styles.mobileBreakOnly} />
            <ScrambleText text={t('coverage.title.line2')} trigger="scroll" characters="letters" delay={150} /><br />
            <ScrambleText text={t('coverage.title.line3')} trigger="scroll" characters="letters" delay={300} />
          </h2>
        </div>

        <div className={styles.grid}>
          {/* Side Border Line Left */}
          <div className={styles.sideLine}>
            <div className={styles.sideLineIndicator} />
          </div>

          <div className={styles.cardsContainer}>
            {features.map((item, index) => (
              <CoverageCard key={index} {...item} />
            ))}
          </div>

          {/* Side Border Line Right */}
          <div className={styles.sideLine}>
            <div className={styles.sideLineIndicator} />
          </div>
        </div>
      </div>
    </section>
  );
};

