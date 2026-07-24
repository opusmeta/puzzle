import React from 'react';
import { useTranslation } from './LanguageContext';

/*
 * OUR NETWORK — infrastructure HUD in the site's cyan style.
 * Model pool -> load balancer (route / retry / queue / validate) -> throughput
 * & uptime meters -> post-paid billing strip with live traffic sparkline.
 */

const C = '#84E0F7';
const DIM = 'rgba(132,224,247,0.45)';
const GRAY = '#828282';
const BG = '#1D1D1F';
const F = "'FoundryGridnik', sans-serif";
const M = "'Courier New', monospace";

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

function ModelNode({ cx, cy, label1, label2 }: { cx: number; cy: number; label1: string; label2?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="44" stroke={DIM} strokeWidth="1" strokeDasharray="1 4" fill="none" />
      <path d={`M${cx - 30} ${cy - 24} a38 38 0 0 0 -6 38`} stroke={C} strokeWidth="1" fill="none" />
      <text x={cx} y={label2 ? cy + 1 : cy + 4} fill={C} fontFamily={F} fontSize="11" letterSpacing="0.1em" textAnchor="middle">{label1}</text>
      {label2 && (
        <text x={cx} y={cy + 15} fill={C} fontFamily={F} fontSize="11" letterSpacing="0.1em" textAnchor="middle">{label2}</text>
      )}
    </g>
  );
}

export default function RightSideMechanicsSVG(props: React.SVGProps<SVGSVGElement>) {
  const { t } = useTranslation();
  const segs = Array.from({ length: 24 });
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 842" fill="none" className={props.className}>
      {/* header tabs */}
      <path fill={C} d="M1 0h214.5v25H1z" />
      <text x="108" y="17" fill={BG} fontFamily={F} fontSize="11" letterSpacing="0.15em" textAnchor="middle">{t('mechanics.svg.network')}</text>
      <path stroke={C} d="M215 .5h213.5v24H215z" />
      <text x="322" y="17" fill={C} fontFamily={F} fontSize="11" letterSpacing="0.15em" textAnchor="middle">{t('mechanics.svg.volumeRates')}</text>

      {/* model pool */}
      <rect x="12" y="64" width="406" height="152" stroke={C} strokeWidth="0.75" fill="none" />
      <rect x="404" y="204" width="8" height="6" fill={C} />
      <ModelNode cx={83} cy={140} label1="GEMINI" label2="FLASH" />
      <ModelNode cx={215} cy={140} label1="NANO" label2="BANANA" />
      <ModelNode cx={347} cy={140} label1="VEO 3" />

      {/* rail down */}
      <path d="M215 216 V300" stroke={DIM} strokeWidth="0.75" fill="none" />
      <text x="230" y="262" fill={GRAY} fontFamily={F} fontSize="8.5" letterSpacing="0.12em">{t('mechanics.svg.rawCapacity')}</text>
      <circle r="2" fill={C}>
        <animateMotion dur="2.5s" repeatCount="indefinite" path="M215 216 V300" />
      </circle>

      {/* load balancer */}
      <path d="M40 300 v-8 h8 M382 292 h8 v8 M40 452 v8 h8 M382 460 h8 v-8" stroke={C} strokeWidth="1" fill="none" />
      <g>
        <circle cx="215" cy="376" r="26" stroke={C} strokeWidth="0.8" strokeDasharray="1 4" fill="none" />
        <path d="M197 358 L233 394 M233 358 L197 394" stroke={C} strokeWidth="0.8" />
        <path d="M118 376 H189 M241 376 H312" stroke={DIM} strokeWidth="0.75" strokeDasharray="2 4" />
        <path d="M215 306 V350 M215 402 V446" stroke={DIM} strokeWidth="0.75" strokeDasharray="2 4" />
        <circle cx="215" cy="376" r="26" stroke="none" fill="none">
          <animate attributeName="r" values="26;30;26" dur="4s" repeatCount="indefinite" />
        </circle>
      </g>
      <text x="118" y="336" fill={C} fontFamily={F} fontSize="12" letterSpacing="0.1em">{t('mechanics.svg.route')}</text>
      <text x="270" y="336" fill={C} fontFamily={F} fontSize="12" letterSpacing="0.1em">{t('mechanics.svg.retry')}</text>
      <text x="118" y="428" fill={C} fontFamily={F} fontSize="12" letterSpacing="0.1em">{t('mechanics.svg.queue')}</text>
      <text x="258" y="428" fill={C} fontFamily={F} fontSize="12" letterSpacing="0.1em">{t('mechanics.svg.validate')}</text>

      {/* meters */}
      <text x="12" y="524" fill={GRAY} fontFamily={F} fontSize="9" letterSpacing="0.15em">{t('mechanics.svg.throughput')}</text>
      <text x="418" y="524" fill={C} fontFamily={F} fontSize="9" letterSpacing="0.1em" textAnchor="end">{t('mechanics.svg.rpm')}</text>
      <g>
        {segs.map((_, i) => (
          <rect key={i} x={12 + i * 17} y={534} width={11} height={16} fill={C} opacity={0.25}>
            <animate
              attributeName="opacity"
              values="0.25;1;0.25"
              dur="2.4s"
              begin={`${(i * 0.1).toFixed(1)}s`}
              repeatCount="indefinite"
            />
          </rect>
        ))}
      </g>
      <text x="12" y="592" fill={GRAY} fontFamily={F} fontSize="9" letterSpacing="0.15em">{t('mechanics.svg.uptime')}</text>
      <text x="418" y="592" fill={C} fontFamily={F} fontSize="9" letterSpacing="0.1em" textAnchor="end">99.99%</text>
      <rect x="12" y="602" width="406" height="10" stroke={DIM} strokeWidth="0.75" fill="none" />
      <rect x="14" y="604" width="400" height="6" fill={C} opacity="0.85" />

      {/* billing strip */}
      <rect x="12" y="656" width="406" height="34" stroke={C} strokeWidth="0.75" fill="none" />
      <text x="26" y="678" fill={C} fontFamily={F} fontSize="12" letterSpacing="0.12em">{t('mechanics.svg.postPaidBilling')}</text>
      <circle cx="398" cy="673" r="3.5" fill={C}>
        <animate attributeName="opacity" values="1;0.2;1" dur="1.8s" repeatCount="indefinite" />
      </circle>
      <text x="12" y="712" fill={GRAY} fontFamily={F} fontSize="8.5" letterSpacing="0.1em">{t('mechanics.svg.builtTraffic')}</text>
      <text x="12" y="726" fill={GRAY} fontFamily={F} fontSize="8.5" letterSpacing="0.1em">{t('mechanics.svg.noPrepay')}</text>

      {/* live traffic sparkline */}
      <rect x="12" y="748" width="406" height="82" stroke={DIM} strokeWidth="0.75" fill="none" />
      <Corners x={12} y={748} w={406} h={82} />
      <rect x="12" y="748" width="14" height="82" fill="#ffffff" opacity="0.05" />
      <rect x="404" y="748" width="14" height="82" fill="#ffffff" opacity="0.05" />
      <path d="M12 800 H418" stroke={DIM} strokeWidth="0.5" strokeDasharray="2 4" />
      <path
        d="M26 796 L70 782 L114 790 L158 772 L202 786 L246 778 L290 792 L334 770 L378 780 L404 764"
        stroke={C} strokeWidth="1" fill="none"
      />
      <circle r="2.5" fill={C}>
        <animateMotion dur="7s" repeatCount="indefinite" path="M26 796 L70 782 L114 790 L158 772 L202 786 L246 778 L290 792 L334 770 L378 780 L404 764" />
      </circle>
      <text x="26" y="766" fill={GRAY} fontFamily={F} fontSize="8" letterSpacing="0.15em">{t('mechanics.svg.liveTraffic')}</text>
    </svg>
  );
}
