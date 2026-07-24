"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';

export default function ModernLoginSignup() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    let active = true;
    let animationId: number;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Vibrant colors tuned to Puzzle theme (#84E0F7 cyan, bright white, electric cyan)
    const uniforms = {
      u_time: { value: 0 },
      u_resolution: { value: new THREE.Vector2(window.innerWidth * 2, window.innerHeight * 2) },
      u_opacities: { value: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1.0, 1.0, 1.0] },
      u_colors: {
        value: [
          new THREE.Vector3(0.518, 0.878, 0.969), // #84E0F7 Cyan
          new THREE.Vector3(1.2, 1.2, 1.2),       // Crisp White
          new THREE.Vector3(0.4, 0.9, 1.0),       // Electric Cyan
          new THREE.Vector3(0.65, 0.75, 1.0),      // Soft Violet-Cyan
          new THREE.Vector3(1.2, 1.2, 1.2),       // Crisp White
          new THREE.Vector3(0.518, 0.878, 0.969)  // Cyan
        ]
      },
      u_total_size: { value: 20.0 },
      u_dot_size: { value: 6.0 }
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: `
        precision mediump float;
        uniform vec2 u_resolution;
        out vec2 fragCoord;
        void main() {
          gl_Position = vec4(position, 1.0);
          fragCoord = (position.xy + 1.0) * 0.5 * u_resolution;
          fragCoord.y = u_resolution.y - fragCoord.y;
        }
      `,
      fragmentShader: `
        precision mediump float;
        in vec2 fragCoord;

        uniform float u_time;
        uniform float u_opacities[10];
        uniform vec3 u_colors[6];
        uniform float u_total_size;
        uniform float u_dot_size;
        uniform vec2 u_resolution;

        out vec4 fragColor;

        float PHI = 1.61803398874989484820459;
        float random(vec2 xy) {
            return fract(tan(distance(xy * PHI, xy) * 0.5) * xy.x);
        }

        void main() {
            vec2 st = fragCoord.xy;
            st.x -= abs(floor((mod(u_resolution.x, u_total_size) - u_dot_size) * 0.5));
            st.y -= abs(floor((mod(u_resolution.y, u_total_size) - u_dot_size) * 0.5));

            float opacity = step(0.0, st.x) * step(0.0, st.y);

            vec2 st2 = vec2(int(st.x / u_total_size), int(st.y / u_total_size));

            float frequency = 3.0;
            float show_offset = random(st2);
            float rand = random(st2 * floor((u_time / frequency) + show_offset + frequency));
            opacity *= u_opacities[int(rand * 10.0)];
            opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.x / u_total_size));
            opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.y / u_total_size));

            vec3 color = u_colors[int(show_offset * 6.0)];

            float animation_speed_factor = 2.5;
            vec2 center_grid = u_resolution / 2.0 / u_total_size;
            float dist_from_center = distance(center_grid, st2);

            float timing_offset_intro = dist_from_center * 0.01 + (random(st2) * 0.15);

            float current_timing_offset = timing_offset_intro;
            opacity *= step(current_timing_offset, u_time * animation_speed_factor);
            opacity *= clamp((1.0 - step(current_timing_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);

            fragColor = vec4(color, opacity * 1.0);
            fragColor.rgb *= fragColor.a;
        }
      `,
      uniforms: uniforms,
      glslVersion: THREE.GLSL3,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneFactor,
      transparent: true
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const startTime = performance.now();
    const animate = () => {
      if (!active) return;
      animationId = requestAnimationFrame(animate);
      uniforms.u_time.value = (performance.now() - startTime) / 1000.0;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!renderer) return;
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.u_resolution.value.set(window.innerWidth * 2, window.innerHeight * 2);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      active = false;
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  /* ─── Shared Styles ─── */
  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.7rem 0.9rem",
    borderRadius: 8,
    border: "1px solid #343435",
    background: "#161618",
    color: "#fff",
    fontSize: "0.875rem",
    outline: "none",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box"
  };

  const primaryBtn: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem",
    borderRadius: 8,
    border: "none",
    background: "#84E0F7",
    color: "#1D1D1F",
    fontWeight: 600,
    fontSize: "0.9rem",
    cursor: "pointer",
    transition: "background 0.2s ease, transform 0.1s ease",
    marginTop: "0.5rem"
  };

  /* ─── Icons ─── */
  const EyeIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const EyeOffIcon = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );

  const LogoHeader = (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '0.85rem' }}>
      <div
        style={{
          background: '#1D1D1F',
          width: 48,
          height: 48,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '0.75rem',
          border: '1px solid #343435',
          boxShadow: '0 0 24px rgba(132, 224, 247, 0.35)'
        }}
      >
        <Image src="/puzzle/logo-white.png" alt="Puzzle Logo" width={24} height={27} priority />
      </div>
    </div>
  );

  const FooterText = (
    <div style={{ marginTop: '1.25rem', fontSize: '0.75rem', color: '#666', lineHeight: 1.5, textAlign: 'center' }}>
      By proceeding, you agree to creating a Puzzle account<br />subject to our{' '}
      <Link href="/terms" style={{ color: '#84E0F7', textDecoration: 'none' }}>Terms of Service</Link> and{' '}
      <Link href="/privacy" style={{ color: '#84E0F7', textDecoration: 'none' }}>Privacy Policy</Link>.
      <div style={{ marginTop: '0.6rem', color: '#666', fontSize: '0.72rem' }}>
        With ❤️, Puzzle team :)
      </div>
    </div>
  );

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 50%, #152238 0%, #0d121e 50%, #07090e 100%)',
        color: '#fff',
        fontFamily: "'FoundryGridnik', 'Inter', -apple-system, sans-serif",
        padding: '1.5rem 1rem',
        boxSizing: 'border-box'
      }}
    >
      {/* WebGL Dot canvas - pointer-events: none ensures all clicks pass to form inputs & buttons */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />

      {/* Subtle vignette overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background: 'radial-gradient(circle at center, rgba(13, 18, 30, 0.15) 0%, rgba(7, 9, 14, 0.5) 100%)',
          pointerEvents: 'none'
        }}
      />

      {/* Back to main site link */}
      <Link
        href="/"
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '1.5rem',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          color: 'rgba(255, 255, 255, 0.7)',
          textDecoration: 'none',
          fontSize: '0.85rem',
          fontWeight: 500,
          background: 'rgba(255, 255, 255, 0.06)',
          padding: '0.45rem 0.9rem',
          borderRadius: 20,
          border: '1px solid #343435',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.2s ease'
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to website
      </Link>

      {/* Auth Modal card */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          background: '#121214',
          borderRadius: 16,
          padding: '1.75rem 1.25rem',
          width: 'calc(100% - 1.5rem)',
          maxWidth: 420,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(255, 255, 255, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          border: '1px solid #343435',
          boxSizing: 'border-box',
          pointerEvents: 'auto'
        }}
      >
        {mode === 'login' && (
          /* ─── LOGIN FORM ─── */
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {LogoHeader}
            <h1 style={{ fontSize: '1.45rem', fontWeight: 600, marginBottom: '0.25rem', letterSpacing: '-0.025em' }}>
              Sign in to Account 💳
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '1.35rem', lineHeight: 1.4 }}>
              Access your API keys, usage analytics & billing.
            </p>

            <form onSubmit={handleAuthSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.95rem', textAlign: 'left' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#aaa', marginBottom: '0.35rem', fontWeight: 500 }}>
                  Email or Username <span style={{ color: '#84E0F7' }}>*</span>
                </label>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <label style={{ fontSize: '0.8rem', color: '#aaa', fontWeight: 500 }}>
                    Password <span style={{ color: '#84E0F7' }}>*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => { setMode('forgot'); setResetSent(false); }}
                    style={{ background: 'none', border: 'none', padding: 0, fontSize: '0.75rem', color: '#84E0F7', cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    Forgot password?
                  </button>
                </div>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    style={{ ...inputStyle, paddingRight: '2.5rem' }}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#888',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 0
                    }}
                  >
                    {showPassword ? EyeOffIcon : EyeIcon}
                  </button>
                </div>
              </div>

              <button type="submit" style={primaryBtn}>
                Sign In
              </button>
            </form>

            <div style={{ marginTop: '1.35rem', fontSize: '0.85rem', color: '#888' }}>
              Don&apos;t have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                style={{
                  color: '#84E0F7',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  textDecoration: 'underline'
                }}
              >
                Sign Up
              </button>
            </div>

            {FooterText}
          </div>
        )}

        {mode === 'signup' && (
          /* ─── SIGNUP FORM ─── */
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {LogoHeader}
            <h1 style={{ fontSize: '1.45rem', fontWeight: 600, marginBottom: '0.25rem', letterSpacing: '-0.025em' }}>
              Create account 💳
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '1.35rem', lineHeight: 1.4 }}>
              Pick a username and a strong password.
            </p>

            <form onSubmit={handleAuthSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.95rem', textAlign: 'left' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#aaa', marginBottom: '0.35rem', fontWeight: 500 }}>
                  Username <span style={{ color: '#84E0F7' }}>*</span>
                </label>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="username"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#aaa', marginBottom: '0.35rem', fontWeight: 500 }}>
                  Work Email <span style={{ color: '#84E0F7' }}>*</span>
                </label>
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="name@work-email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#aaa', marginBottom: '0.35rem', fontWeight: 500 }}>
                  Password <span style={{ color: '#84E0F7' }}>*</span>
                </label>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    style={{ ...inputStyle, paddingRight: '2.5rem' }}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#888',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 0
                    }}
                  >
                    {showPassword ? EyeOffIcon : EyeIcon}
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#aaa', marginBottom: '0.35rem', fontWeight: 500 }}>
                  Confirm password <span style={{ color: '#84E0F7' }}>*</span>
                </label>
                <div style={{ position: 'relative', width: '100%' }}>
                  <input
                    style={{ ...inputStyle, paddingRight: '2.5rem' }}
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.75rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#888',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      padding: 0
                    }}
                  >
                    {showConfirmPassword ? EyeOffIcon : EyeIcon}
                  </button>
                </div>
              </div>

              <button type="submit" style={primaryBtn}>
                Sign Up
              </button>
            </form>

            <div style={{ marginTop: '1.35rem', fontSize: '0.85rem', color: '#888' }}>
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                style={{
                  color: '#84E0F7',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  textDecoration: 'underline'
                }}
              >
                Sign In
              </button>
            </div>

            {FooterText}
          </div>
        )}

        {mode === 'forgot' && (
          /* ─── FORGOT PASSWORD FORM ─── */
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {LogoHeader}
            <h1 style={{ fontSize: '1.45rem', fontWeight: 600, marginBottom: '0.25rem', letterSpacing: '-0.025em' }}>
              Forgot password 🔑
            </h1>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: '1.35rem', lineHeight: 1.4 }}>
              Enter your email and we&apos;ll send you a reset link.
            </p>

            {resetSent ? (
              <div
                style={{
                  width: '100%',
                  padding: '1rem',
                  borderRadius: 8,
                  background: 'rgba(132, 224, 247, 0.1)',
                  border: '1px solid rgba(132, 224, 247, 0.3)',
                  color: '#84E0F7',
                  fontSize: '0.875rem',
                  lineHeight: 1.5,
                  marginBottom: '1rem'
                }}
              >
                Password reset link has been sent to <strong>{email || 'your email'}</strong>. Please check your inbox.
              </div>
            ) : (
              <form onSubmit={handleResetSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.95rem', textAlign: 'left' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#aaa', marginBottom: '0.35rem', fontWeight: 500 }}>
                    Email <span style={{ color: '#84E0F7' }}>*</span>
                  </label>
                  <input
                    style={inputStyle}
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" style={primaryBtn}>
                  Send reset link
                </button>
              </form>
            )}

            <div style={{ marginTop: '1.35rem', fontSize: '0.85rem', color: '#888' }}>
              Remembered your password?{' '}
              <button
                onClick={() => setMode('login')}
                style={{
                  color: '#84E0F7',
                  fontWeight: 600,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  textDecoration: 'underline'
                }}
              >
                Back to login
              </button>
            </div>

            {FooterText}
          </div>
        )}
      </div>
    </div>
  );
}
