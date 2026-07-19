'use client';

import React, { useRef, useEffect } from 'react';
import styles from './ProblemSection.module.css';
import SectionDivider from './SectionDivider';
import ScrambleText from './ScrambleText';
import RiveAnimation from './RiveAnimation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProblemSection() {
  const cards = [
    {
      number: '01',
      text: 'Teams pay full retail API rates on every request to Google Cloud and Vertex AI. Costs scale linearly as you grow — with no discount in sight.',
      artboard: '01',
    },
    {
      number: '02',
      text: 'Self-hosting your own inference layer means huge upfront cost, a DevOps team to maintain it, and no real access to Google\'s models.',
      artboard: '02',
    },
    {
      number: '03',
      text: 'An all-or-nothing decision: overpay for the API, or build infrastructure you never wanted. Puzzle is the third option — same models, fraction of the cost.',
      artboard: '03',
    },
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [activeCard, setActiveCard] = React.useState(1);
  const [counterTop, setCounterTop] = React.useState(0);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const counterRef = useRef<HTMLDivElement>(null);

  // Clear array on each render to avoid duplicate elements
  cardsRefs.current = [];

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

    const updateCounter = (idx: number, progress: number, instant = false) => {
      const cardHeight = typeof window !== 'undefined' && window.innerWidth <= 1024 ? 450 : 500;
      const counterHeight = typeof window !== 'undefined' && window.innerWidth <= 1024 ? 28 : 36;
      
      let currentY = 0;
      if (idx === 0) {
        currentY = cardHeight * progress;
      } else if (idx === 1) {
        currentY = cardHeight + cardHeight * progress;
      } else if (idx === 2) {
        const startY = 2 * cardHeight;
        const endY = 3 * cardHeight - counterHeight;
        currentY = startY + (endY - startY) * progress;
      }

      // Clamp currentY within the bounds [0, 3 * cardHeight - counterHeight]
      const maxY = 3 * cardHeight - counterHeight;
      currentY = Math.max(0, Math.min(maxY, currentY));

      // Determine the active card number based on currentY
      let activeNum = 1;
      if (currentY >= 2 * cardHeight) {
        activeNum = 3;
      } else if (currentY >= cardHeight) {
        activeNum = 2;
      } else {
        activeNum = 1;
      }

      if (counterRef.current) {
        const currentText = `0${activeNum}/03`;
        if (counterRef.current.innerText !== currentText) {
          counterRef.current.innerText = currentText;
          setActiveCard(activeNum);
        }
      }
    };

    const lockCounter = (num: number, instant = false) => {
      if (counterRef.current) {
        const currentText = `0${num}/03`;
        if (counterRef.current.innerText !== currentText) {
          counterRef.current.innerText = currentText;
          setActiveCard(num);
        }
      }
    };

    const triggers: ScrollTrigger[] = [];
    
    // Инициализация начальной позиции счетчика (мгновенно)
    lockCounter(1, true);
    
    // Небольшой таймаут гарантирует, что DOM полностью отрисован для ScrollTrigger
    setTimeout(() => {
      const isMobile = typeof window !== 'undefined' && window.innerWidth <= 1024;

      cardsRefs.current.forEach((card, idx) => {
        if (!card) return;

        const st = ScrollTrigger.create({
          trigger: card,
          start: () => isMobile ? 'top 60px' : 'top 25%',
          end: () => isMobile ? 'bottom 60px' : 'bottom 25%',
          onToggle: (self) => {
            if (isMobile && self.isActive) {
              lockCounter(idx + 1);
            }
          },
          onUpdate: (self) => {
            if (!isMobile) {
              updateCounter(idx, self.progress);
            }
          },
          onLeave: () => {
            if (!isMobile && idx === 2) {
              lockCounter(3);
            }
          },
          onLeaveBack: () => {
            if (!isMobile && idx === 0) {
              lockCounter(1);
            }
          },
          onRefresh: (self) => {
            if (isMobile) {
              if (self.isActive) {
                lockCounter(idx + 1);
              } else if (idx === 2 && self.progress >= 1) {
                lockCounter(3);
              } else if (idx === 0 && self.progress <= 0) {
                lockCounter(1);
              }
            } else {
              if (self.isActive) {
                updateCounter(idx, self.progress, true);
              } else if (idx === 2 && self.progress >= 1) {
                lockCounter(3, true);
              } else if (idx === 0 && self.progress <= 0) {
                lockCounter(1, true);
              }
            }
          }
        });
        triggers.push(st);
      });
    }, 100);

    return () => {
      titleTween?.scrollTrigger?.kill();
      triggers.forEach(st => st.kill());
    };
  }, []);

  return (
    <div className={styles.container} ref={sectionRef}>
      <section className={styles.section} id="core-problem">
        <div className={styles.leftCol}>
          <h2 className={styles.title} ref={titleRef}>
            <ScrambleText text="The API" trigger="scroll" characters="letters" delay={0} /><br />
            <ScrambleText text="Cost" trigger="scroll" characters="letters" delay={300} /><br />
            <ScrambleText text="Problem" trigger="scroll" characters="letters" delay={600} />
          </h2>
        </div>
        
        <div className={styles.rightCol}>
          <div className={styles.counterWrapper}>
            <div 
              ref={counterRef}
              className={styles.dynamicCounter}
            >
              0{activeCard}/03
            </div>
          </div>

          {cards.map((card, idx) => (
            <div 
              key={idx} 
              className={styles.card} 
              ref={el => { if (el) cardsRefs.current[idx] = el; }}
            >
              <div className={styles.animationWrapper}>
                <RiveAnimation 
                   src="/assets/animations/metric_-_the_setup.riv"
                  artboard={card.artboard}
                  stateMachine="State Machine 1"
                  className={styles.riveCanvas}
                />
              </div>
              
              <div className={styles.textWrapper}>
                <span className={styles.cardNumber}>{card.number}</span>
                <p className={card.number === '03' ? `${styles.cardText} ${styles.cardTextSmall}` : styles.cardText}>
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Divider exactly like in the design with a gap from the section border */}
      <div className={styles.dividerWrapper}>
        <SectionDivider title="THE CORE PROBLEM" />
      </div>
    </div>
  );
}
