'use client';

import React, { useState, useRef } from 'react';
import SectionDivider from './SectionDivider';
import ScrambleText from './ScrambleText';
import styles from './FaqSection.module.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How quickly can I get started?',
    answer: 'Register in under 2 minutes, get your API key, and swap the base URL in your existing SDK. You are ready to go with zero configuration.'
  },
  {
    question: 'How does post-payment and overdraft work?',
    answer: 'Unlike traditional prepaid services, Puzzle operates on a post-payment model. Every verified developer account starts with an overdraft limit of up to $500K, ensuring your production code never runs out of credits or drops requests during usage spikes.'
  },
  {
    question: 'Do I need to rewrite my application code?',
    answer: 'No. Puzzle is 100% compatible with existing Google Gemini APIs and SDKs. You simply replace the base URL/endpoint in your configuration and leave the rest of your application logic, prompts, and parameters untouched.'
  },
  {
    question: 'What happens during a model or API outage?',
    answer: 'Puzzle is built for high-throughput production workloads. If Google or Vertex AI encounters rate limits or brief outages, our infrastructure automatically retries the request up to 10 times with exponential backoff. We maintain a 99.99% uptime guarantee.'
  },
  {
    question: 'Is there a limit on throughput (RPM)?',
    answer: 'By default, verified accounts support up to 30,000 RPM (Requests Per Minute) and 3 million requests per day. For custom enterprise pools, this limit can be scaled to 100,000+ RPM.'
  },
  {
    question: 'How does the quality of Omni & Veo compare to Google directly?',
    answer: 'The outputs are identical. Puzzle does not compress, alter, or filter outputs in a way that reduces quality. You receive the exact same raw data, resolution, and fidelity as direct Google Cloud inference.'
  },
  {
    question: 'Are my prompts and generated data used for training?',
    answer: 'No. Puzzle enforces a strict zero-data-retention policy for training. Your prompts, inputs, and generated images or videos are never stored permanently or used to train Google\'s models or our own.'
  },
  {
    question: 'What payment methods are supported?',
    answer: 'We accept cryptocurrency payments (USDT/USDC/BTC preferred) and bank transfers (wire transfers) for team and corporate accounts.'
  },
  {
    question: 'Where are the generated outputs stored?',
    answer: 'Image and video outputs from Omni and Veo are hosted on our high-speed, secure S3 storage. You receive secure presigned URLs with configurable TTL (Time-To-Live) for safe retrieval.'
  },
  {
    question: 'Do you offer service level agreements (SLAs)?',
    answer: 'Yes. For enterprise customers on custom dedicated routes, we offer contract-backed 99.99% availability SLAs and dedicated 24/7 support channels.'
  }
];

export default function FaqSection() {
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
        <SectionDivider title="FAQ" />
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.mainContent}>
            <h2 className={styles.title} ref={titleRef}>
              <ScrambleText text="Frequently" trigger="scroll" characters="letters" delay={0} /><br />
              <ScrambleText text="Asked" trigger="scroll" characters="letters" delay={200} /><br />
              <ScrambleText text="Questions" trigger="scroll" characters="letters" delay={400} />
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
                <span>{showAll ? 'SHOW LESS' : `SHOW MORE (${FAQ_ITEMS.length - VISIBLE_COUNT})`}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
