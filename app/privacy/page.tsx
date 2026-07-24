import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Privacy Policy — Puzzle',
  description: 'Puzzle Privacy Policy and Zero-Data-Retention Commitment.',
};

export default function PrivacyPage() {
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

      {/* Main Content Card */}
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
          Privacy Policy
        </h1>
        <p style={{ fontSize: '0.875rem', color: '#888', marginBottom: '2.5rem', borderBottom: '1px solid #262628', paddingBottom: '1.25rem' }}>
          Last Updated: July 24, 2026
        </p>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem', lineHeight: 1.7, color: '#ccc', fontSize: '0.95rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              1. Zero-Data-Retention Commitment
            </h2>
            <p>
              Puzzle enforces a strict <strong>Zero Data Retention Policy</strong> for AI training. Your API prompts, input payloads, generated images, audio, and videos are never used to train Google models, Puzzle models, or third-party AI systems.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              2. Information We Collect
            </h2>
            <p>
              We collect minimal information necessary to operate the service:
            </p>
            <ul style={{ paddingLeft: '1.25rem', margin: '0.5rem 0 0 0', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <li><strong>Account Credentials:</strong> Email address, username, and authentication details.</li>
              <li><strong>Usage Metadata:</strong> API request timestamps, status codes, token usage counts, and throughput metrics for billing and rate-limiting purposes.</li>
              <li><strong>Payment Records:</strong> Cryptocurrency transaction hashes and billing records. We do not store full credit card details on our servers.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              3. Processing of Generated Artifacts & S3 Storage
            </h2>
            <p>
              Generated image and video files from Omni, Veo, and Banana models are temporarily stored in secure Amazon S3 buckets with automatic Time-To-Live (TTL) expiration. Access is granted exclusively via short-lived presigned URLs sent to your authenticated webhook/callback URL.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              4. Data Security & Encryption
            </h2>
            <p>
              All traffic to and from the Puzzle Gateway is encrypted in transit using TLS 1.3. We employ HMAC webhook signing to guarantee payload integrity between Puzzle and your application endpoints.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              5. Third-Party Disclosures
            </h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We interface with infrastructure providers (such as Google Cloud / Vertex AI) solely to route API inference calls securely.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              6. Your Privacy Rights
            </h2>
            <p>
              You have the right to request access to your account data, update your details, or request deletion of your account and associated metadata at any time by contacting support.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#84E0F7', marginBottom: '0.75rem' }}>
              7. Contact Privacy Team
            </h2>
            <p>
              For privacy queries or data requests, email our Privacy Officer at{' '}
              <a href="mailto:privacy@puzzle-ai.com" style={{ color: '#84E0F7', textDecoration: 'underline' }}>
                privacy@puzzle-ai.com
              </a>.
            </p>
          </div>
        </section>

        {/* Footer info inside legal page */}
        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #262628', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: '#666' }}>
          <span>© 2026 Puzzle Inc. All rights reserved.</span>
          <Link href="/terms" style={{ color: '#84E0F7', textDecoration: 'none' }}>
            ← Terms of Service
          </Link>
        </div>
      </main>
    </div>
  );
}
