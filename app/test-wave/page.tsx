'use client';

import React, { useState, useCallback } from 'react';

function customEase(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

export default function TestWavePage() {
  const [timelinePos, setTimelinePos] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0.9);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playDirection, setPlayDirection] = useState<'forward' | 'reverse'>('forward');
  const [easingType, setEasingType] = useState<'linear' | 'easeOut' | 'easeInOut' | 'custom'>('custom');
  const [easingPower, setEasingPower] = useState(1.9);

  function customEase(t: number): number {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    if (easingType === 'linear') return t;
    if (easingType === 'easeOut') return 1 - Math.pow(1 - t, 3);
    if (easingType === 'easeInOut') return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    
    if (easingType === 'custom') {
      // Symmetrical Ease-In-Out with tunable power
      return t < 0.5 
        ? Math.pow(2, easingPower - 1) * Math.pow(t, easingPower) 
        : 1 - Math.pow(-2 * t + 2, easingPower) / 2;
    }
    return t;
  }

  // --- SIMPLE CONTROLS ---
  // Blue wipe speed
  const [wipeDuration, setWipeDuration] = useState(0.1);

  // Beige: start narrow → grow to peak → shrink to 0
  const [beigeStartWidth, setBeigeStartWidth] = useState(8);  // % at start
  const [beigePeakWidth, setBeigePeakWidth] = useState(21);   // % at peak
  const [beigePeakAt, setBeigePeakAt] = useState(34);         // % of timeline where peak happens
  const [beigeShrinkStart, setBeigeShrinkStart] = useState(35); // % of timeline when shrink begins

  // Olive: same pattern
  const [oliveStartWidth, setOliveStartWidth] = useState(5);
  const [olivePeakWidth, setOlivePeakWidth] = useState(19);
  const [olivePeakAt, setOlivePeakAt] = useState(34);
  const [oliveShrinkStart, setOliveShrinkStart] = useState(38);

  // Text reveal: when text starts changing color (% of timeline)
  const [textStart, setTextStart] = useState(0);

  // Return speed
  const [returnDuration, setReturnDuration] = useState(0.45);

  // Offset to hide layers at start
  const [startOffset, setStartOffset] = useState(29);

  // --- COMPUTE ---
  const progress = timelinePos / 100; // 0..1
  const globalTime = progress * totalDuration;

  // The "Master Edge" is now the blue layer's right edge
  const masterProgress = customEase(progress);
  const blueRight = lerp(-startOffset, 100, masterProgress);

  // Width curve: 3-segment Seamless (easeInOut at knees)
  function getBlockWidth(p: number, startW: number, peakW: number, peakAt: number, shrinkStart: number): number {
    const peakP = peakAt / 100;
    const shrinkP = Math.max(peakP, shrinkStart / 100);
    
    if (p <= 0) return startW;
    if (p >= 1) return 0;
    
    if (p <= peakP) {
      return lerp(startW, peakW, customEase(p / peakP));
    }
    if (p <= shrinkP) {
      return peakW;
    }
    return lerp(peakW, 0, customEase((p - shrinkP) / (1 - shrinkP)));
  }

  const curBeigeWidth = getBlockWidth(progress, beigeStartWidth, beigePeakWidth, beigePeakAt, beigeShrinkStart);
  const curOliveWidth = getBlockWidth(progress, oliveStartWidth, olivePeakWidth, olivePeakAt, oliveShrinkStart);

  // Positions: blueRight -> [OLIVE][BEIGE]
  // The other layers are pushed ahead of the blue master edge
  const oliveLeft = blueRight;
  const beigeLeft = oliveLeft + curOliveWidth;

  // Text reveal perfectly synced with blue entering frame
  const textInsetRight = 100 - blueRight;

  // --- PLAYBACK ---
  const animRef = React.useRef<number | null>(null);
  const lastTimeRef = React.useRef<number>(0);

  const play = useCallback((dir: 'forward' | 'reverse') => {
    setIsPlaying(true);
    setPlayDirection(dir);
    lastTimeRef.current = performance.now();
    const step = (now: number) => {
      const dt = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;
      setTimelinePos(prev => {
        const delta = (dt / totalDuration) * 100;
        const next = dir === 'forward' ? prev + delta : prev - delta;
        if (next >= 100 || next <= 0) { setIsPlaying(false); return Math.max(0, Math.min(100, next)); }
        return next;
      });
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
  }, [totalDuration]);

  const stop = useCallback(() => {
    setIsPlaying(false);
    if (animRef.current) cancelAnimationFrame(animRef.current);
  }, []);

  React.useEffect(() => () => { if (animRef.current) cancelAnimationFrame(animRef.current); }, []);

  const Slider = ({ label, value, onChange, min, max, step, unit = '' }: {
    label: string; value: number; onChange: (v: number) => void;
    min: number; max: number; step: number; unit?: string;
  }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
      <label style={{ width: 180, fontSize: 12, color: '#aaa', fontFamily: 'monospace', flexShrink: 0 }}>{label}</label>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        style={{ width: 130, flexShrink: 0, accentColor: '#84E0F7' }} />
      <span style={{ width: 55, fontSize: 12, color: '#fff', fontFamily: 'monospace', textAlign: 'right' }}>
        {value}{unit}
      </span>
    </div>
  );

  const items = [
    { title: 'MARKET-ALIGNED PRICING', desc: 'YET MOST DEXS STILL TREAT AMM' },
    { title: 'ROUTED ORDERFLOW', desc: 'OPTIMIZING EVERY TRADE PATH' },
    { title: 'DEEP LIQUIDITY', desc: 'MINIMAL SLIPPAGE FOR LARGE TRADES' },
  ];

  return (
    <div style={{ backgroundColor: '#111', minHeight: '100vh', color: '#fff', fontFamily: 'FoundryGridnik, Arial, sans-serif' }}>

      {/* === CONTROLS === */}
      <div style={{
        position: 'fixed', top: 0, right: 0, width: 420, maxHeight: '100vh',
        overflow: 'auto', backgroundColor: '#1a1a1a', borderLeft: '1px solid #333',
        padding: '14px 16px', zIndex: 1000,
      }}>
        <h3 style={{ margin: '0 0 10px', color: '#84E0F7', fontSize: 15 }}>🎛 Wave Controls</h3>

        {/* TIMELINE */}
        <div style={{ backgroundColor: '#0d0d0d', border: '1px solid #84E0F7', borderRadius: 6, padding: '10px 12px', marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <b style={{ color: '#84E0F7', fontSize: 13 }}>⏱ Timeline</b>
            <span style={{ color: '#84E0F7', fontFamily: 'monospace', fontSize: 13 }}>
              {(globalTime * 1000).toFixed(0)}ms / {(totalDuration * 1000).toFixed(0)}ms
            </span>
          </div>
          <input type="range" min={0} max={100} step={0.1} value={timelinePos}
            onChange={e => { stop(); setTimelinePos(parseFloat(e.target.value)); }}
            style={{ width: '100%', accentColor: '#84E0F7' }} />
          <div style={{ display: 'flex', gap: 6, marginTop: 6, marginBottom: 6 }}>
            <button onClick={() => { stop(); setTimelinePos(0); }} style={btnStyle}>⏮ 0%</button>
            <button onClick={() => isPlaying ? stop() : play('forward')} style={btnStyle}>
              {isPlaying && playDirection === 'forward' ? '⏸' : '▶'} Play
            </button>
            <button onClick={() => isPlaying ? stop() : play('reverse')} style={btnStyle}>
              {isPlaying && playDirection === 'reverse' ? '⏸' : '◀'} Rev
            </button>
            <button onClick={() => { stop(); setTimelinePos(100); }} style={btnStyle}>⏭ 100%</button>
          </div>
          <Slider label="Total duration" value={totalDuration} onChange={setTotalDuration} min={0.3} max={3} step={0.05} unit="s" />
          
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
            <label style={{ width: 180, fontSize: 12, color: '#aaa', fontFamily: 'monospace' }}>Easing Curve</label>
            <select 
              value={easingType} 
              onChange={e => setEasingType(e.target.value as any)}
              style={{ flex: 1, backgroundColor: '#333', color: '#fff', border: '1px solid #555', padding: '4px', fontSize: 11, borderRadius: 4 }}
            >
              <option value="easeInOut">EaseInOut (Smooth start/stop)</option>
              <option value="easeOut">EaseOut (Linear start, fade stop)</option>
              <option value="custom">Custom (Tunable Curve)</option>
              <option value="linear">Linear (Constant speed)</option>
            </select>
          </div>

          {easingType === 'custom' && (
            <div style={{ marginTop: 8 }}>
              <Slider label="Curve Power" value={easingPower} onChange={setEasingPower} min={1} max={5} step={0.1} />
              <div style={{ fontSize: 10, color: '#666', marginLeft: 180 }}>1.0 = Linear, 2.0 = Quad, 3.0 = Cubic</div>
            </div>
          )}
        </div>

        {/* BLUE */}
        <div style={{ borderBottom: '1px solid #333', paddingBottom: 8, marginBottom: 8 }}>
          <b style={{ color: '#84E0F7', fontSize: 13 }}>🟦 Голубой (Main Wipe)</b>
          <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>Заливка слева направо. Бежевый и оливковый привязаны к его правому краю.</div>
          <Slider label="Смещение на старте" value={startOffset} onChange={setStartOffset} min={0} max={100} step={1} unit="%" />
          <Slider label="Скорость заливки" value={wipeDuration} onChange={setWipeDuration} min={0.1} max={2} step={0.05} unit="s" />
          <Slider label="Скорость возврата" value={returnDuration} onChange={setReturnDuration} min={0.05} max={1} step={0.05} unit="s" />
        </div>

        {/* BEIGE */}
        <div style={{ borderBottom: '1px solid #333', paddingBottom: 8, marginBottom: 8 }}>
          <b style={{ color: '#FCFCF4', fontSize: 13 }}>⬜ Бежевый</b>
          <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>Стартует узким → растёт до пика → сжимается в 0.</div>
          <Slider label="Ширина на старте" value={beigeStartWidth} onChange={setBeigeStartWidth} min={0} max={30} step={1} unit="%" />
          <Slider label="Ширина на пике" value={beigePeakWidth} onChange={setBeigePeakWidth} min={0} max={50} step={1} unit="%" />
          <Slider label="Пик на таймлайне" value={beigePeakAt} onChange={setBeigePeakAt} min={5} max={95} step={1} unit="%" />
          <Slider label="Начало сжатия" value={beigeShrinkStart} onChange={setBeigeShrinkStart} min={5} max={95} step={1} unit="%" />
        </div>

        {/* OLIVE */}
        <div style={{ borderBottom: '1px solid #333', paddingBottom: 8, marginBottom: 8 }}>
          <b style={{ color: '#A3A46B', fontSize: 13 }}>🟫 Оливковый</b>
          <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>Между голубым и бежевым. Тот же принцип: узкий → пик → сжатие.</div>
          <Slider label="Ширина на старте" value={oliveStartWidth} onChange={setOliveStartWidth} min={0} max={20} step={1} unit="%" />
          <Slider label="Ширина на пике" value={olivePeakWidth} onChange={setOlivePeakWidth} min={0} max={30} step={1} unit="%" />
          <Slider label="Пик на таймлайне" value={olivePeakAt} onChange={setOlivePeakAt} min={5} max={95} step={1} unit="%" />
          <Slider label="Начало сжатия" value={oliveShrinkStart} onChange={setOliveShrinkStart} min={5} max={95} step={1} unit="%" />
        </div>

        {/* TEXT */}
        <div style={{ borderBottom: '1px solid #333', paddingBottom: 8, marginBottom: 8 }}>
          <b style={{ color: '#fff', fontSize: 13 }}>📝 Текст (белый → чёрный)</b>
          <div style={{ fontSize: 11, color: '#666', marginBottom: 4 }}>Когда текст начинает менять цвет. Привязан к голубому.</div>
          <Slider label="Старт проявки" value={textStart} onChange={setTextStart} min={0} max={50} step={1} unit="%" />
        </div>

        {/* LIVE VALUES */}
        <div style={{ backgroundColor: '#0d0d0d', borderRadius: 6, padding: 10, marginBottom: 8, fontFamily: 'monospace', fontSize: 11 }}>
          <div style={{ color: '#666', marginBottom: 4 }}>Текущие значения:</div>
          <div style={{ color: '#84E0F7' }}>Blue right edge: <b>{blueRight.toFixed(1)}%</b></div>
          <div style={{ color: '#FCFCF4' }}>Beige: left={beigeLeft.toFixed(1)}% w={curBeigeWidth.toFixed(1)}%</div>
          <div style={{ color: '#A3A46B' }}>Olive: left={oliveLeft.toFixed(1)}% w={curOliveWidth.toFixed(1)}%</div>
          <div style={{ color: '#aaa' }}>Text reveal: {(100 - textInsetRight).toFixed(1)}%</div>
        </div>

        {/* COPY */}
        <button
          onClick={() => {
            const config = `const WAVE = {
  totalDuration: ${totalDuration},
  wipeDuration: ${wipeDuration},
  returnDuration: ${returnDuration},
  startOffset: ${startOffset},
  easing: '${easingType}',
  easingPower: ${easingPower},
  beige: { startWidth: ${beigeStartWidth}, peakWidth: ${beigePeakWidth}, peakAt: ${beigePeakAt}, shrinkStart: ${beigeShrinkStart} },
  olive: { startWidth: ${oliveStartWidth}, peakWidth: ${olivePeakWidth}, peakAt: ${olivePeakAt}, shrinkStart: ${oliveShrinkStart} },
  textStart: ${textStart},
};`;
            navigator.clipboard.writeText(config);
            alert('Конфигурация скопирована!');
          }}
          style={{
            width: '100%', padding: '10px', backgroundColor: '#84E0F7',
            color: '#000', border: 'none', cursor: 'pointer', fontWeight: 'bold',
            borderRadius: 4, fontSize: 13,
          }}
        >
          📋 Скопировать значения
        </button>
      </div>

      {/* === DEMO === */}
      <div style={{ padding: '40px 0 200px 0', maxWidth: 'calc(100% - 440px)' }}>
        <h2 style={{ padding: '20px 40px 10px', fontSize: 24, color: '#555', fontWeight: 400 }}>
          Тащи таймлайн → блоки привязаны к голубому
        </h2>
        <p style={{ padding: '0 40px 20px', fontSize: 13, color: '#444' }}>
          [ГОЛУБОЙ] → [ОЛИВКОВЫЙ] → [БЕЖЕВЫЙ]. Бежевый и оливковый всегда прижаты к правому краю голубого.
        </p>

        {items.map((item, i) => (
          <div key={i} style={{
            width: '100%', height: '107px', position: 'relative',
            display: 'flex', alignItems: 'center',
            backgroundColor: '#1D1D1F', borderBottom: '1px solid #343435',
            overflow: 'hidden',
          }}>
            {/* Blue */}
            <div style={{
              position: 'absolute', top: 0, left: 0, height: '100%',
              width: `${Math.max(0, blueRight)}%`,
              backgroundColor: '#84E0F7', zIndex: 1,
            }} />
            {/* Olive — attached to blue's right edge */}
            <div style={{
              position: 'absolute', top: 0, height: '100%',
              left: `${oliveLeft}%`, width: `${Math.max(0, curOliveWidth)}%`,
              backgroundColor: '#A3A46B', zIndex: 2,
            }} />
            {/* Beige — attached after olive */}
            <div style={{
              position: 'absolute', top: 0, height: '100%',
              left: `${beigeLeft}%`, width: `${Math.max(0, curBeigeWidth)}%`,
              backgroundColor: '#FCFCF4', zIndex: 3,
            }} />

            {/* Passive text */}
            <div style={{
              position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center',
              padding: '0 80px', width: '100%', height: '100%',
            }}>
              <span style={{
                fontSize: 48, fontWeight: 500, letterSpacing: '-0.05em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap',
              }}>{item.title}</span>
            </div>

            {/* Active text — revealed by clip-path */}
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
              zIndex: 10, clipPath: `inset(0 ${textInsetRight}% 0 0)`,
              pointerEvents: 'none', display: 'flex', alignItems: 'center', padding: '0 80px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                <span style={{ fontSize: 13, color: '#1D1D1F', fontWeight: 500 }}>{item.desc}</span>
                <span style={{
                  fontSize: 48, fontWeight: 500, letterSpacing: '-0.05em',
                  textTransform: 'uppercase', color: '#000', whiteSpace: 'nowrap',
                }}>{item.title}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Visual bar */}
        <div style={{ margin: '30px 40px', padding: 16, backgroundColor: '#1a1a1a', borderRadius: 8 }}>
          <div style={{ fontSize: 11, color: '#666', marginBottom: 8 }}>Визуализация шкалы:</div>
          <div style={{ position: 'relative', height: 30, backgroundColor: '#222', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: `${blueRight}%`, backgroundColor: '#84E0F7', opacity: 0.6 }} />
            <div style={{ position: 'absolute', top: 0, left: `${oliveLeft}%`, height: '100%', width: `${curOliveWidth}%`, backgroundColor: '#A3A46B', opacity: 0.8 }} />
            <div style={{ position: 'absolute', top: 0, left: `${beigeLeft}%`, height: '100%', width: `${curBeigeWidth}%`, backgroundColor: '#FCFCF4', opacity: 0.8 }} />
            {/* shrink start markers */}
            <div style={{ position: 'absolute', top: 0, left: `${beigeShrinkStart}%`, width: 1, height: '100%', backgroundColor: '#FCFCF4', opacity: 0.4 }} />
            <div style={{ position: 'absolute', top: 0, left: `${oliveShrinkStart}%`, width: 1, height: '100%', backgroundColor: '#A3A46B', opacity: 0.4 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: '#555', fontFamily: 'monospace' }}>
            <span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  flex: 1, padding: '6px 4px', fontSize: 11,
  backgroundColor: '#333', color: '#fff', border: '1px solid #555',
  cursor: 'pointer', borderRadius: 4, fontFamily: 'monospace',
};
