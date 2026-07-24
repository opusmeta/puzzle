"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function PdfDeck() {
  const [monthlySpend, setMonthlySpend] = useState(10000);
  const puzzleCost = Math.round(monthlySpend * 0.3);
  const savings = monthlySpend - puzzleCost;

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
      className="pdf-wrapper"
      style={{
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
        alignItems: 'center',
        gap: '2rem',
        padding: '2rem 0',
        boxSizing: 'border-box'
      }}
    >
      <style>{`
        @page {
          size: 16in 9in;
          margin: 0;
        }
        @media print {
          html, body {
            background: #1D1D1F !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            height: 100% !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print { display: none !important; position: absolute !important; width: 0 !important; height: 0 !important; }
          .pdf-wrapper { padding: 0 !important; margin: 0 !important; gap: 0 !important; display: block !important; }
          .slide-page {
            width: 16in !important;
            height: 9in !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            margin: 0 !important;
            border-radius: 0 !important;
            border: none !important;
            box-shadow: none !important;
            padding: 2.5rem 3.5rem !important;
            box-sizing: border-box !important;
          }
          .slide-page:last-child {
            page-break-after: avoid !important;
            break-after: avoid !important;
          }
        }
      `}</style>

      {/* Floating Toolbar */}
      <div
        className="no-print"
        style={{
          position: 'sticky',
          top: '1rem',
          zIndex: 100,
          background: 'rgba(18, 18, 20, 0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid #84E0F7',
          borderRadius: 40,
          padding: '0.65rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          boxShadow: '0 10px 30px rgba(132, 224, 247, 0.25)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={18} height={20} />
          <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>PUZZLE PDF DECK</span>
        </div>
        <span style={{ color: '#343435' }}>|</span>
        <button
          onClick={() => window.print()}
          style={{
            background: '#84E0F7',
            color: '#1D1D1F',
            border: 'none',
            padding: '0.45rem 1rem',
            borderRadius: 20,
            fontWeight: 700,
            fontSize: '0.825rem',
            cursor: 'pointer'
          }}
        >
          📥 Print / Save as PDF
        </button>
        <Link
          href="/deck"
          style={{ color: '#aaa', textDecoration: 'none', fontSize: '0.825rem', fontWeight: 600 }}
        >
          Interactive View ➔
        </Link>
      </div>

      {/* ─── SLIDE 1: COVER & VALUE PROP ─── */}
      <section
        className="slide-page"
        style={{
          width: 1280,
          height: 720,
          background: '#121214',
          border: '1px solid #343435',
          borderRadius: 16,
          position: 'relative',
          padding: '3rem 3.5rem',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          overflow: 'hidden'
        }}
      >
        <HudCorners />
        {/* Header strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={22} height={24} />
            <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>PUZZLE</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            01 / 04 • GOOGLE AI COST OPTIMIZATION
          </span>
        </div>

        {/* Slide Body */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3rem', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '3.1rem', fontWeight: 700, lineHeight: 1.08, margin: 0, letterSpacing: '-0.03em' }}>
              Cut Google AI API Costs by <span style={{ color: '#84E0F7' }}>up to 70%</span>
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#aaa', lineHeight: 1.6, margin: '1.25rem 0 1.75rem 0' }}>
              Keep the exact same Google models (<strong style={{ color: '#fff' }}>Nano Banana Pro</strong>, <strong style={{ color: '#fff' }}>Veo 3 1080p</strong>, <strong style={{ color: '#fff' }}>Gemini 2.5 Flash</strong>), SDKs, prompts, and pipeline — while slashing monthly AI bill without a migration project.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div style={{ background: '#18181b', border: '1px solid #343435', padding: '0.55rem 0.85rem', borderRadius: 6, fontSize: '0.8rem', color: '#4ECA84', fontWeight: 600 }}>
                ✓ Same Google SDKs & APIs
              </div>
              <div style={{ background: '#18181b', border: '1px solid #343435', padding: '0.55rem 0.85rem', borderRadius: 6, fontSize: '0.8rem', color: '#4ECA84', fontWeight: 600 }}>
                ✓ 0 Lines of Code Changed
              </div>
              <div style={{ background: '#18181b', border: '1px solid #343435', padding: '0.55rem 0.85rem', borderRadius: 6, fontSize: '0.8rem', color: '#4ECA84', fontWeight: 600 }}>
                ✓ 1M+ to 30k RPM Scale
              </div>
            </div>
          </div>

          {/* Calculator Box */}
          <div style={{ position: 'relative', background: '#161618', borderRadius: 14, border: '1px solid #343435', padding: '1.75rem' }}>
            <HudCorners />
            <div style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem', fontWeight: 600 }}>
              Monthly Spend Pricing Comparison
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem' }}>
                <span style={{ color: '#aaa' }}>Current Monthly Spend:</span>
                <strong style={{ color: '#fff', fontFamily: 'monospace' }}>${monthlySpend.toLocaleString()} / mo</strong>
              </div>
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={monthlySpend}
                onChange={(e) => setMonthlySpend(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#84E0F7', cursor: 'pointer' }}
                className="no-print"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', background: '#101012', padding: '1rem', borderRadius: 8, border: '1px solid #262628', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.825rem', color: '#888' }}>Google Public Standard Rate</span>
                <span style={{ fontSize: '1rem', fontWeight: 600, color: '#888', textDecoration: 'line-through', fontFamily: 'monospace' }}>
                  ${monthlySpend.toLocaleString()}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#84E0F7' }}>Puzzle Wholesale Rate</span>
                <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace' }}>
                  ${puzzleCost.toLocaleString()}
                </span>
              </div>
            </div>

            <div style={{ background: 'rgba(78, 202, 132, 0.12)', border: '1px solid rgba(78, 202, 132, 0.35)', borderRadius: 8, padding: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.825rem', color: '#4ECA84', fontWeight: 700 }}>Potential Net Savings:</span>
              <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#4ECA84', fontFamily: 'monospace' }}>
                up to ${savings.toLocaleString()} / mo
              </span>
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #262628', paddingTop: '1rem', fontSize: '0.75rem', color: '#666' }}>
          <span>Confidential • Puzzle Platform 2026</span>
          <span>Google AI Cost Optimization</span>
        </div>
      </section>

      {/* ─── SLIDE 2: ARCHITECTURE & CLIENT OUTCOME ─── */}
      <section
        className="slide-page"
        style={{
          width: 1280,
          height: 720,
          background: '#121214',
          border: '1px solid #343435',
          borderRadius: 16,
          position: 'relative',
          padding: '3rem 3.5rem',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          overflow: 'hidden'
        }}
      >
        <HudCorners />
        {/* Header strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={22} height={24} />
            <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>PUZZLE</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            02 / 04 • CLIENT OUTCOME & ARCHITECTURE
          </span>
        </div>

        {/* Title */}
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
            Keep Google AI. Stop Paying Public Rates.
          </h2>
          <p style={{ fontSize: '1rem', color: '#aaa', margin: '0.4rem 0 0 0' }}>
            Puzzle is a zero-migration cost-optimization proxy layer for engineering teams using Gemini, Veo, Nano Banana, or Vertex AI at scale.
          </p>
        </div>

        {/* Diagram Box */}
        <div style={{ position: 'relative', background: '#161618', borderRadius: 14, border: '1px solid #343435', padding: '1.75rem', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
          <HudCorners />
          <div style={{ background: '#101012', border: '1px solid #343435', padding: '1rem 1.75rem', borderRadius: 8, textAlign: 'center', width: 220 }}>
            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, marginBottom: '0.25rem' }}>CURRENT INGESTION</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>Google AI Requests</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: '#84E0F7', fontFamily: 'monospace' }}>0101 STREAM</span>
            <span style={{ fontSize: '1.4rem', color: '#84E0F7' }}>➔</span>
          </div>

          <div style={{ background: 'linear-gradient(135deg, rgba(132, 224, 247, 0.25) 0%, rgba(18, 18, 20, 0.9) 100%)', border: '1px solid #84E0F7', padding: '1.15rem 2rem', borderRadius: 8, textAlign: 'center', width: 240, boxShadow: '0 0 25px rgba(132, 224, 247, 0.25)' }}>
            <div style={{ fontSize: '0.725rem', color: '#84E0F7', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '0.25rem' }}>PUZZLE GATEWAY</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>Wholesale Pricing Layer</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: '#84E0F7', fontFamily: 'monospace' }}>100% SOURCED</span>
            <span style={{ fontSize: '1.4rem', color: '#84E0F7' }}>➔</span>
          </div>

          <div style={{ background: '#101012', border: '1px solid #343435', padding: '1rem 1.75rem', borderRadius: 8, textAlign: 'center', width: 220 }}>
            <div style={{ fontSize: '0.7rem', color: '#888', fontWeight: 700, marginBottom: '0.25rem' }}>APPLICATION STACK</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>Application Unchanged</div>
          </div>
        </div>

        {/* 3 Outcome Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
          <div style={{ position: 'relative', background: '#161618', borderRadius: 10, border: '1px solid #343435', padding: '1.25rem' }}>
            <HudCorners />
            <div style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.4rem' }}>01 / LOWER COGS</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.4rem 0' }}>Lower Operating Costs</h3>
            <p style={{ fontSize: '0.825rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>
              AI infrastructure spend becomes up to 70% cheaper without reducing model output quality, latency, or token limits.
            </p>
          </div>

          <div style={{ position: 'relative', background: '#161618', borderRadius: 10, border: '1px solid #343435', padding: '1.25rem' }}>
            <HudCorners />
            <div style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.4rem' }}>02 / EXTEND RUNWAY</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.4rem 0' }}>More Runway & Margin</h3>
            <p style={{ fontSize: '0.825rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>
              Capital saved goes directly back into product growth, GPU expansion, user acquisition, or company gross margins.
            </p>
          </div>

          <div style={{ position: 'relative', background: '#161618', borderRadius: 10, border: '1px solid #343435', padding: '1.25rem' }}>
            <HudCorners />
            <div style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.4rem' }}>03 / ZERO RISK</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: '0 0 0.4rem 0' }}>Zero Migration Risk</h3>
            <p style={{ fontSize: '0.825rem', color: '#aaa', margin: 0, lineHeight: 1.5 }}>
              No refactoring required. Your existing prompts, Google SDK parameters, and application logic remain 100% untouched.
            </p>
          </div>
        </div>

        {/* Footer strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #262628', paddingTop: '1rem', fontSize: '0.75rem', color: '#666' }}>
          <span>Confidential • Puzzle Platform 2026</span>
          <span>Google AI Cost Optimization</span>
        </div>
      </section>

      {/* ─── SLIDE 3: HOW IT WORKS & CODE ─── */}
      <section
        className="slide-page"
        style={{
          width: 1280,
          height: 720,
          background: '#121214',
          border: '1px solid #343435',
          borderRadius: 16,
          position: 'relative',
          padding: '3rem 3.5rem',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          overflow: 'hidden'
        }}
      >
        <HudCorners />
        {/* Header strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={22} height={24} />
            <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>PUZZLE</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            03 / 04 • HOW IT WORKS & INTEGRATION
          </span>
        </div>

        {/* Title */}
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
            From Current Spend to Lower Costs — Without Rebuilding
          </h2>
          <p style={{ fontSize: '1rem', color: '#aaa', margin: '0.4rem 0 0 0' }}>
            Designed to validate savings first and keep technical onboarding under 5 minutes.
          </p>
        </div>

        {/* 4 Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.1rem' }}>
          {[
            { num: '01', title: 'Share Usage', desc: 'Send your current monthly Google AI spend, request volume, and model mix.' },
            { num: '02', title: 'We Calculate', desc: 'We deliver an exact savings estimate and customized volume pricing SLA proposal.' },
            { num: '03', title: 'Receive Access', desc: 'Get your production API credentials (puz_live_...) and 5-min endpoint key swap.' },
            { num: '04', title: 'Keep Building', desc: 'Scale on official Google infrastructure with up to 30,000 RPM capacity.' },
          ].map((step, idx) => (
            <div key={idx} style={{ position: 'relative', background: '#161618', borderRadius: 10, border: '1px solid #343435', padding: '1.25rem' }}>
              <HudCorners />
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace', marginBottom: '0.4rem' }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, margin: '0 0 0.35rem 0' }}>{step.title}</h3>
              <p style={{ fontSize: '0.8rem', color: '#aaa', margin: 0, lineHeight: 1.45 }}>{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Code Snippet Box */}
        <div style={{ position: 'relative', background: '#161618', borderRadius: 12, border: '1px solid #343435', padding: '1.35rem' }}>
          <HudCorners />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              5-Minute Integration Code Example
            </span>
            <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace' }}>
              Endpoint: https://api.puzzle.team/v1/generations
            </span>
          </div>

          <pre style={{ background: '#0d0d0f', padding: '0.9rem 1.15rem', borderRadius: 8, border: '1px solid #262628', color: '#84E0F7', fontFamily: 'monospace', fontSize: '0.825rem', margin: 0, overflowX: 'auto', lineHeight: 1.5 }}>
{`curl -X POST https://api.puzzle.team/v1/generations \\
  -H "Authorization: Bearer puz_live_9f82d1a3b5c7..." \\
  -H "Content-Type: application/json" \\
  -d '{"model": "nano-banana-pro", "prompt": "Cyber HUD interface"}'`}
          </pre>
        </div>

        {/* Footer strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #262628', paddingTop: '1rem', fontSize: '0.75rem', color: '#666' }}>
          <span>Confidential • Puzzle Platform 2026</span>
          <span>Google AI Cost Optimization</span>
        </div>
      </section>

      {/* ─── SLIDE 4: NEXT STEPS & CONTACT ─── */}
      <section
        className="slide-page"
        style={{
          width: 1280,
          height: 720,
          background: '#121214',
          border: '1px solid #343435',
          borderRadius: 16,
          position: 'relative',
          padding: '3rem 3.5rem',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justify: 'space-between',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          overflow: 'hidden'
        }}
      >
        <HudCorners />
        {/* Header strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={22} height={24} />
            <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }}>PUZZLE</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            04 / 04 • NEXT STEPS & CONTACT
          </span>
        </div>

        {/* Slide Body */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '3rem', fontWeight: 700, lineHeight: 1.1, margin: 0, letterSpacing: '-0.03em' }}>
              Book a 15-Minute Technical Walkthrough
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#aaa', lineHeight: 1.6, margin: '1.25rem 0 2rem 0' }}>
              We walk through sourcing, calculate exact monthly savings, and answer implementation questions for your exact workload.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link
                href="/auth"
                style={{
                  padding: '0.85rem 1.65rem',
                  borderRadius: 8,
                  background: '#84E0F7',
                  color: '#1D1D1F',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                  boxShadow: '0 0 25px rgba(132, 224, 247, 0.4)'
                }}
              >
                Get Savings Estimate ➔
              </Link>
            </div>
          </div>

          {/* Contact Card Box */}
          <div style={{ position: 'relative', background: '#161618', borderRadius: 14, border: '1px solid #343435', padding: '2rem' }}>
            <HudCorners />
            <div style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem', fontWeight: 600 }}>
              Direct Engineering Support
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
              <div style={{ background: '#101012', padding: '1rem 1.25rem', borderRadius: 8, border: '1px solid #262628', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.725rem', color: '#888', marginBottom: '0.2rem' }}>TELEGRAM SUPPORT</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace' }}>@PUZZLE_Support_AI</div>
                </div>
                <a href="https://t.me/PUZZLE_Support_AI" target="_blank" rel="noopener noreferrer" style={{ color: '#84E0F7', textDecoration: 'none', fontSize: '0.825rem', fontWeight: 700 }}>
                  Message ↗
                </a>
              </div>

              <div style={{ background: '#101012', padding: '1rem 1.25rem', borderRadius: 8, border: '1px solid #262628', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.725rem', color: '#888', marginBottom: '0.2rem' }}>EMAIL INQUIRIES</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', fontFamily: 'monospace' }}>hello@puzzle.team</div>
                </div>
                <a href="mailto:hello@puzzle.team" style={{ color: '#84E0F7', textDecoration: 'none', fontSize: '0.825rem', fontWeight: 700 }}>
                  Email ↗
                </a>
              </div>
            </div>

            <div style={{ borderTop: '1px solid #262628', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '0.8rem' }}>
              <span>Peak Scale: <strong>30,000 RPM</strong></span>
              <span>SLA Uptime: <strong style={{ color: '#4ECA84' }}>99.99%</strong></span>
            </div>
          </div>
        </div>

        {/* Footer strip */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #262628', paddingTop: '1rem', fontSize: '0.75rem', color: '#666' }}>
          <span>Confidential • Puzzle Platform 2026</span>
          <span>Google AI Cost Optimization</span>
        </div>
      </section>
    </div>
  );
}
