import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Terms of Service — Puzzle',
  description: 'Puzzle Terms of Service and API Usage Policies.',
};

export default function TermsPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#1D1D1F',
        color: '#fff',
        fontFamily: "'FoundryGridnik', 'Inter', -apple-system, sans-serif",
        padding: '3rem 1.5rem',
        boxSizing: 'border-box',
        position: 'relative'
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          maxWidth: 900,
          margin: '0 auto 2.5rem auto',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center'
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'rgba(255, 255, 255, 0.7)',
            textDecoration: 'none',
            fontSize: '0.875rem',
            fontWeight: 500,
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '0.5rem 1rem',
            borderRadius: 20,
            border: '1px solid #343435'
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={22} height={25} priority />
          <span style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', letterSpacing: '-0.02em' }}>
            PUZZLE
          </span>
        </div>
      </div>

      {/* Main Legal Content Container */}
      <main
        style={{
          maxWidth: 900,
          margin: '0 auto',
          background: '#121214',
          borderRadius: 16,
          border: '1px solid #343435',
          padding: '3rem 2.5rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          boxSizing: 'border-box'
        }}
      >
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff', letterSpacing: '-0.03em' }}>
          Terms of Service
        </h1>
        <p style={{ fontSize: '0.875rem', color: '#888', marginBottom: '2.5rem', borderBottom: '1px solid #262628', paddingBottom: '1.25rem' }}>
          Last Updated: July 24, 2026
        </p>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem', lineHeight: 1.7, color: '#ccc', fontSize: '0.95rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              1. Acceptance of Terms
            </h2>
            <p>
              By creating an account, accessing the Puzzle API, or using any services provided by Puzzle (&quot;Service&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              2. Description of Service
            </h2>
            <p>
              Puzzle provides high-throughput API gateway infrastructure enabling developers to run AI models (including Google Gemini, Nano Banana, Veo, and Omni models) via a unified API endpoint with post-paid billing and rate-limit optimization.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              3. Account & API Key Security
            </h2>
            <p>
              You are responsible for maintaining the confidentiality of your API keys and account credentials. All requests authenticated with your API key are deemed authorized by you. You agree to notify Puzzle immediately of any unauthorized access to or use of your credentials.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              4. Usage & Acceptable Use Policy
            </h2>
            <p>
              You agree not to use the Service to generate, transmit, or distribute content that violates applicable laws, promotes hate speech, breaches intellectual property rights, or violates the underlying model provider policies. We reserve the right to suspend or terminate accounts engaging in abusive activity.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              5. Billing & Overdraft Limits
            </h2>
            <p>
              Puzzle operates on a post-paid usage-based billing model. Verified accounts receive overdraft limits up to specified tiers. Invoices are generated periodically based on API throughput and token/generation consumption. Unpaid usage past the due date may result in temporary API key suspension.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              6. Service Level Agreement (SLA) & Uptime
            </h2>
            <p>
              We strive to maintain 99.99% infrastructure uptime for production workloads. Enterprise routes include contract-backed SLAs with automated failover and 24/7 dedicated support channels.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              7. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, Puzzle shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use the Service.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              8. Contact Us
            </h2>
            <p>
              If you have any questions regarding these Terms of Service, please contact our support team at{' '}
              <a href="mailto:legal@puzzle-ai.com" style={{ color: '#84E0F7', textDecoration: 'underline' }}>
                legal@puzzle-ai.com
              </a>.
            </p>
          </div>
        </section>

        {/* Footer info inside legal page */}
        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #262628', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#666' }}>
          <span>© 2026 Puzzle Inc. All rights reserved.</span>
          <Link href="/privacy" style={{ color: '#84E0F7', textDecoration: 'none' }}>
            Privacy Policy →
          </Link>
        </div>
      </main>
    </div>
  );
}
