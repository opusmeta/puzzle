'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BackedBy from '@/components/BackedBy';
import IpadSection from '@/components/IpadSection';
import ProblemSection from '@/components/ProblemSection';
import TextRevealSection from '@/components/TextRevealSection';
import MechanicsSection from '@/components/MechanicsSection';
import WhyMetricWins from '@/components/WhyMetricWins';
import { CoverageSection } from '@/components/CoverageSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import ScrollOptimizer from '@/components/ScrollOptimizer';
import SmoothScroll from '@/components/SmoothScroll';
import PromoLoader from '@/components/PromoLoader';
import styles from './page.module.css';

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [isCornersReady, setIsCornersReady] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [loaderActive, setLoaderActive] = useState(true);

  // Loading progress simulation
  useEffect(() => {
    if (!isCornersReady) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsExiting(true), 400);
          return 100;
        }
        const inc = Math.floor(Math.random() * 8) + 4; // fast and dynamic load
        return Math.min(prev + inc, 100);
      });
    }, 70);

    return () => clearInterval(interval);
  }, [isCornersReady]);

  // Lock scroll during loading
  useEffect(() => {
    if (loaderActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loaderActive]);

  return (
    <>
      {loaderActive && (
        <PromoLoader
          progress={progress}
          isExiting={isExiting}
          isLanding={true}
          onCornersReady={() => setIsCornersReady(true)}
          onExitComplete={() => setLoaderActive(false)}
        />
      )}
      <main className={styles.main}>
        {/* <ScrollOptimizer /> */}
        <SmoothScroll />
        <Header />
        <Hero />
        <BackedBy />
        <div id="the-setup">
          <IpadSection />
        </div>
        <ProblemSection />
        <TextRevealSection />
        <div id="how-it-works">
          <MechanicsSection />
        </div>
        <div id="why-puzzle">
          <WhyMetricWins />
        </div>
        <div id="coverage">
          <CoverageSection />
        </div>
        <div id="faq">
          <FaqSection />
        </div>
        <Footer />
      </main>
    </>
  );
}
