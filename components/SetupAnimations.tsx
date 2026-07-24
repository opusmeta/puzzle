import React from 'react';
import styles from './SetupAnimations.module.css';

/**
 * The Setup — card animations.
 * Hand-built SVG replacements for the Rive artboards "01" / "02" / "03".
 * Same geometric language (thin #84E0F7 strokes, #343435 guides, hollow
 * square anchors, dotted textures), staged differently per card meaning.
 *
 * The canvas box matches the old Rive canvas (1500x492, scaled 1.2 and
 * shifted -52%): the band visible inside a card is roughly
 * viewBox y ∈ [250, 492], x ∈ [430, 1070]. Compose within it.
 */

const CYAN = '#84E0F7';
const GREY = '#343435';
const BG = '#1D1D1F';

function Anchor({ x, y }: { x: number; y: number }) {
  return <rect x={x - 4} y={y - 4} width={8} height={8} fill={BG} stroke={CYAN} />;
}

/* ------------------------------------------------------------------
   01 — The cost dial.
   A meter that only climbs: the needle sweeps upward, request dots
   ride out along it, price ticks light up one after another.
   ------------------------------------------------------------------ */
export function SetupAnimation1() {
  const cx = 750;
  const cy = 464; // dial pivot
  return (
    <svg viewBox="0 0 1500 492" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.svgRoot} preserveAspectRatio="xMidYMid meet">
      {/* baseline + grey guide arcs */}
      <line x1={440} y1={cy} x2={1060} y2={cy} stroke={GREY} />
      <path d="M 610 464 A 140 140 0 0 1 890 464" stroke={GREY} />
      <path d="M 570 464 A 180 180 0 0 1 930 464" stroke={GREY} strokeDasharray="2 10" />

      {/* main dial arc, r = 210, -70°..70° */}
      <path d="M 552.7 392.2 A 210 210 0 0 1 947.3 392.2" stroke={CYAN} />

      {/* rotating dashed ring, echo of the old dashed circles */}
      <g className={styles.spin45rev} style={{ transformOrigin: '750px 464px' }}>
        <path d="M 524.5 342 A 240 240 0 0 1 975.5 342" stroke={CYAN} strokeOpacity={0.45} strokeDasharray="1 18" />
      </g>

      {/* price ticks along the dial — light up in sequence */}
      <rect x={564.1} y={355} width={8} height={8} transform="rotate(-60 568.1 359)" stroke={CYAN} className={styles.tick1} />
      <rect x={641} y={278.1} width={8} height={8} transform="rotate(-30 645 282.1)" stroke={CYAN} className={styles.tick2} />
      <rect x={746} y={250} width={8} height={8} stroke={CYAN} className={styles.tick3} />
      <rect x={851} y={278.1} width={8} height={8} transform="rotate(30 855 282.1)" stroke={CYAN} className={styles.tick4} />
      <rect x={927.9} y={355} width={8} height={8} transform="rotate(60 931.9 359)" stroke={CYAN} className={styles.tick5} />

      {/* the needle: sweeps up, holds, climbs again */}
      <g className={styles.sweep} style={{ transformOrigin: '750px 464px' }}>
        <line x1={cx} y1={cy - 20} x2={cx} y2={268} stroke={CYAN} />
        <circle cx={cx} cy={268} r={11} stroke={CYAN} fill={BG} />
        <circle cx={cx} cy={268} r={3.5} fill={CYAN} />
        {/* request dot riding outward along the needle */}
        <circle cx={cx} cy={cy - 36} r={5} fill={CYAN} className={styles.rideOut} />
      </g>

      {/* pivot */}
      <circle cx={cx} cy={cy} r={20} stroke={CYAN} fill={BG} />
      <Anchor x={cx} y={cy} />

      {/* drifting cost dots in the field */}
      <g className={styles.floatA}>
        <circle cx={545} cy={300} r={6} fill={CYAN} className={styles.pulse} />
      </g>
      <g className={styles.floatB}>
        <circle cx={962} cy={286} r={6} fill={CYAN} className={styles.pulseD2} />
      </g>
      <g className={styles.floatC}>
        <circle cx={880} cy={402} r={4} fill={CYAN} className={styles.pulseD3} />
      </g>
      <circle cx={618} cy={412} r={2} fill={CYAN} opacity={0.6} />
      <circle cx={678} cy={318} r={2} fill={CYAN} opacity={0.4} />
      <circle cx={836} cy={330} r={2} fill={CYAN} opacity={0.5} />
      <circle cx={1008} cy={420} r={2} fill={CYAN} opacity={0.4} />
      <circle cx={498} cy={430} r={2} fill={CYAN} opacity={0.4} />
    </svg>
  );
}

/* ------------------------------------------------------------------
   02 — The maintenance loop.
   A heavy core locked in counter-rotating dashed rings; ops nodes
   forever circling it; pressure brackets closing in from both sides.
   ------------------------------------------------------------------ */
export function SetupAnimation2() {
  const cx = 750;
  const cy = 380;
  const dots: [number, number][] = [
    // left dotted texture
    [488, 330], [516, 368], [506, 420], [536, 300], [554, 340], [566, 392],
    [546, 448], [586, 440], [596, 366], [576, 284], [618, 316], [622, 408],
    // right dotted texture
    [1012, 330], [984, 368], [994, 420], [964, 300], [946, 340], [934, 392],
    [954, 448], [914, 440], [904, 366], [924, 284], [882, 316], [878, 408],
  ];
  return (
    <svg viewBox="0 0 1500 492" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.svgRoot} preserveAspectRatio="xMidYMid meet">
      {/* grey guides */}
      <line x1={cx} y1={cy - 220} x2={cx} y2={cy - 118} stroke={GREY} />
      <circle cx={cx} cy={cy} r={140} stroke={GREY} strokeDasharray="2 10" />

      {/* dotted side textures (echo of the old dotted fans) */}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.5} fill={CYAN} opacity={0.5} />
      ))}

      {/* pressure brackets closing in from the sides */}
      <path d="M 895.6 502.1 A 190 190 0 0 0 895.6 257.9" stroke={CYAN} className={styles.pressR1} />
      <path d="M 918.5 521.4 A 220 220 0 0 0 918.5 238.6" stroke={CYAN} className={styles.pressR2} />
      <path d="M 941.5 540.7 A 250 250 0 0 0 941.5 219.3" stroke={CYAN} className={styles.pressR3} />
      <path d="M 604.4 502.1 A 190 190 0 0 1 604.4 257.9" stroke={CYAN} className={styles.pressL1} />
      <path d="M 581.5 521.4 A 220 220 0 0 1 581.5 238.6" stroke={CYAN} className={styles.pressL2} />
      <path d="M 558.5 540.7 A 250 250 0 0 1 558.5 219.3" stroke={CYAN} className={styles.pressL3} />
      <Anchor x={895.6} y={257.9} />
      <Anchor x={604.4} y={257.9} />

      {/* counter-rotating dashed rings — the endless maintenance loop */}
      <g className={styles.orbitFast} style={{ transformOrigin: '750px 380px' }}>
        <circle cx={cx} cy={cy} r={76} stroke={CYAN} strokeDasharray="4 10" />
      </g>
      <g className={styles.orbitSlowRev} style={{ transformOrigin: '750px 380px' }}>
        <circle cx={cx} cy={cy} r={106} stroke={CYAN} strokeOpacity={0.6} strokeDasharray="2 14" />
        <circle cx={cx + 106} cy={cy} r={6} fill={BG} stroke={CYAN} />
      </g>

      {/* ops nodes doing their rounds */}
      <g className={styles.orbitFast} style={{ transformOrigin: '750px 380px' }}>
        <rect x={cx + 136} y={cy - 4} width={8} height={8} fill={BG} stroke={CYAN} />
        <rect x={cx - 144} y={cy - 4} width={8} height={8} fill={BG} stroke={CYAN} />
      </g>

      {/* the core: a cluster demanding constant care */}
      <circle cx={cx} cy={cy} r={42} stroke={CYAN} fill={BG} />
      <circle cx={cx - 12} cy={cy - 12} r={7} fill={CYAN} className={styles.core1} />
      <circle cx={cx + 12} cy={cy - 12} r={7} fill={CYAN} className={styles.core2} />
      <circle cx={cx + 12} cy={cy + 12} r={7} fill={CYAN} className={styles.core3} />
      <circle cx={cx - 12} cy={cy + 12} r={7} fill={CYAN} className={styles.core4} />
    </svg>
  );
}

/* ------------------------------------------------------------------
   03 — The third option.
   Two heavy circles (overpay / build it yourself) breathing in
   anti-phase; from their intersection the third path ripples out.
   ------------------------------------------------------------------ */
export function SetupAnimation3() {
  const cx = 750;
  const cy = 375;
  return (
    <svg viewBox="0 0 1500 492" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.svgRoot} preserveAspectRatio="xMidYMid meet">
      {/* grey echoes of the two options */}
      <circle cx={617} cy={386} r={190} stroke={GREY} />
      <circle cx={883} cy={386} r={190} stroke={GREY} />

      {/* the two options, breathing in anti-phase */}
      <circle cx={627} cy={cy} r={190} stroke={CYAN} className={styles.breatheA} />
      <circle cx={873} cy={cy} r={190} stroke={CYAN} className={styles.breatheB} />
      <Anchor x={627} y={cy} />
      <Anchor x={873} y={cy} />

      {/* rotating dotted ring around the intersection */}
      <g className={styles.spin30} style={{ transformOrigin: '750px 375px' }}>
        <circle cx={cx} cy={cy} r={122} stroke={CYAN} strokeDasharray="1 16" />
      </g>

      {/* intersection tips */}
      <circle cx={cx} cy={230.2} r={5} fill={CYAN} className={styles.pulseD1} />
      <circle cx={cx} cy={519.8} r={5} fill={CYAN} className={styles.pulseD3} />

      {/* vertical guide + anchor, echo of the old bottom marker */}
      <line x1={cx} y1={cy + 34} x2={cx} y2={468} stroke={GREY} />
      <Anchor x={cx} y={462} />

      {/* the third option ripples out of the intersection */}
      <circle cx={cx} cy={cy} r={92} stroke={CYAN} className={styles.ripple1} />
      <circle cx={cx} cy={cy} r={92} stroke={CYAN} className={styles.ripple2} />
      <circle cx={cx} cy={cy} r={92} stroke={CYAN} className={styles.ripple3} />
      <circle cx={cx} cy={cy} r={26} stroke={CYAN} fill={BG} />
      <circle cx={cx} cy={cy} r={7} fill={CYAN} className={styles.corePulse} />
    </svg>
  );
}
