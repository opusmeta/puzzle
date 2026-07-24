"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'apikeys' | 'billing' | 'history' | 'webhooks' | 'settings'>('billing');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showKeySecret, setShowKeySecret] = useState<Record<string, boolean>>({});
  const [balance, setBalance] = useState(250.00);
  const [topupAmount, setTopupAmount] = useState('100');
  const [showTopupModal, setShowTopupModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mock API Keys
  const [apiKeys, setApiKeys] = useState([
    { id: '1', name: 'Production Live Key', key: 'puz_live_9f82d1a3b5c7e4f1a2b3c4d5', created: '2026-06-12', lastUsed: 'Just now', status: 'ACTIVE', rpm: 30000 },
    { id: '2', name: 'Staging Test Key', key: 'puz_test_4a21e8d9c0b3a5f7e1d2c3b4', created: '2026-07-01', lastUsed: '2 hours ago', status: 'ACTIVE', rpm: 5000 },
  ]);

  // Mock Run Logs
  const runLogs = [
    { id: 'req_8923a1', model: 'Nano Banana Pro', endpoint: '/v1/generations', status: 200, latency: '1.2s', cost: '$0.004', time: '10:42:15' },
    { id: 'req_8923a0', model: 'Veo 3 1080p', endpoint: '/v1/generations', status: 200, latency: '4.8s', cost: '$0.045', time: '10:41:02' },
    { id: 'req_892399', model: 'Gemini 2.5 Flash', endpoint: '/v1/chat/completions', status: 200, latency: '0.4s', cost: '$0.0008', time: '10:39:44' },
    { id: 'req_892398', model: 'Nano Banana Pro', endpoint: '/v1/generations', status: 429, latency: '0.1s', cost: '$0.000', time: '10:35:12' },
    { id: 'req_892397', model: 'Omni Multimodal', endpoint: '/v1/generations', status: 200, latency: '2.1s', cost: '$0.012', time: '10:30:20' },
  ];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    triggerToast('Copied API Key to clipboard!');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const createNewKey = () => {
    const newId = String(Date.now());
    const randomHex = Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newKeyObj = {
      id: newId,
      name: `New Key #${apiKeys.length + 1}`,
      key: `puz_live_${randomHex}`,
      created: new Date().toISOString().split('T')[0],
      lastUsed: 'Never',
      status: 'ACTIVE',
      rpm: 10000
    };
    setApiKeys([newKeyObj, ...apiKeys]);
    triggerToast('Created new API Key!');
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'apikeys', label: 'API Keys', icon: '🔑' },
    { id: 'billing', label: 'Billing & Rates', icon: '💳' },
    { id: 'history', label: 'Run History', icon: '📜' },
    { id: 'webhooks', label: 'Webhooks', icon: '⚡' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
  ];

  {/* HUD Corner Decorator Component */}
  const HudCorners = () => (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: 8, height: 8, borderTop: '2px solid #84E0F7', borderLeft: '2px solid #84E0F7', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, right: 0, width: 8, height: 8, borderTop: '2px solid #84E0F7', borderRight: '2px solid #84E0F7', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: 8, height: 8, borderBottom: '2px solid #84E0F7', borderLeft: '2px solid #84E0F7', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderBottom: '2px solid #84E0F7', borderRight: '2px solid #84E0F7', pointerEvents: 'none' }} />
    </>
  );

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#1D1D1F',
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        color: '#fff',
        fontFamily: "'FoundryGridnik', 'Inter', -apple-system, sans-serif",
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 999,
            background: '#121214',
            color: '#84E0F7',
            border: '1px solid #84E0F7',
            padding: '0.85rem 1.4rem',
            borderRadius: 8,
            boxShadow: '0 10px 30px rgba(132, 224, 247, 0.25)',
            fontSize: '0.875rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <span>✓</span> {toastMessage}
        </div>
      )}

      {/* Sidebar Navigation */}
      <aside
        style={{
          width: 270,
          background: '#121214',
          borderRight: '1px solid #343435',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.75rem 1.1rem',
          boxSizing: 'border-box',
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 20,
          boxShadow: '5px 0 30px rgba(0,0,0,0.5)'
        }}
      >
        <div>
          {/* Logo & Platform Info Header */}
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              paddingBottom: '1.25rem',
              marginBottom: '1.5rem',
              borderBottom: '1px solid #262628',
              textDecoration: 'none'
            }}
          >
            <div
              style={{
                background: '#1D1D1F',
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid #343435',
                boxShadow: '0 0 16px rgba(132, 224, 247, 0.25)'
              }}
            >
              <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={20} height={22} priority />
            </div>
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', letterSpacing: '-0.02em' }}>
                PUZZLE
              </div>
              <div style={{ fontSize: '0.72rem', color: '#84E0F7', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ECA84', boxShadow: '0 0 6px #4ECA84' }} />
                Gateway 30k RPM
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div style={{ fontSize: '0.7rem', color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.85rem', paddingLeft: '0.5rem', fontWeight: 600 }}>
            CONSOLE & METRICS
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.72rem 0.95rem',
                    borderRadius: 8,
                    background: active ? 'linear-gradient(90deg, rgba(132, 224, 247, 0.15) 0%, rgba(132, 224, 247, 0.03) 100%)' : 'transparent',
                    color: active ? '#84E0F7' : '#aaa',
                    border: active ? '1px solid rgba(132, 224, 247, 0.4)' : '1px solid transparent',
                    fontWeight: active ? 600 : 400,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: active ? '0 0 20px rgba(132, 224, 247, 0.1)' : 'none'
                  }}
                >
                  {active && (
                    <div style={{ position: 'absolute', left: -2, top: '20%', bottom: '20%', width: 3, background: '#84E0F7', borderRadius: 2 }} />
                  )}
                  <span style={{ fontSize: '1.15rem' }}>{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card at bottom of sidebar */}
        <div
          style={{
            position: 'relative',
            background: 'linear-gradient(180deg, #161618 0%, #101012 100%)',
            borderRadius: 12,
            padding: '1.1rem',
            border: '1px solid #343435',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}
        >
          <HudCorners />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Balance</span>
            <span style={{ fontSize: '0.7rem', color: '#4ECA84', background: 'rgba(78, 202, 132, 0.12)', padding: '0.15rem 0.5rem', borderRadius: 4, fontWeight: 600, border: '1px solid rgba(78, 202, 132, 0.2)' }}>
              POST-PAID
            </span>
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', marginBottom: '0.85rem', fontFamily: 'monospace', letterSpacing: '-0.03em' }}>
            ${balance.toFixed(2)}
          </div>
          <button
            onClick={() => setShowTopupModal(true)}
            style={{
              width: '100%',
              padding: '0.6rem',
              borderRadius: 6,
              background: '#84E0F7',
              color: '#1D1D1F',
              border: 'none',
              fontWeight: 700,
              fontSize: '0.825rem',
              cursor: 'pointer',
              boxShadow: '0 0 15px rgba(132, 224, 247, 0.3)',
              transition: 'transform 0.1s ease'
            }}
          >
            + Add Funds
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid #262628' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#262628', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: '#84E0F7', border: '1px solid #343435' }}>
              DS
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Dmitry SH</div>
              <div style={{ fontSize: '0.72rem', color: '#666', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>werazid@gmail.com</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto', minWidth: 0, position: 'relative', zIndex: 5 }}>
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#84E0F7', background: 'rgba(132, 224, 247, 0.1)', padding: '0.2rem 0.6rem', borderRadius: 20, border: '1px solid rgba(132, 224, 247, 0.25)', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Cyber Gateway v4.2
              </span>
            </div>
            <h1 style={{ fontSize: '2.1rem', fontWeight: 700, margin: 0, letterSpacing: '-0.03em', textTransform: 'capitalize' }}>
              {activeTab === 'billing' ? 'Billing & Overdraft' : activeTab === 'apikeys' ? 'API Key Management' : activeTab}
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
            <Link
              href="/docs"
              style={{
                padding: '0.6rem 1.1rem',
                borderRadius: 8,
                background: 'rgba(255, 255, 255, 0.04)',
                color: '#fff',
                border: '1px solid #343435',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s ease'
              }}
            >
              📖 Docs Reference
            </Link>
            <button
              onClick={() => setShowTopupModal(true)}
              style={{
                padding: '0.6rem 1.25rem',
                borderRadius: 8,
                background: '#84E0F7',
                color: '#1D1D1F',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(132, 224, 247, 0.3)'
              }}
            >
              + Deposit Funds
            </button>
          </div>
        </div>

        {/* Horizontal Navigation Tabs */}
        <div style={{ display: 'flex', gap: '1.25rem', borderBottom: '1px solid #262628', marginBottom: '2.25rem', overflowX: 'auto', paddingBottom: 2 }}>
          {['overview', 'apikeys', 'billing', 'history', 'webhooks'].map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                style={{
                  padding: '0.85rem 0.4rem',
                  background: 'none',
                  border: 'none',
                  borderBottom: active ? '2px solid #84E0F7' : '2px solid transparent',
                  color: active ? '#84E0F7' : '#888',
                  fontWeight: active ? 700 : 400,
                  fontSize: '0.925rem',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                {tab === 'apikeys' ? 'API Keys' : tab === 'history' ? 'Run History' : tab}
              </button>
            );
          })}
        </div>

        {/* ─── TAB 1: OVERVIEW ─── */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Stat Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.35rem' }}>
              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.35rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Account Balance</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 700, color: '#84E0F7', fontFamily: 'monospace' }}>${balance.toFixed(2)}</div>
                <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.5rem' }}>Overdraft Limit: $1,000.00</div>
              </div>

              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.35rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Monthly Volume</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 700, color: '#fff', fontFamily: 'monospace' }}>1,428,950</div>
                <div style={{ fontSize: '0.75rem', color: '#4ECA84', marginTop: '0.5rem' }}>↑ +18.4% capacity surge</div>
              </div>

              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.35rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Peak Throughput</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 700, color: '#fff', fontFamily: 'monospace' }}>30,000 RPM</div>
                <div style={{ fontSize: '0.75rem', color: '#888', marginTop: '0.5rem' }}>Raw capacity / 1s dispatch</div>
              </div>

              <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.35rem' }}>
                <HudCorners />
                <div style={{ fontSize: '0.78rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Gateway Health</div>
                <div style={{ fontSize: '1.9rem', fontWeight: 700, color: '#4ECA84', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#4ECA84', boxShadow: '0 0 10px #4ECA84' }} />
                  99.99%
                </div>
                <div style={{ fontSize: '0.75rem', color: '#666', marginTop: '0.5rem' }}>Avg Latency: 420ms</div>
              </div>
            </div>

            {/* Live Throughput Bar Chart Animation */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem' }}>
              <HudCorners />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>Live Real-Time RPM Throughput</h3>
                <span style={{ fontSize: '0.75rem', color: '#84E0F7', fontFamily: 'monospace' }}>30,000 RPM MAX</span>
              </div>

              {/* Animated HUD Bar Strip */}
              <div style={{ display: 'flex', gap: 4, height: 60, alignItems: 'flex-end', padding: '0.5rem 0', borderBottom: '1px solid #262628' }}>
                {Array.from({ length: 48 }).map((_, i) => {
                  const h = 30 + Math.sin(i * 0.4) * 25 + Math.random() * 20;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${h}%`,
                        background: i > 40 ? '#84E0F7' : 'rgba(132, 224, 247, 0.45)',
                        borderRadius: 2,
                        boxShadow: i > 40 ? '0 0 8px #84E0F7' : 'none',
                        transition: 'height 0.4s ease'
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Model Breakdown */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem' }}>
              <HudCorners />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginTop: 0, marginBottom: '1.35rem' }}>
                Model Usage Breakdown (This Month)
              </h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #262628', color: '#888' }}>
                      <th style={{ padding: '0.85rem' }}>MODEL</th>
                      <th style={{ padding: '0.85rem' }}>GENERATIONS</th>
                      <th style={{ padding: '0.85rem' }}>AVG LATENCY</th>
                      <th style={{ padding: '0.85rem' }}>SUCCESS RATE</th>
                      <th style={{ padding: '0.85rem' }}>TOTAL COST</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #1a1a1c' }}>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 600, color: '#fff' }}>⚡ Nano Banana Pro</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>842,100</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>1.2s</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#4ECA84' }}>99.98%</td>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 700, color: '#84E0F7' }}>$3,368.40</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #1a1a1c' }}>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 600, color: '#fff' }}>🎬 Veo 3 1080p Video</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>18,450</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>4.8s</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#4ECA84' }}>99.95%</td>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 700, color: '#84E0F7' }}>$830.25</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #1a1a1c' }}>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 600, color: '#fff' }}>🚀 Gemini 2.5 Flash</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>540,200</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>0.35s</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#4ECA84' }}>100%</td>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 700, color: '#84E0F7' }}>$432.16</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 600, color: '#fff' }}>🌐 Omni Multimodal</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>28,200</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#ccc' }}>2.1s</td>
                      <td style={{ padding: '1rem 0.85rem', color: '#4ECA84' }}>99.99%</td>
                      <td style={{ padding: '1rem 0.85rem', fontWeight: 700, color: '#84E0F7' }}>$338.40</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 2: API KEYS ─── */}
        {activeTab === 'apikeys' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem' }}>
              <HudCorners />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0 }}>Active API Keys</h3>
                  <p style={{ fontSize: '0.825rem', color: '#888', margin: '0.35rem 0 0 0' }}>
                    Pass your key as <code>Authorization: Bearer puz_live_...</code> in HTTP headers.
                  </p>
                </div>
                <button
                  onClick={createNewKey}
                  style={{
                    padding: '0.7rem 1.25rem',
                    borderRadius: 8,
                    background: '#84E0F7',
                    color: '#1D1D1F',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    boxShadow: '0 0 15px rgba(132, 224, 247, 0.3)'
                  }}
                >
                  + Create New API Key
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                {apiKeys.map((k) => {
                  const revealed = showKeySecret[k.id];
                  return (
                    <div key={k.id} style={{ background: '#161618', borderRadius: 10, border: '1px solid #2d2d30', padding: '1.35rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>{k.name}</span>
                          <span style={{ fontSize: '0.7rem', color: '#4ECA84', background: 'rgba(78, 202, 132, 0.12)', padding: '0.2rem 0.6rem', borderRadius: 4, fontWeight: 700, border: '1px solid rgba(78, 202, 132, 0.25)' }}>
                            {k.status}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#666' }}>
                          Created: {k.created} • Last used: {k.lastUsed}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', background: '#101012', padding: '0.75rem 1rem', borderRadius: 8, border: '1px solid #262628' }}>
                        <code style={{ flex: 1, fontFamily: 'monospace', color: '#84E0F7', fontSize: '0.9rem', letterSpacing: '0.06em' }}>
                          {revealed ? k.key : `${k.key.substring(0, 12)}••••••••••••••••`}
                        </code>
                        <button
                          onClick={() => setShowKeySecret({ ...showKeySecret, [k.id]: !revealed })}
                          style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '0.825rem', padding: '0.2rem 0.5rem' }}
                        >
                          {revealed ? 'Hide' : 'Reveal'}
                        </button>
                        <button
                          onClick={() => copyToClipboard(k.key, k.id)}
                          style={{
                            background: copiedKey === k.id ? '#84E0F7' : 'rgba(132, 224, 247, 0.1)',
                            border: '1px solid rgba(132, 224, 247, 0.3)',
                            color: copiedKey === k.id ? '#1D1D1F' : '#84E0F7',
                            padding: '0.45rem 0.85rem',
                            borderRadius: 6,
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          {copiedKey === k.id ? 'Copied! ✓' : 'Copy Key'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SDK Code Snippet */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem' }}>
              <HudCorners />
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginTop: 0, marginBottom: '0.85rem' }}>
                SDK Integration Code Example
              </h3>
              <pre
                style={{
                  background: '#0d0d0f',
                  padding: '1.25rem',
                  borderRadius: 10,
                  border: '1px solid #262628',
                  color: '#84E0F7',
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                  overflowX: 'auto',
                  lineHeight: 1.6
                }}
              >
{`import { PuzzleClient } from '@puzzle-ai/sdk';

const puzzle = new PuzzleClient({
  apiKey: process.env.PUZZLE_API_KEY // 'puz_live_...'
});

const generation = await puzzle.generations.create({
  model: 'nano-banana-pro',
  prompt: 'A futuristic cyber HUD interface floating over deep dark gradient',
  aspectRatio: '16:9'
});

console.log(generation.url);`}
              </pre>
            </div>
          </div>
        )}

        {/* ─── TAB 3: BILLING & RATES ─── */}
        {activeTab === 'billing' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Balance Banner matched to reference */}
            <div
              style={{
                position: 'relative',
                background: 'linear-gradient(135deg, #152238 0%, #101012 100%)',
                borderRadius: 16,
                border: '1px solid #343435',
                padding: '2.25rem',
                display: 'flex',
                justify: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1.5rem',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.6)'
              }}
            >
              <HudCorners />
              <div>
                <div style={{ fontSize: '0.85rem', color: '#84E0F7', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                  dabus&apos;s Balance
                </div>
                <div style={{ fontSize: '3rem', fontWeight: 700, color: '#fff', fontFamily: 'monospace', lineHeight: 1, letterSpacing: '-0.03em' }}>
                  ${balance.toFixed(2)}
                </div>
                <div style={{ fontSize: '0.825rem', color: '#888', marginTop: '0.75rem' }}>
                  Overdraft Limit: <strong style={{ color: '#fff' }}>$1,000.00</strong> (Post-paid billing active)
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem' }}>
                <button
                  onClick={() => setShowTopupModal(true)}
                  style={{
                    padding: '0.85rem 1.75rem',
                    borderRadius: 8,
                    background: '#84E0F7',
                    color: '#1D1D1F',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '0.925rem',
                    cursor: 'pointer',
                    boxShadow: '0 0 25px rgba(132, 224, 247, 0.4)'
                  }}
                >
                  + Add to Balance
                </button>
              </div>
            </div>

            {/* Task API / Pricing Matrix Table */}
            <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem' }}>
              <HudCorners />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>Task API Pricing Matrix</h3>
                  <p style={{ fontSize: '0.825rem', color: '#888', margin: '0.35rem 0 0 0' }}>
                    Volume discount rates applied automatically based on monthly API throughput.
                  </p>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'center' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #262628', color: '#888', background: '#0d0d0f' }}>
                      <th style={{ padding: '1rem', textAlign: 'left' }}>PROCESSOR / TIER</th>
                      <th style={{ padding: '1rem' }}>LITE</th>
                      <th style={{ padding: '1rem' }}>BASE</th>
                      <th style={{ padding: '1rem' }}>CORE</th>
                      <th style={{ padding: '1rem' }}>PRO</th>
                      <th style={{ padding: '1rem' }}>ULTRA</th>
                      <th style={{ padding: '1rem' }}>ULTRA 4X</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid #1a1a1c' }}>
                      <td style={{ padding: '1.1rem 1rem', textAlign: 'left', fontWeight: 700, color: '#fff' }}>
                        Price per 1K requests
                      </td>
                      <td style={{ padding: '1.1rem 1rem', color: '#84E0F7', fontWeight: 700, fontSize: '1rem' }}>$4.00</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#84E0F7', fontWeight: 700, fontSize: '1rem' }}>$8.00</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#84E0F7', fontWeight: 700, fontSize: '1rem' }}>$20.00</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#84E0F7', fontWeight: 700, fontSize: '1rem' }}>$80.00</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#84E0F7', fontWeight: 700, fontSize: '1rem' }}>$250.00</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#84E0F7', fontWeight: 700, fontSize: '1rem' }}>$1,000.00</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid #1a1a1c' }}>
                      <td style={{ padding: '1.1rem 1rem', textAlign: 'left', color: '#aaa' }}>Latency Range</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>0.3s-1s</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>1s-3s</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>3s-10s</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>10s-30s</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>30s-2m</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>2m-5m</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '1.1rem 1rem', textAlign: 'left', color: '#aaa' }}>Max Concurrency</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>~50</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>~200</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>~1,000</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>~5,000</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>~15,000</td>
                      <td style={{ padding: '1.1rem 1rem', color: '#ccc' }}>~30,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 4: RUN HISTORY ─── */}
        {activeTab === 'history' && (
          <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem' }}>
            <HudCorners />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginTop: 0, marginBottom: '1.35rem' }}>
              Recent API Execution Logs
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #262628', color: '#888', background: '#0d0d0f' }}>
                    <th style={{ padding: '0.85rem' }}>REQUEST ID</th>
                    <th style={{ padding: '0.85rem' }}>MODEL</th>
                    <th style={{ padding: '0.85rem' }}>ENDPOINT</th>
                    <th style={{ padding: '0.85rem' }}>STATUS</th>
                    <th style={{ padding: '0.85rem' }}>LATENCY</th>
                    <th style={{ padding: '0.85rem' }}>COST</th>
                    <th style={{ padding: '0.85rem' }}>TIMESTAMP</th>
                  </tr>
                </thead>
                <tbody>
                  {runLogs.map((log) => (
                    <tr key={log.id} style={{ borderBottom: '1px solid #1a1a1c' }}>
                      <td style={{ padding: '0.95rem 0.85rem', fontFamily: 'monospace', color: '#84E0F7' }}>{log.id}</td>
                      <td style={{ padding: '0.95rem 0.85rem', fontWeight: 600, color: '#fff' }}>{log.model}</td>
                      <td style={{ padding: '0.95rem 0.85rem', fontFamily: 'monospace', color: '#aaa' }}>{log.endpoint}</td>
                      <td style={{ padding: '0.95rem 0.85rem' }}>
                        <span style={{
                          padding: '0.25rem 0.6rem',
                          borderRadius: 4,
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          background: log.status === 200 ? 'rgba(78, 202, 132, 0.15)' : 'rgba(235, 87, 87, 0.15)',
                          color: log.status === 200 ? '#4ECA84' : '#EB5757',
                          border: log.status === 200 ? '1px solid rgba(78, 202, 132, 0.3)' : '1px solid rgba(235, 87, 87, 0.3)'
                        }}>
                          {log.status} {log.status === 200 ? 'OK' : 'RATELIMIT'}
                        </span>
                      </td>
                      <td style={{ padding: '0.95rem 0.85rem', color: '#ccc' }}>{log.latency}</td>
                      <td style={{ padding: '0.95rem 0.85rem', fontWeight: 700, color: '#fff' }}>{log.cost}</td>
                      <td style={{ padding: '0.95rem 0.85rem', color: '#666' }}>{log.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 5: WEBHOOKS ─── */}
        {activeTab === 'webhooks' && (
          <div style={{ position: 'relative', background: '#121214', borderRadius: 12, border: '1px solid #343435', padding: '1.75rem', maxWidth: 700 }}>
            <HudCorners />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 600, marginTop: 0, marginBottom: '0.5rem' }}>
              Webhook Endpoint Configuration
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '1.5rem' }}>
              Receive instant HTTP POST notifications when long-running video & image generations complete.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', color: '#aaa', marginBottom: '0.45rem', fontWeight: 500 }}>
                  Payload URL
                </label>
                <input
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
                    borderRadius: 8,
                    border: '1px solid #343435',
                    background: '#161618',
                    color: '#fff',
                    fontSize: '0.875rem',
                    boxSizing: 'border-box'
                  }}
                  defaultValue="https://your-product.com/api/webhooks/puzzle"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.825rem', color: '#aaa', marginBottom: '0.45rem', fontWeight: 500 }}>
                  HMAC Secret Key (for payload verification)
                </label>
                <code style={{ display: 'block', padding: '0.85rem 1rem', borderRadius: 8, background: '#161618', border: '1px solid #343435', color: '#84E0F7', fontSize: '0.875rem', fontFamily: 'monospace' }}>
                  whsec_7x9a0b1c2d3e4f5g6h7i8j9k0l1m2n3
                </code>
              </div>

              <button
                onClick={() => triggerToast('Sent test webhook ping to server!')}
                style={{
                  padding: '0.75rem 1.35rem',
                  borderRadius: 8,
                  background: '#84E0F7',
                  color: '#1D1D1F',
                  border: 'none',
                  fontWeight: 700,
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  width: 'fit-content',
                  boxShadow: '0 0 15px rgba(132, 224, 247, 0.3)'
                }}
              >
                Send Test Webhook Ping
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Glassmorphic Deposit Modal */}
      {showTopupModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div style={{ position: 'relative', background: '#121214', borderRadius: 16, border: '1px solid #343435', padding: '2.25rem', maxWidth: 420, width: '100%', boxShadow: '0 25px 70px rgba(0,0,0,0.9)' }}>
            <HudCorners />
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, margin: '0 0 0.5rem 0' }}>Add Account Balance</h3>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '1.5rem' }}>Select deposit amount in USD</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.6rem', marginBottom: '1.5rem' }}>
              {['20', '50', '100', '250', '500', '1000'].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setTopupAmount(amt)}
                  style={{
                    padding: '0.75rem 0.5rem',
                    borderRadius: 8,
                    background: topupAmount === amt ? 'rgba(132, 224, 247, 0.15)' : '#161618',
                    border: topupAmount === amt ? '1px solid #84E0F7' : '1px solid #343435',
                    color: topupAmount === amt ? '#84E0F7' : '#fff',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    boxShadow: topupAmount === amt ? '0 0 15px rgba(132, 224, 247, 0.2)' : 'none'
                  }}
                >
                  ${amt}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.75rem' }}>
              <button
                onClick={() => setShowTopupModal(false)}
                style={{ flex: 1, padding: '0.85rem', borderRadius: 8, background: 'transparent', border: '1px solid #343435', color: '#aaa', cursor: 'pointer', fontWeight: 600 }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setBalance((prev) => prev + parseFloat(topupAmount));
                  setShowTopupModal(false);
                  triggerToast(`Successfully added $${topupAmount} to account balance!`);
                }}
                style={{ flex: 1, padding: '0.85rem', borderRadius: 8, background: '#84E0F7', color: '#1D1D1F', border: 'none', fontWeight: 700, cursor: 'pointer', boxShadow: '0 0 20px rgba(132, 224, 247, 0.3)' }}
              >
                Confirm Deposit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
