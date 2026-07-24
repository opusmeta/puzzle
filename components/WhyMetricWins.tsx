'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import SectionDivider from './SectionDivider';
import ScrambleText from './ScrambleText';
import { useTranslation } from './LanguageContext';
import PuzzleGlobe from './ui/wireframe-dotted-globe';
import styles from './WhyMetricWins.module.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ---- Wave animation config (from sandbox) ---- */
export type WaveConfig = {
  totalDuration: number;
  wipeDuration: number;
  returnDuration: number;
  startOffset: number;
  easing: string;
  easingPower: number;
  beige: { startWidth: number; peakWidth: number; peakAt: number; shrinkStart: number };
  olive: { startWidth: number; peakWidth: number; peakAt: number; shrinkStart: number };
  textStart: number;
};

const WAVE_DESKTOP: WaveConfig = {
  totalDuration: 0.6,
  wipeDuration: 0.1,
  returnDuration: 0.45,
  startOffset: 29,
  easing: 'custom',
  easingPower: 1.9,
  beige: { startWidth: 8, peakWidth: 21, peakAt: 34, shrinkStart: 35 },
  olive: { startWidth: 5, peakWidth: 19, peakAt: 34, shrinkStart: 38 },
  textStart: 0,
};

const WAVE_MOBILE: WaveConfig = {
  totalDuration: 0.35, // slightly faster
  wipeDuration: 0.1,
  returnDuration: 0.35,
  startOffset: 29,
  easing: 'custom',
  easingPower: 1.9,
  beige: { startWidth: 8, peakWidth: 21, peakAt: 34, shrinkStart: 35 },
  olive: { startWidth: 5, peakWidth: 19, peakAt: 34, shrinkStart: 38 },
  textStart: 0,
};

function ease(t: number, config: WaveConfig): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;

  if (config.easing === 'linear') return t;
  if (config.easing === 'easeOut') return 1 - Math.pow(1 - t, 3);

  if (config.easing === 'custom') {
    const p = config.easingPower || 3;
    return t < 0.5
      ? Math.pow(2, p - 1) * Math.pow(t, p)
      : 1 - Math.pow(-2 * t + 2, p) / 2;
  }

  // Default: easeInOutCubic
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function getBlockWidth(p: number, cfg: WaveConfig['beige'], config: WaveConfig): number {
  const peakP = cfg.peakAt / 100;
  const shrinkP = Math.max(peakP, (cfg.shrinkStart || 0) / 100);

  if (p <= 0) return cfg.startWidth;
  if (p >= 1) return 0;

  if (p <= peakP) {
    // Phase 1: Growth. Ends with 0 velocity at peakP.
    return lerp(cfg.startWidth, cfg.peakWidth, ease(p / peakP, config));
  }
  if (p <= shrinkP) {
    // Phase 2: Hold. Constant peak width.
    return cfg.peakWidth;
  }
  // Phase 3: Shrink. Starts with 0 velocity at shrinkP.
  return lerp(cfg.peakWidth, 0, ease((p - shrinkP) / (1 - shrinkP), config));
}

interface WaveRowProps {
  index: number;
  item: { id: string; title: string; desc: string };
  activeRow: number | null;
  toggleRow: (i: number) => void;
}


function WaveRow({ index, item, activeRow, toggleRow }: WaveRowProps) {
  const [hovered, setHovered] = React.useState(false);
  const blueRef = React.useRef<HTMLDivElement>(null);
  const oliveRef = React.useRef<HTMLDivElement>(null);
  const beigeRef = React.useRef<HTMLDivElement>(null);
  const textWrapRef = React.useRef<HTMLDivElement>(null);
  const passiveRef = React.useRef<HTMLDivElement>(null);
  const animRef = React.useRef<number | null>(null);
  const progressRef = React.useRef(0);
  const isActive = hovered || activeRow === index;

  const [isMobile, setIsMobile] = React.useState(false);

  React.useLayoutEffect(() => {
    setIsMobile(window.innerWidth <= 1100);
    const handler = () => setIsMobile(window.innerWidth <= 1100);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  React.useEffect(() => {
    const config = isMobile ? WAVE_MOBILE : WAVE_DESKTOP;
    const startTime = performance.now();
    const startProgress = progressRef.current;
    const targetProgress = isActive ? 1 : 0;
    const duration = isActive ? config.totalDuration : config.returnDuration;

    const animate = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const t = Math.min(elapsed / duration, 1);

      // p is linear progress (0..1)
      const p = lerp(startProgress, targetProgress, t);
      progressRef.current = p;

      // The "Master Edge" is now the blue layer's right edge
      const masterProgress = ease(p, config);
      const blueRight = lerp(-config.startOffset, 100, masterProgress);

      const beigeW = getBlockWidth(p, config.beige, config);
      const oliveW = getBlockWidth(p, config.olive, config);

      // Position logic: blueRight -> [OLIVE][BEIGE]
      // The other layers are pushed ahead of the blue master edge
      const oliveLeft = blueRight;
      const beigeLeft = oliveLeft + oliveW;

      if (blueRef.current) {
        blueRef.current.style.transform = `translate3d(0%, 0, 0) scale3d(${Math.max(0, blueRight) / 100}, 1, 1)`;
      }

      // Olive: pushed by blue
      if (oliveRef.current) {
        oliveRef.current.style.transform = `translate3d(${oliveLeft}%, 0, 0) scale3d(${Math.max(0, oliveW) / 100}, 1, 1)`;
      }

      // Beige: pushed by olive
      if (beigeRef.current) {
        beigeRef.current.style.transform = `translate3d(${beigeLeft}%, 0, 0) scale3d(${Math.max(0, beigeW) / 100}, 1, 1)`;
      }

      // Text reveal: MUST use clipPath to reveal text IN PLACE without moving it.
      // Reset any transforms that might have been applied.
      if (textWrapRef.current) {
        textWrapRef.current.style.transform = '';
        textWrapRef.current.style.clipPath = `inset(0 ${Math.max(0, Math.min(100, 100 - blueRight))}% 0 0)`;
      }

      if (passiveRef.current) {
        passiveRef.current.style.transform = '';
        passiveRef.current.style.clipPath = `inset(0 0 0 ${Math.max(0, Math.min(100, blueRight))}%)`;
      }

      if (t < 1) {
        animRef.current = requestAnimationFrame(animate);
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, [isActive, isMobile]);

  return (
    <div
      className={`${styles.row} ${activeRow === index ? styles.active : ''}`}
      onClick={() => toggleRow(index)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={styles.bgLayers}>
        <div className={styles.layerBlue} ref={blueRef} />
        <div className={styles.layerOlive} ref={oliveRef} />
        <div className={styles.layerBeige} ref={beigeRef} />
      </div>

      <div className={styles.rowContentPassive}>
        <div className={styles.itemContainer}>
          <div className={styles.iconContainer}>
            <div className={styles.diagonalLine} />
          </div>
          <div className={styles.contentWrapper} ref={passiveRef}>
            <div className={styles.textContainer}>
              <span className={styles.largeText}>{item.title}</span>
            </div>
            <div className={styles.placeholderContainer}>
              <span className={styles.placeholderText}>{item.id}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.rowContentActiveWrapper}>
        <div className={styles.rowContentActive}>
          <div className={styles.itemContainer}>
            <div className={styles.iconContainer} style={isMobile ? { opacity: 0 } : undefined}>
              <div className={styles.diagonalLine} />
            </div>
            <div className={styles.contentWrapper} ref={textWrapRef}>
              <div className={styles.textContainer}>
                <span className={styles.largeText}>{item.title}</span>
              </div>
              <div className={styles.placeholderContainer}>
                <span className={styles.activeDesc}>{item.desc}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function WhyMetricWins() {
  const { t } = useTranslation();
  const [activeRow, setActiveRow] = React.useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const svgRef = useRef<HTMLDivElement>(null);
  const bgLinesRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = React.useState(true);

  const toggleRow = (index: number) => {
    setActiveRow(activeRow === index ? null : index);
  };

  useLayoutEffect(() => {
    if (!sectionRef.current || !svgRef.current || !listRef.current || !footerRef.current || !titleRef.current) return;

    const mm = gsap.matchMedia();
    const section = sectionRef.current;

    // GSAP infinite background animations
    const crossTween = gsap.to(section.querySelector(`.${styles.rotatingCross}`), {
      rotation: 360,
      duration: 50,
      ease: 'none',
      repeat: -1
    });

    const desktopDashTweens = gsap.utils.toArray('.desktop-dash').map((el: any) => {
      return gsap.fromTo(el,
        { strokeDashoffset: 0 },
        {
          strokeDashoffset: -24.16,
          duration: 1,
          ease: 'none',
          repeat: -1
        }
      );
    });

    const mobileDashTweens = gsap.utils.toArray('.mobile-dash').map((el: any) => {
      return gsap.fromTo(el,
        { strokeDashoffset: 0 },
        {
          strokeDashoffset: -24.16,
          duration: 2.2,
          ease: 'none',
          repeat: -1
        }
      );
    });

    const dashTweens = [...desktopDashTweens, ...mobileDashTweens];

    mm.add({
      isDesktop: "(min-width: 1101px)",
      isMobile: "(max-width: 1100px)"
    }, (context) => {
      const { isDesktop } = context.conditions as { isDesktop: boolean };
      setIsDesktop(isDesktop);

      const calculateAnimations = () => {
        if (!isDesktop) {
          document.documentElement.style.setProperty('--wmw-move-distance', '0px');
          return { moveDistance: 0 };
        }
        if (!sectionRef.current || !titleRef.current || !listRef.current) return { moveDistance: 0 };
        const title = titleRef.current!;
        const heroSection = title.parentElement as HTMLElement | null;

        const heroHeight = heroSection ? heroSection.offsetHeight : 0;
        const titleTop = title.offsetTop;
        const titleHeight = title.offsetHeight;
        const titleBottom = titleTop + titleHeight;

        const targetTop = titleBottom + 40;
        let moveDistance = heroHeight - targetTop;

        document.documentElement.style.setProperty('--wmw-move-distance', `${Math.abs(moveDistance)}px`);

        return { moveDistance };
      };

      if (isDesktop) {
        // STAGGERED ENTRANCE FOR ROWS
        const rows = listRef.current!.querySelectorAll(`.${styles.row}`);
        const diagonalLines = listRef.current!.querySelectorAll(`.${styles.diagonalLine}`);

        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          }
        });

        entranceTl.to(footerRef.current, {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
        }, 0);

        entranceTl.fromTo(titleRef.current!.querySelectorAll('.scramble-container'),
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.2,
            stagger: 0.3,
            ease: 'power2.out'
          },
          0
        );

        entranceTl.to(rows, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out'
        }, 0.2);

        entranceTl.to(diagonalLines, {
          rotate: 53.36,
          duration: 1.2,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.75)'
        }, 0.4);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => {
              const { moveDistance } = calculateAnimations();
              return `+=${Math.abs(moveDistance) + 150}`;
            },
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        const vw = window.innerWidth / 100;
        const baseScale = Math.min(Math.max(1.0, 0.06 * vw + 0.4), 1.8);

        gsap.set(svgRef.current, { scale: baseScale });

        tl.to(svgRef.current, {
          opacity: 0,
          ease: 'power1.inOut',
          duration: 0.45,
        }, 0);

        const timeScaleObj = { val: 1 };
        tl.to(timeScaleObj, {
          val: 6,
          ease: 'power1.in',
          duration: 0.45,
          onUpdate: () => {
            crossTween.timeScale(timeScaleObj.val);
            dashTweens.forEach(t => t.timeScale(timeScaleObj.val));
          }
        }, 0);

        tl.to([listRef.current, footerRef.current], {
          y: () => -calculateAnimations().moveDistance,
          ease: 'none',
          duration: 1,
        }, 0);
      } else {
        // --- MOBILE/TABLET (NO GSAP SCROLLTRIGGERS) ---
        // Instantly display components natively to avoid heavy GSAP ScrollTrigger calculation stutters/jumps
        const scrambleContainers = titleRef.current!.querySelectorAll('.scramble-container');
        const rows = listRef.current!.querySelectorAll(`.${styles.row}`);
        const diagonalLines = listRef.current!.querySelectorAll(`.${styles.diagonalLine}`);

        gsap.set(footerRef.current, { opacity: 1 });
        if (scrambleContainers.length > 0) {
          gsap.set(scrambleContainers, { opacity: 1 });
        }
        gsap.set(rows, { opacity: 1, y: 0 });
        gsap.set(diagonalLines, { rotate: 53.36 });
      }

      calculateAnimations();
    }, section);

    // Removed manual resize listener because it overrides GSAP's ignoreMobileResize
    // and causes massive lag/freezes on mobile when the address bar collapses.

    // Initialize Learn More line state
    const initialLine = sectionRef.current?.querySelector(`.${styles.footerLineInner}`);
    if (initialLine) {
      gsap.set(initialLine, { xPercent: -101 });
    }

    return () => {
      crossTween.kill();
      dashTweens.forEach(t => t.kill());
      mm.revert();
    };
  }, []);

  // Lightweight native scroll fade-out & scale-down for SVG on mobile/tablet viewports
  React.useEffect(() => {
    if (isDesktop) {
      // Clear CSS custom properties if user resized to desktop
      if (svgRef.current) {
        svgRef.current.style.removeProperty('--wmw-mobile-opacity');
        svgRef.current.style.removeProperty('--wmw-mobile-scale');
      }
      return;
    }

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (listRef.current && svgRef.current) {
            const listTop = listRef.current.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Fade out and scale down the SVG/lines as the features list scrolls up into view
            const startFade = windowHeight * 0.85;
            const endFade = windowHeight * 0.35;

            const rawProgress = (listTop - endFade) / (startFade - endFade);
            const progress = Math.max(0, Math.min(1, rawProgress));

            svgRef.current.style.setProperty('--wmw-mobile-opacity', progress.toString());
            svgRef.current.style.setProperty('--wmw-mobile-scale', progress.toString());
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isDesktop]);


  return (
    <section className={styles.section} ref={sectionRef}>
      <SectionDivider title={t('why.divider')} />

      <div className={styles.container}>
        <div className={styles.heroSection}>
          <h2 className={styles.title} ref={titleRef}>
            <ScrambleText text={t('why.title.line1')} trigger="scroll" characters="letters" delay={0} /><br />
            <ScrambleText text={t('why.title.line2')} trigger="scroll" characters="letters" delay={300} /><br />
            <ScrambleText text={t('why.title.line3')} trigger="scroll" characters="letters" delay={600} />
          </h2>

          <div className={styles.svgWrapper} ref={svgRef}>
            <PuzzleGlobe size={isDesktop ? 440 : 280} className={styles.globeCanvas} />
          </div>

          <div className={styles.footer} ref={footerRef}>
            <div
              className={styles.learnMoreWrapper}
              onMouseEnter={(e) => {
                const line = e.currentTarget.querySelector(`.${styles.footerLineInner}`);
                if (line) {
                  gsap.killTweensOf(line);
                  gsap.set(line, { xPercent: -101 });
                  gsap.to(line, { xPercent: 0, duration: 0.9, ease: 'expo.out' });
                }
              }}
              onMouseLeave={(e) => {
                const line = e.currentTarget.querySelector(`.${styles.footerLineInner}`);
                if (line) {
                  gsap.killTweensOf(line);
                  gsap.to(line, {
                    xPercent: 101,
                    duration: 0.9,
                    ease: 'expo.out',
                    onComplete: () => {
                      gsap.set(line, { xPercent: -101 });
                    }
                  });
                }
              }}
            >
              <Link href="/docs" className={styles.learnMore}>
                <svg className={styles.arrowSvg} viewBox="0 0 15 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 0V6.48729H14M10 11L14 6.48729L10 1.97444" stroke="currentColor" strokeWidth="2" strokeLinejoin="bevel" />
                </svg>
                <span className={styles.learnMoreText}>{t('why.learnMore')}</span>
              </Link>
              <div className={styles.footerLine}>
                <div className={styles.footerLineInner} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.featuresList} ref={listRef}>
          {[
            { id: '1', title: t('why.row1.title'), desc: t('why.row1.desc') },
            { id: '2', title: t('why.row2.title'), desc: t('why.row2.desc') },
            { id: '3', title: t('why.row3.title'), desc: t('why.row3.desc') },
            { id: '4', title: t('why.row4.title'), desc: t('why.row4.desc') },
            { id: '5', title: t('why.row5.title'), desc: t('why.row5.desc') }
          ].map((item, index) => (
            <WaveRow
              key={index}
              index={index}
              item={item}
              activeRow={activeRow}
              toggleRow={toggleRow}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
