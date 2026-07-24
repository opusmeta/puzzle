import React from 'react';
import { useTranslation } from './LanguageContext';

/*
 * HOW IT WORKS — pipeline flow (adapted from competitor's "how it works" logic,
 * redrawn in the site's cyan HUD style).
 * 01 PURCHASE -> 02 API -> 03 GEMINI -> 04 WEBHOOK -> terminal status strip.
 * Binary digit streams flow along the connectors (SMIL, no JS).
 */

const C = '#84E0F7';
const DIM = 'rgba(132,224,247,0.45)';
const GRAY = '#828282';
const BG = '#1D1D1F';
const F = "'FoundryGridnik', sans-serif";
const M = "'Courier New', monospace";

const BIN = '011010'.repeat(14); // periodic pattern, period = 6 chars

function Corners({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = 7;
  const d = [
    `M${x} ${y + s}V${y}H${x + s}`,
    `M${x + w - s} ${y}H${x + w}V${y + s}`,
    `M${x + w} ${y + h - s}V${y + h}H${x + w - s}`,
    `M${x + s} ${y + h}H${x}V${y + h - s}`,
  ].join(' ');
  return <path stroke={C} strokeWidth="1.2" d={d} fill="none" />;
}

function StepCard({
  x, y, num, title, lines, icon,
}: {
  x: number; y: number; num: string; title: string; lines: string[]; icon: React.ReactNode;
}) {
  const w = 200; const h = 120;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} stroke={DIM} strokeWidth="0.75" fill={BG} />
      <Corners x={x} y={y} w={w} h={h} />
      {/* number chip */}
      <rect x={x + 12} y={y + 12} width={26} height={16} stroke={C} strokeWidth="0.75" fill="none" />
      <text x={x + 25} y={y + 23.5} fill={C} fontFamily={M} fontSize="9.5" textAnchor="middle">{num}</text>
      {/* icon top-right */}
      <g transform={`translate(${x + w - 32}, ${y + 12})`}>{icon}</g>
      {/* title */}
      <text x={x + 12} y={y + 62} fill="#fff" fontFamily={F} fontSize="21" letterSpacing="0.06em">{title}</text>
      {/* caption */}
      {lines.map((l, i) => (
        <text key={i} x={x + 12} y={y + 82 + i * 12} fill={GRAY} fontFamily={F} fontSize="8" letterSpacing="0.08em">{l}</text>
      ))}
    </g>
  );
}

function Connector({ d, digitY, digitX1, digitX2, dur, begin }: {
  d: string; digitY: number; digitX1: number; digitX2: number; dur: string; begin: string;
}) {
  const clipId = `clip${digitY}`;
  const period = 36; // 6 chars * 6px
  return (
    <g>
      <path d={d} stroke={DIM} strokeWidth="0.75" strokeDasharray="3 3" fill="none" />
      {/* flowing binary digits on the horizontal run */}
      <clipPath id={clipId}>
        <rect x={digitX1} y={digitY - 9} width={digitX2 - digitX1} height={12} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <text x={digitX1 - period - 20} y={digitY} fill={C} opacity="0.8" fontFamily={M} fontSize="8.5" textLength={BIN.length * 6} lengthAdjust="spacingAndGlyphs">
          {BIN}
          <animateTransform attributeName="transform" type="translate" from="0 0" to={`${period} 0`} dur="1.6s" repeatCount="indefinite" />
        </text>
      </g>
      {/* travelling pulse */}
      <circle r="2" fill={C}>
        <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={d} />
        <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.9;1" dur={dur} begin={begin} repeatCount="indefinite" />
      </circle>
    </g>
  );
}

export default function LeftSideMechanicsSVG(props: React.SVGProps<SVGSVGElement>) {
  const { t } = useTranslation();

  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 1073" fill="none" className={props.className}>
      {/* header tabs */}
      <path fill={C} d="M1 0h214.5v25H1z" />
      <text x="108" y="17" fill={BG} fontFamily={F} fontSize="11" letterSpacing="0.15em" textAnchor="middle">PIPELINE</text>
      <path stroke={C} d="M215 .5h213.5v24H215z" />
      <text x="322" y="17" fill={C} fontFamily={F} fontSize="11" letterSpacing="0.15em" textAnchor="middle">{t('mechanics.svg.steps')}</text>

      {/* 01 PURCHASE */}
      <StepCard
        x={12} y={70} num="01" title={t('mechanics.svg.purchase')}
        lines={[t('mechanics.svg.purchase.l1'), t('mechanics.svg.purchase.l2'), t('mechanics.svg.purchase.l3')]}
        icon={
          <g stroke={C} strokeWidth="1.1" fill="none">
            <path d="M1 2h3l2.4 10.5h9.6L18 5H5.2" strokeLinejoin="round" />
            <circle cx="7.5" cy="16" r="1.4" /><circle cx="14.5" cy="16" r="1.4" />
          </g>
        }
      />
      <Connector d="M112 190 V250 H318 V310" digitY={249} digitX1={124} digitX2={306} dur="4.5s" begin="0s" />
      <text x="106" y="232" fill={DIM} fontFamily={M} fontSize="7" transform="rotate(-90 106 232)">0110</text>

      {/* 02 API */}
      <StepCard
        x={218} y={310} num="02" title={t('mechanics.svg.api')}
        lines={[t('mechanics.svg.api.l1'), t('mechanics.svg.api.l2'), t('mechanics.svg.api.l3')]}
        icon={
          <g stroke={C} strokeWidth="1.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 4 2 9l4 5M13 4l4 5-4 5M11 2 8 16" />
          </g>
        }
      />
      <Connector d="M318 430 V490 H112 V550" digitY={489} digitX1={124} digitX2={306} dur="4.5s" begin="1.5s" />
      <text x="324" y="472" fill={DIM} fontFamily={M} fontSize="7" transform="rotate(-90 324 472)">1001</text>

      {/* 03 GEMINI */}
      <StepCard
        x={12} y={550} num="03" title={t('mechanics.svg.gemini')}
        lines={[t('mechanics.svg.gemini.l1'), t('mechanics.svg.gemini.l2'), t('mechanics.svg.gemini.l3')]}
        icon={
          <g stroke={C} strokeWidth="1.1" fill="none" strokeLinecap="round">
            <circle cx="9.5" cy="9.5" r="3.4" />
            <path d="M9.5 1v3M9.5 15v3M1 9.5h3M15 9.5h3M3.5 3.5l2.1 2.1M13.4 13.4l2.1 2.1M15.5 3.5l-2.1 2.1M5.6 13.4l-2.1 2.1" />
          </g>
        }
      />
      <Connector d="M112 670 V730 H318 V790" digitY={729} digitX1={124} digitX2={306} dur="4.5s" begin="3s" />
      <text x="106" y="712" fill={DIM} fontFamily={M} fontSize="7" transform="rotate(-90 106 712)">0110</text>

      {/* 04 WEBHOOK */}
      <StepCard
        x={218} y={790} num="04" title={t('mechanics.svg.webhook')}
        lines={[t('mechanics.svg.webhook.l1'), t('mechanics.svg.webhook.l2'), t('mechanics.svg.webhook.l3')]}
        icon={
          <g stroke={C} strokeWidth="1.1" fill="none" strokeLinecap="round">
            <circle cx="4" cy="14" r="2.6" /><circle cx="15" cy="14" r="2.6" /><circle cx="9.5" cy="4" r="2.6" />
            <path d="M8.2 6.4 5 11.6M10.8 6.4l3.2 5.2M6.6 14h5.8" />
          </g>
        }
      />
      <path d="M318 910 V955 H215 V1000" stroke={DIM} strokeWidth="0.75" strokeDasharray="3 3" fill="none" />
      <circle r="2" fill={C}>
        <animateMotion dur="3.5s" begin="0.8s" repeatCount="indefinite" path="M318 910 V955 H215 V1000" />
      </circle>

      {/* terminal status strip */}
      <rect x="12" y="1000" width="406" height="58" stroke={DIM} strokeWidth="0.75" fill={BG} />
      <Corners x={12} y={1000} w={406} h={58} />
      <text x="28" y="1024" fill={GRAY} fontFamily={M} fontSize="9" letterSpacing="0.08em">NANO BANANA PRO - 1024x1024</text>
      <text x="28" y="1043" fill={C} fontFamily={F} fontSize="10" letterSpacing="0.12em">{t('mechanics.svg.ready')}</text>
      <circle cx="398" cy="1029" r="3" fill={C}>
        <animate attributeName="opacity" values="1;0.2;1" dur="1.8s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
