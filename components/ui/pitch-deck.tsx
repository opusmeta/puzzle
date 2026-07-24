"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 4;
  const [monthlySpend, setMonthlySpend] = useState(10000);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<'curl' | 'typescript' | 'python'>('curl');

  const puzzleCost = Math.round(monthlySpend * 0.3);
  const savings = monthlySpend - puzzleCost;

  const nextSlide = () => {
    if (currentSlide < totalSlides) setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 1) setCurrentSlide((prev) => prev - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        if (currentSlide < totalSlides) setCurrentSlide((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentSlide > 1) setCurrentSlide((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  {/* HUD Corner Bracket Decorator */}
  const HudCorners = () => (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 10, height: 10, borderTop: '2px solid #84E0F7', borderLeft: '2px solid #84E0F7', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, right: 0, width: 10, height: 10, borderTop: '2px solid #84E0F7', borderRight: '2px solid #84E0F7', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: 10, height: 10, borderBottom: '2px solid #84E0F7', borderLeft: '2px solid #84E0F7', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, right: 0, width: 10, height: 10, borderBottom: '2px solid #84E0F7', borderRight: '2px solid #84E0F7', pointerEvents: 'none' }} />
    </>
  );

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: '#1D1D1F',
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        color: '#fff',
        fontFamily: "'FoundryGridnik', 'Inter', -apple-system, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        overflow: 'hidden',
        userSelect: 'none'
      }}
    >
      <style>{`
        @media print {
          header, footer, button { display: none !important; }
          body, html { background: #1D1D1F !important; color: #fff !important; }
          .slide-container { page-break-after: always !important; height: 100vh !important; display: flex !important; }
        }
      `}</style>

      {/* Header Navigation Bar */}
      <header
        style={{
          padding: '0.9rem 2.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #343435',
          background: 'rgba(18, 18, 20, 0.9)',
          backdropFilter: 'blur(16px)',
          zIndex: 50
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', textDecoration: 'none' }}>
            <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={22} height={24} priority />
            <span style={{ fontWeight: 700, fontSize: '1.15rem', color: '#fff', letterSpacing: '-0.02em' }}>PUZZLE</span>
          </Link>
          <span style={{ color: '#343435' }}>|</span>
          <span style={{ fontSize: '0.8rem', color: '#84E0F7', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ECA84', boxShadow: '0 0 6px #4ECA84' }} />
            Executive Pitch Deck
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ fontSize: '0.875rem', color: '#888', fontFamily: 'monospace' }}>
            Slide <strong style={{ color: '#84E0F7' }}>0{currentSlide}</strong> / 0{totalSlides}
          </div>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              onClick={prevSlide}
              disabled={currentSlide === 1}
              style={{
                background: currentSlide === 1 ? '#18181a' : '#262628',
                border: '1px solid #343435',
                color: currentSlide === 1 ? '#444' : '#fff',
                width: 38,
                height: 38,
                borderRadius: 6,
                cursor: currentSlide === 1 ? 'default' : 'pointer',
                fontWeight: 700,
                fontSize: '1rem',
                transition: 'all 0.15s ease'
              }}
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              disabled={currentSlide === totalSlides}
              style={{
                background: currentSlide === totalSlides ? '#18181a' : '#262628',
                border: '1px solid #343435',
                color: currentSlide === totalSlides ? '#444' : '#fff',
                width: 38,
                height: 38,
                borderRadius: 6,
                cursor: currentSlide === totalSlides ? 'default' : 'pointer',
                fontWeight: 700,
                fontSize: '1rem',
                transition: 'all 0.15s ease'
              }}
            >
              →
            </button>
          </div>

          <button
            onClick={handlePrint}
            style={{
              padding: '0.5rem 0.9rem',
              borderRadius: 6,
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid #343435',
              color: '#fff',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            🖨️ Export PDF
          </button>

          <button
            onClick={toggleFullscreen}
            style={{
              padding: '0.5rem 0.9rem',
              borderRadius: 6,
              background: 'rgba(132, 224, 247, 0.12)',
              border: '1px solid rgba(132, 224, 247, 0.35)',
              color: '#84E0F7',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 0 12px rgba(132, 224, 247, 0.2)'
            }}
          >
            {isFullscreen ? 'Exit Fullscreen' : '⤢ Fullscreen'}
          </button>
        </div>
      </header>

      {/* Main Slide Content Area */}
      <main style={{ flex: 1, padding: '2.5rem 4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflowY: 'auto' }}>
        {/* SLIDE 1: COVER & VALUE PROP */}
        {currentSlide === 1 && (
          <div className="slide-container" style={{ width: '100%', maxWidth: 1240, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.85rem', borderRadius: 4, background: 'rgba(132, 224, 247, 0.12)', border: '1px solid rgba(132, 224, 247, 0.3)', color: '#84E0F7', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#84E0F7', boxShadow: '0 0 6px #84E0F7' }} />
                GOOGLE AI COST OPTIMIZATION
              </div>
              <h1 style={{ fontSize: '3.5rem', fontWeight: 700, lineHeight: 1.05, margin: 0, letterSpacing: '-0.03em' }}>
                Cut Google AI API Costs by <span style={{ color: '#84E0F7', textShadow: '0 0 20px rgba(132, 224, 247, 0.3)' }}>up to 70%</span>
              </h1>
              <p style={{ fontSize: '1.15rem', color: '#aaa', lineHeight: 1.6, margin: '1.5rem 0 2rem 0' }}>
                Keep the exact same Google models (<strong style={{ color: '#fff' }}>Nano Banana Pro</strong>, <strong style={{ color: '#fff' }}>Veo 3 1080p</strong>, <strong style={{ color: '#fff' }}>Gemini 2.5 Flash</strong>), SDKs, prompts, and pipeline — while slashing monthly AI bill without a migration project.
              </p>

              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <div style={{ background: '#121214', border: '1px solid #343435', padding: '0.65rem 1rem', borderRadius: 8, fontSize: '0.85rem', color: '#4ECA84', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  ✓ Same Google SDKs & APIs
                </div>
                <div style={{ background: '#121214', border: '1px solid #343435', padding: '0.65rem 1rem', borderRadius: 8, fontSize: '0.85rem', color: '#4ECA84', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  ✓ 0 Lines of Code Changed
                </div>
                <div style={{ background: '#121214', border: '1px solid #343435', padding: '0.65rem 1rem', borderRadius: 8, fontSize: '0.85rem', color: '#4ECA84', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  ✓ 1M+ to 30k RPM Scale
                </div>
              </div>
            </div>

            {/* Interactive Billing Calculator Card */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 16, border: '1px solid #343435', padding: '2.25rem', boxShadow: '0 25px 60px rgba(0,0,0,0.6)' }}>
              <HudCorners />
              <div style={{ fontSize: '0.8rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem', fontWeight: 600 }}>
                Interactive Monthly Spend Calculator
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span style={{ color: '#aaa' }}>Current Google AI Monthly Bill:</span>
                  <strong style={{ color: '#fff', fontFamily: 'monospace', fontSize: '1rem' }}>${monthlySpend.toLocaleString()} / mo</strong>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="1000"
                  value={monthlySpend}
                  onChange={(e) => setMonthlySpend(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#84E0F7', cursor: 'pointer', height: 6 }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: '#161618', padding: '1.25rem', borderRadius: 10, border: '1px solid #262628', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: '#888' }}>Google Public Standard Rate</span>
                  <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#888', textDecoration: 'line-through', fontFamily: 'monospace' }}>
                    ${monthlySpend.toLocaleString()}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.925rem', fontWeight: 700, color: '#84E0F7' }}>Puzzle Wholesale Tier</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace', textShadow: '0 0 10px rgba(132, 224, 247, 0.3)' }}>
                    ${puzzleCost.toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{ background: 'rgba(78, 202, 132, 0.12)', border: '1px solid rgba(78, 202, 132, 0.35)', borderRadius: 10, padding: '1.1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', color: '#4ECA84', fontWeight: 700 }}>Potential Net Savings:</span>
                <span style={{ fontSize: '1.6rem', fontWeight: 700, color: '#4ECA84', fontFamily: 'monospace' }}>
                  up to ${savings.toLocaleString()} / mo
                </span>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 2: ARCHITECTURE & OUTCOMES */}
        {currentSlide === 2 && (
          <div className="slide-container" style={{ width: '100%', maxWidth: 1240, display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
            <div>
              <div style={{ display: 'inline-block', padding: '0.35rem 0.85rem', borderRadius: 4, background: 'rgba(132, 224, 247, 0.12)', border: '1px solid rgba(132, 224, 247, 0.3)', color: '#84E0F7', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                CLIENT OUTCOME & ARCHITECTURE
              </div>
              <h2 style={{ fontSize: '2.8rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
                Keep Google AI. Stop Paying Public Rates.
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#aaa', margin: '0.5rem 0 0 0' }}>
                Puzzle is a zero-migration cost-optimization proxy layer for engineering teams using Gemini, Veo, Nano Banana, or Vertex AI at scale.
              </p>
            </div>

            {/* Architecture Diagram Box */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 16, border: '1px solid #343435', padding: '2rem', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              <HudCorners />
              <div style={{ background: '#161618', border: '1px solid #343435', padding: '1.25rem 2rem', borderRadius: 10, textAlign: 'center', width: 230 }}>
                <div style={{ fontSize: '0.725rem', color: '#888', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.35rem' }}>CURRENT INGESTION</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>Google AI Requests</div>
              </div>

              <div style={{ display: 'flex', flexDir: 'column', alignItems: 'center', gap: '0.2rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#84E0F7', fontFamily: 'monospace' }}>0101 STREAM</span>
                <span style={{ fontSize: '1.5rem', color: '#84E0F7' }}>➔</span>
              </div>

              <div style={{ background: 'linear-gradient(135deg, rgba(132, 224, 247, 0.25) 0%, rgba(18, 18, 20, 0.9) 100%)', border: '1px solid #84E0F7', padding: '1.35rem 2.25rem', borderRadius: 10, textAlign: 'center', width: 260, boxShadow: '0 0 30px rgba(132, 224, 247, 0.25)' }}>
                <div style={{ fontSize: '0.75rem', color: '#84E0F7', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '0.35rem' }}>PUZZLE GATEWAY</div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff' }}>Wholesale Pricing Layer</div>
              </div>

              <div style={{ display: 'flex', flexDir: 'column', alignItems: 'center', gap: '0.2rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#84E0F7', fontFamily: 'monospace' }}>100% SOURCED</span>
                <span style={{ fontSize: '1.5rem', color: '#84E0F7' }}>➔</span>
              </div>

              <div style={{ background: '#161618', border: '1px solid #343435', padding: '1.25rem 2rem', borderRadius: 10, textAlign: 'center', width: 230 }}>
                <div style={{ fontSize: '0.725rem', color: '#888', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.35rem' }}>APPLICATION STACK</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>Application Unchanged</div>
              </div>
            </div>

            {/* 3 Outcome Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.5rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.8rem', color: '#84E0F7', fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.5rem' }}>01 / LOWER COGS</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>Lower Operating Costs</h3>
                <p style={{ fontSize: '0.875rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>
                  AI infrastructure spend becomes up to 70% cheaper without reducing model output quality, latency, or token limits.
                </p>
              </div>

              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.5rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.8rem', color: '#84E0F7', fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.5rem' }}>02 / EXTEND RUNWAY</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>More Runway & Margin</h3>
                <p style={{ fontSize: '0.875rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>
                  Capital saved goes directly back into product growth, GPU expansion, user acquisition, or company gross margins.
                </p>
              </div>

              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.5rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.8rem', color: '#84E0F7', fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.5rem' }}>03 / ZERO RISK</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>Zero Migration Risk</h3>
                <p style={{ fontSize: '0.875rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>
                  No refactoring required. Your existing prompts, Google SDK parameters, and application logic remain 100% untouched.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 3: HOW IT WORKS & CODE INTEGRATION */}
        {currentSlide === 3 && (
          <div className="slide-container" style={{ width: '100%', maxWidth: 1240, display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
            <div>
              <div style={{ display: 'inline-block', padding: '0.35rem 0.85rem', borderRadius: 4, background: 'rgba(132, 224, 247, 0.12)', border: '1px solid rgba(132, 224, 247, 0.3)', color: '#84E0F7', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                HOW IT WORKS
              </div>
              <h2 style={{ fontSize: '2.8rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
                From Current Spend to Lower Costs — Without Rebuilding
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#aaa', margin: '0.5rem 0 0 0' }}>
                Designed to validate savings first and keep technical onboarding under 5 minutes.
              </p>
            </div>

            {/* 4 Steps Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
              {[
                { num: '01', title: 'Share Usage', desc: 'Send your current monthly Google AI spend, request volume, and model mix.' },
                { num: '02', title: 'We Calculate', desc: 'We deliver an exact savings estimate and customized volume pricing SLA proposal.' },
                { num: '03', title: 'Receive Access', desc: 'Get your production API credentials (puz_live_...) and 5-min endpoint key swap.' },
                { num: '04', title: 'Keep Building', desc: 'Scale on official Google infrastructure with up to 30,000 RPM capacity.' },
              ].map((step, idx) => (
                <div key={idx} style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.35rem' }}>
                  <HudCorners />
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace', marginBottom: '0.5rem' }}>
                    {step.num}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.4rem 0' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.825rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Live Interactive Code Snippet Box */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.5rem' }}>
              <HudCorners />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {(['curl', 'typescript', 'python'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveCodeTab(tab)}
                      style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: 6,
                        background: activeCodeTab === tab ? '#84E0F7' : 'rgba(255, 255, 255, 0.05)',
                        border: 'none',
                        color: activeCodeTab === tab ? '#1D1D1F' : '#aaa',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        cursor: 'pointer',
                        textTransform: 'uppercase'
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace' }}>
                  Base URL: https://api.puzzle.team/v1
                </span>
              </div>

              <pre style={{ background: '#0c0c0e', padding: '1rem 1.25rem', borderRadius: 8, border: '1px solid #262628', color: '#84E0F7', fontFamily: 'monospace', fontSize: '0.85rem', margin: 0, overflowX: 'auto', lineHeight: 1.5 }}>
{activeCodeTab === 'curl' && `curl -X POST https://api.puzzle.team/v1/generations \\
  -H "Authorization: Bearer puz_live_9f82d1a3b5c7..." \\
  -H "Content-Type: application/json" \\
  -d '{"model": "nano-banana-pro", "prompt": "Cyber HUD hologram"}'`}

{activeCodeTab === 'typescript' && `import { PuzzleClient } from '@puzzle-ai/sdk';
const puzzle = new PuzzleClient({ apiKey: 'puz_live_9f82d1a3b5c7...' });
const res = await puzzle.generations.create({ model: 'nano-banana-pro', prompt: '...' });`}

{activeCodeTab === 'python' && `import puzzle
client = puzzle.Client(api_key="puz_live_9f82d1a3b5c7...")
response = client.generations.create(model="nano-banana-pro", prompt="...")`}
              </pre>
            </div>
          </div>
        )}

        {/* SLIDE 4: NEXT STEPS & CONTACT */}
        {currentSlide === 4 && (
          <div className="slide-container" style={{ width: '100%', maxWidth: 1240, display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: '3.5rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-block', padding: '0.35rem 0.85rem', borderRadius: 4, background: 'rgba(132, 224, 247, 0.12)', border: '1px solid rgba(132, 224, 247, 0.3)', color: '#84E0F7', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                NEXT STEPS & DEMO
              </div>
              <h2 style={{ fontSize: '3.2rem', fontWeight: 700, lineHeight: 1.1, margin: 0, letterSpacing: '-0.03em' }}>
                Book a 15-Minute Technical Walkthrough
              </h2>
              <p style={{ fontSize: '1.1rem', color: '#aaa', lineHeight: 1.6, margin: '1.25rem 0 2rem 0' }}>
                We walk through sourcing, calculate exact monthly savings, and answer implementation questions for your exact workload.
              </p>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <Link
                  href="/auth"
                  style={{
                    padding: '0.85rem 1.75rem',
                    borderRadius: 8,
                    background: '#84E0F7',
                    color: '#1D1D1F',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textDecoration: 'none',
                    boxShadow: '0 0 25px rgba(132, 224, 247, 0.4)'
                  }}
                >
                  Get Savings Estimate ➔
                </Link>
                <Link
                  href="/dashboard"
                  style={{
                    padding: '0.85rem 1.5rem',
                    borderRadius: 8,
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid #343435',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    textDecoration: 'none'
                  }}
                >
                  Explore Dashboard
                </Link>
              </div>
            </div>

            {/* Contact Card Box */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 16, border: '1px solid #343435', padding: '2.25rem', boxShadow: '0 25px 60px rgba(0,0,0,0.6)' }}>
              <HudCorners />
              <div style={{ fontSize: '0.8rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem', fontWeight: 600 }}>
                Direct Engineering Support
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
                <div style={{ background: '#161618', padding: '1.1rem 1.35rem', borderRadius: 10, border: '1px solid #262628', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>TELEGRAM SUPPORT</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace' }}>@PUZZLE_Support_AI</div>
                  </div>
                  <a href="https://t.me/PUZZLE_Support_AI" target="_blank" rel="noopener noreferrer" style={{ color: '#84E0F7', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 700 }}>
                    Message ↗
                  </a>
                </div>

                <div style={{ background: '#161618', padding: '1.1rem 1.35rem', borderRadius: 10, border: '1px solid #262628', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: '0.25rem' }}>EMAIL INQUIRIES</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', fontFamily: 'monospace' }}>hello@puzzle.team</div>
                  </div>
                  <a href="mailto:hello@puzzle.team" style={{ color: '#84E0F7', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 700 }}>
                    Email ↗
                  </a>
                </div>
              </div>

              <div style={{ borderTop: '1px solid #262628', paddingTop: '1.25rem', display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.825rem' }}>
                <span>Peak Scale: <strong>30,000 RPM</strong></span>
                <span>SLA Uptime: <strong style={{ color: '#4ECA84' }}>99.99%</strong></span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Control Bar */}
      <footer
        style={{
          padding: '0.85rem 2.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid #262628',
          background: '#121214',
          fontSize: '0.8rem',
          color: '#666'
        }}
      >
        <div>
          Confidential • Puzzle Platform 2026
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx + 1)}
              style={{
                width: currentSlide === idx + 1 ? 28 : 8,
                height: 8,
                borderRadius: 4,
                background: currentSlide === idx + 1 ? '#84E0F7' : '#343435',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>

        <div>
          Use <strong>←</strong> <strong>→</strong> arrow keys to navigate
        </div>
      </footer>
    </div>
  );
}
