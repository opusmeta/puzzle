'use client';

import React, { useState, useRef } from 'react';
import SectionDivider from './SectionDivider';
import ScrambleText from './ScrambleText';
import styles from './FaqSection.module.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { useTranslation } from './LanguageContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqSection() {
  const { t } = useTranslation();
  const FAQ_ITEMS: FaqItem[] = [
    {
      question: t('faq.q1'),
      answer: t('faq.a1')
    },
    {
      question: t('faq.q2'),
      answer: t('faq.a2')
    },
    {
      question: t('faq.q3'),
      answer: t('faq.a3')
    },
    {
      question: t('faq.q4'),
      answer: t('faq.a4')
    },
    {
      question: t('faq.q5'),
      answer: t('faq.a5')
    },
    {
      question: t('faq.q6'),
      answer: t('faq.a6')
    },
    {
      question: t('faq.q7'),
      answer: t('faq.a7')
    },
    {
      question: t('faq.q8'),
      answer: t('faq.a8')
    },
    {
      question: t('faq.q9'),
      answer: t('faq.a9')
    },
    {
      question: t('faq.q10'),
      answer: t('faq.a10')
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const VISIBLE_COUNT = 5;
  const visibleItems = showAll ? FAQ_ITEMS : FAQ_ITEMS.slice(0, VISIBLE_COUNT);

  const toggleItem = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useGSAP(() => {
    gsap.fromTo(titleRef.current?.querySelectorAll('.scramble-container') || [],
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        stagger: 0.3,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section className={styles.section} ref={containerRef} id="faq">
      <div className={styles.dividerWrapper}>
        <SectionDivider title={t('faq.divider')} />
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.mainContent}>
            <h2 className={styles.title} ref={titleRef}>
              <ScrambleText text={t('faq.title.line1')} trigger="scroll" characters="letters" delay={0} /><br />
              <ScrambleText text={t('faq.title.line2')} trigger="scroll" characters="letters" delay={200} /><br />
              <ScrambleText text={t('faq.title.line3')} trigger="scroll" characters="letters" delay={400} />
            </h2>

            <div className={styles.accordion}>
              {visibleItems.map((item, idx) => {
                const isOpen = activeIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className={`${styles.item} ${isOpen ? styles.active : ''}`}
                  >
                    <button 
                      className={styles.trigger}
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className={styles.question}>{item.question}</span>
                      <span className={styles.icon}>
                        <span className={styles.iconLine} />
                        <span className={styles.iconLine} />
                      </span>
                    </button>
                    <div 
                      className={styles.content}
                      style={{
                        maxHeight: isOpen ? '250px' : '0px',
                        opacity: isOpen ? 1 : 0
                      }}
                    >
                      <p className={styles.answer}>{item.answer}</p>
                    </div>
                  </div>
                );
              })}

              {/* Show More / Show Less button */}
              <button
                className={styles.showMoreBtn}
                onClick={() => {
                  setShowAll(prev => !prev);
                  if (showAll) setActiveIndex(null);
                }}
              >
                <span className={styles.showMoreArrow}>{showAll ? '↑' : '↓'}</span>
                <span>{showAll ? t('faq.showLess') : `${t('faq.showMore')} (${FAQ_ITEMS.length - VISIBLE_COUNT})`}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
