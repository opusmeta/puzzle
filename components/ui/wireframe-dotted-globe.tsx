'use client';

import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface GlobeProps {
  size?: number;
  className?: string;
}

const ICON_SIZE = 7;
const DOT_STEP = 2.2;

export default function PuzzleGlobe({ size = 420, className = '' }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const S = size;
    const radius = S * 0.42;
    const cx = S / 2, cy = S / 2;

    canvas.width = S * dpr;
    canvas.height = S * dpr;
    canvas.style.width = `${S}px`;
    canvas.style.height = `${S}px`;
    ctx.scale(dpr, dpr);

    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([cx, cy])
      .clipAngle(90);
    const path = d3.geoPath().projection(projection).context(ctx);

    // ---- Offscreen logo canvases ----
    const mkOffscreen = (color: string) => {
      const oc = document.createElement('canvas');
      oc.width = ICON_SIZE * dpr;
      oc.height = ICON_SIZE * dpr;
      const octx = oc.getContext('2d')!;
      octx.scale(dpr, dpr);
      return { oc, octx, color, ready: false };
    };

    const white = mkOffscreen('rgba(255,255,255,0.9)');
    const cyan  = mkOffscreen('#84E0F7');

    const logoImg = new window.Image();
    logoImg.src = '/puzzle/logo-white.png';
    logoImg.onload = () => {
      [white, cyan].forEach(({ oc, octx, color }) => {
        octx.clearRect(0, 0, ICON_SIZE, ICON_SIZE);
        octx.drawImage(logoImg, 0, 0, ICON_SIZE, ICON_SIZE);
        octx.globalCompositeOperation = 'source-atop';
        octx.fillStyle = color;
        octx.fillRect(0, 0, ICON_SIZE, ICON_SIZE);
        octx.globalCompositeOperation = 'source-over';
      });
      white.ready = true;
      cyan.ready  = true;
    };

    // ---- point-in-polygon ----
    const pip = (pt: [number, number], ring: number[][]): boolean => {
      let inside = false;
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
        if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    };
    const inFeature = (pt: [number, number], f: any): boolean => {
      const g = f.geometry;
      if (g.type === 'Polygon') {
        if (!pip(pt, g.coordinates[0])) return false;
        for (let i = 1; i < g.coordinates.length; i++) if (pip(pt, g.coordinates[i])) return false;
        return true;
      }
      if (g.type === 'MultiPolygon') {
        for (const poly of g.coordinates) {
          if (pip(pt, poly[0])) {
            let hole = false;
            for (let i = 1; i < poly.length; i++) if (pip(pt, poly[i])) { hole = true; break; }
            if (!hole) return true;
          }
        }
      }
      return false;
    };

    // ---- Each dot has random flicker params ----
    interface Dot {
      lng: number;
      lat: number;
      phase: number;   // random 0..2π
      speed: number;   // random flicker speed
      delay: number;   // startup delay (so they don't all light up at once)
    }
    const allDots: Dot[] = [];
    let landFeatures: any = null;

    // ---- Global animation state ----
    let glowTime = 0;       // accumulates only while hovered
    let glowActive = 0;     // 0..1 fade-in/out of hover state
    const FADE_SPEED = 0.04;

    const renderGlobe = () => {
      const scale = projection.scale();
      ctx.clearRect(0, 0, S, S);

      // sphere
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx.fillStyle = 'transparent';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      if (!landFeatures || !white.ready) return;

      // graticule
      ctx.beginPath();
      path(d3.geoGraticule()());
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 0.4;
      ctx.stroke();

      // land outlines
      landFeatures.features.forEach((f: any) => {
        ctx.beginPath();
        path(f);
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      const half = ICON_SIZE / 2;

      allDots.forEach((dot) => {
        const proj = projection([dot.lng, dot.lat]);
        if (!proj) return;
        const [px, py] = proj;
        if (px < 0 || px > S || py < 0 || py > S) return;

        // flicker value: sine wave per dot, unique phase+speed
        // only active when glowActive > 0
        let flicker = 0;
        if (glowActive > 0) {
          // Each dot gets its own sin wave, delay prevents all lighting at once
          const t = Math.max(0, glowTime - dot.delay);
          const raw = Math.sin(t * dot.speed + dot.phase);
          // Skewed: only light up on positive peaks (sparse flicker)
          flicker = Math.max(0, raw) ** 2 * glowActive;
        }

        const baseAlpha = 0.38;

        if (flicker > 0.05) {
          // Draw cyan icon blended over white
          ctx.globalAlpha = baseAlpha + (1 - baseAlpha) * flicker;
          ctx.drawImage(cyan.oc, px - half, py - half, ICON_SIZE, ICON_SIZE);
        } else {
          ctx.globalAlpha = baseAlpha;
          ctx.drawImage(white.oc, px - half, py - half, ICON_SIZE, ICON_SIZE);
        }
      });

      ctx.globalAlpha = 1;
    };

    const loadData = async () => {
      try {
        const res = await fetch(
          'https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json'
        );
        landFeatures = await res.json();
        landFeatures.features.forEach((f: any) => {
          const [[minLng, minLat], [maxLng, maxLat]] = d3.geoBounds(f);
          for (let lng = minLng; lng <= maxLng; lng += DOT_STEP) {
            for (let lat = minLat; lat <= maxLat; lat += DOT_STEP) {
              if (inFeature([lng, lat], f)) {
                allDots.push({
                  lng, lat,
                  phase: Math.random() * Math.PI * 2,
                  speed: 0.8 + Math.random() * 2.4,   // 0.8–3.2 — diverse rates
                  delay: Math.random() * 2.5,           // 0–2.5s stagger
                });
              }
            }
          }
        });
        renderGlobe();
      } catch (e) {
        console.error('Globe load error', e);
      }
    };

    // ---- Rotation ----
    const rot: [number, number, number] = [0, -20, 0];
    let autoRotate = true;
    let lastTs = 0;

    const timer = d3.timer((elapsed) => {
      const dt = Math.min((elapsed - lastTs) / 1000, 0.05); // seconds, capped
      lastTs = elapsed;

      if (autoRotate) { rot[0] += 0.25; projection.rotate(rot); }

      // Smooth fade in/out of glow
      const hov = isHoveredRef.current;
      if (hov) {
        glowActive = Math.min(1, glowActive + FADE_SPEED);
        glowTime += dt;
      } else {
        glowActive = Math.max(0, glowActive - FADE_SPEED * 0.7);
        // glowTime decays so on re-hover dots restart nicely
        if (glowActive === 0) glowTime = 0;
      }

      renderGlobe();
    });

    // ---- Mouse events ----
    const onEnter = () => { isHoveredRef.current = true; };
    const onLeave = () => { isHoveredRef.current = false; };

    // Drag
    const onDown = (e: MouseEvent) => {
      autoRotate = false;
      const sx = e.clientX, sy = e.clientY;
      const sr: [number, number, number] = [...rot] as [number, number, number];
      const onMv = (me: MouseEvent) => {
        rot[0] = sr[0] + (me.clientX - sx) * 0.4;
        rot[1] = Math.max(-90, Math.min(90, sr[1] - (me.clientY - sy) * 0.4));
        projection.rotate(rot);
      };
      const onUp = () => {
        document.removeEventListener('mousemove', onMv);
        document.removeEventListener('mouseup', onUp);
        setTimeout(() => { autoRotate = true; }, 100);
      };
      document.addEventListener('mousemove', onMv);
      document.addEventListener('mouseup', onUp);
    };

    canvas.addEventListener('mouseenter', onEnter);
    canvas.addEventListener('mouseleave', onLeave);
    canvas.addEventListener('mousedown', onDown);
    loadData();

    return () => {
      timer.stop();
      canvas.removeEventListener('mouseenter', onEnter);
      canvas.removeEventListener('mouseleave', onLeave);
      canvas.removeEventListener('mousedown', onDown);
    };
  }, [size]);

  return (
    <div
      className={className}
      style={{ position: 'relative', width: size, height: size, cursor: 'grab', userSelect: 'none' }}
    >
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
}
