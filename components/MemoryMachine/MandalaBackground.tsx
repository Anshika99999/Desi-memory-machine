'use client';

import React from 'react';

/* ─────────────────────────────────────────────────────────────
   MANDALA BACKGROUND
   Pure SVG Indian-inspired mandalas rotating as a fixed layer.
   Uses the new vibrant palette: Rani Pink, Deep Blue, Peacock,
   Leaf Green, Orange. Asymmetrically placed around the page to
   frame the hero suitcase without competing with it.
   ───────────────────────────────────────────────────────────── */

interface MandalaProps {
  size: number;
  primaryColor: string;
  accentColor: string;
  tertiaryColor?: string;
  speed: number;
  direction?: 'cw' | 'ccw';
  opacity?: number;
  style?: React.CSSProperties;
  petalCount?: number;
}

function Mandala({
  size,
  primaryColor,
  accentColor,
  tertiaryColor,
  speed,
  direction = 'cw',
  opacity = 0.2,
  style,
  petalCount = 12,
}: MandalaProps) {
  const R = size / 2;
  const cx = R;
  const cy = R;
  const tc = tertiaryColor || accentColor;

  const round4 = (n: number) => Math.round(n * 10000) / 10000;

  const pt = (angle: number, r: number) => ({
    x: round4(cx + r * Math.cos((angle * Math.PI) / 180)),
    y: round4(cy + r * Math.sin((angle * Math.PI) / 180)),
  });

  // Rounded teardrop lotus petal
  const lotusPetal = (angle: number, innerR: number, outerR: number, width: number) => {
    const tip = pt(angle, outerR);
    const base1 = pt(angle - width / 2, innerR);
    const base2 = pt(angle + width / 2, innerR);
    const ctrl1 = pt(angle - width / 4, (innerR + outerR) * 0.58);
    const ctrl2 = pt(angle + width / 4, (innerR + outerR) * 0.58);
    return `M ${base1.x} ${base1.y} Q ${ctrl1.x} ${ctrl1.y} ${tip.x} ${tip.y} Q ${ctrl2.x} ${ctrl2.y} ${base2.x} ${base2.y} Z`;
  };

  // Star-tip at a given angle
  const starTip = (angle: number, r: number, tipLen: number, halfW: number) => {
    const tip = pt(angle, r + tipLen);
    const lft = pt(angle - 90, r);
    const rgt = pt(angle + 90, r);
    const bl  = pt(angle - halfW, r - tipLen * 0.15);
    const br  = pt(angle + halfW, r - tipLen * 0.15);
    return `M ${bl.x} ${bl.y} L ${lft.x} ${lft.y} L ${tip.x} ${tip.y} L ${rgt.x} ${rgt.y} L ${br.x} ${br.y} Z`;
  };

  // Rangoli diamond
  const rangDiamond = (angle: number, r: number, len: number) => {
    const center = pt(angle, r);
    const c2 = pt(angle, r);
    const dx = round4(pt(angle, r + len).x - c2.x);
    const dy = round4(pt(angle, r + len).y - c2.y);
    const lx = round4(pt(angle + 90, r + len * 0.35).x - c2.x);
    const ly = round4(pt(angle + 90, r + len * 0.35).y - c2.y);
    return `M ${round4(center.x + dx)} ${round4(center.y + dy)}
            L ${round4(center.x + lx)} ${round4(center.y + ly)}
            L ${round4(center.x - dx)} ${round4(center.y - dy)}
            L ${round4(center.x - lx)} ${round4(center.y - ly)} Z`;
  };

  const INNER_PC = Math.round(petalCount * 0.67);
  const DOT_COUNT = petalCount * 2;
  const STAR_COUNT = petalCount;

  const outerPetals = Array.from({ length: petalCount }, (_, i) =>
    lotusPetal((360 / petalCount) * i - 90, R * 0.32, R * 0.74, 20)
  );
  const innerPetals = Array.from({ length: INNER_PC }, (_, i) =>
    lotusPetal((360 / INNER_PC) * i - 90, R * 0.14, R * 0.38, 26)
  );
  const stars = Array.from({ length: STAR_COUNT }, (_, i) =>
    starTip((360 / STAR_COUNT) * i - 90, R * 0.53, R * 0.09, 8)
  );
  const diamonds = Array.from({ length: 8 }, (_, i) =>
    rangDiamond((360 / 8) * i - 90, R * 0.68, R * 0.07)
  );

  const outerDots = Array.from({ length: DOT_COUNT }, (_, i) => {
    const p = pt((360 / DOT_COUNT) * i - 90, R * 0.90);
    return <circle key={i} cx={p.x} cy={p.y} r={R * 0.018} fill={accentColor} />;
  });
  const midDots = Array.from({ length: DOT_COUNT }, (_, i) => {
    const p = pt((360 / DOT_COUNT) * i - 90, R * 0.50);
    return <circle key={i} cx={p.x} cy={p.y} r={R * 0.014} fill={tc} />;
  });

  const animStyle: React.CSSProperties = {
    animation: `mandala-spin-${direction} ${speed}s linear infinite`,
    ...style,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={animStyle}
      aria-hidden="true"
    >
      <g opacity={opacity}>
        {/* Outermost ring */}
        <circle cx={cx} cy={cy} r={R * 0.96} fill="none" stroke={primaryColor} strokeWidth={R * 0.010} />
        <circle cx={cx} cy={cy} r={R * 0.90} fill="none" stroke={accentColor}  strokeWidth={R * 0.005}
          strokeDasharray={`${R * 0.045} ${R * 0.022}`} />

        {/* Outer dot ring */}
        {outerDots}

        {/* Rangoli diamonds */}
        {diamonds.map((d, i) => (
          <path key={i} d={d}
            fill={i % 2 === 0 ? tc : accentColor}
            fillOpacity={0.75}
            stroke={primaryColor} strokeWidth={R * 0.007} />
        ))}

        {/* Main outer lotus petals */}
        {outerPetals.map((d, i) => (
          <path key={i} d={d}
            fill={i % 3 === 0 ? primaryColor : i % 3 === 1 ? accentColor : tc}
            stroke={primaryColor}
            strokeWidth={R * 0.013}
            fillOpacity={0.55}
          />
        ))}

        {/* Star ring */}
        {stars.map((d, i) => (
          <path key={i} d={d}
            fill={i % 2 === 0 ? accentColor : primaryColor}
            fillOpacity={0.80} />
        ))}

        {/* Mid rings */}
        <circle cx={cx} cy={cy} r={R * 0.50} fill="none" stroke={primaryColor} strokeWidth={R * 0.012} />
        <circle cx={cx} cy={cy} r={R * 0.44} fill="none" stroke={accentColor}  strokeWidth={R * 0.006} />

        {/* Mid dot ring */}
        {midDots}

        {/* Inner lotus petals */}
        {innerPetals.map((d, i) => (
          <path key={i} d={d}
            fill={i % 2 === 0 ? accentColor : tc}
            stroke={primaryColor}
            strokeWidth={R * 0.010}
            fillOpacity={0.70}
          />
        ))}

        {/* Inner rings */}
        <circle cx={cx} cy={cy} r={R * 0.27} fill="none" stroke={primaryColor} strokeWidth={R * 0.010} />
        <circle cx={cx} cy={cy} r={R * 0.19} fill="none" stroke={tc}           strokeWidth={R * 0.007}
          strokeDasharray={`${R * 0.03} ${R * 0.015}`} />

        {/* Center bloom */}
        <circle cx={cx} cy={cy} r={R * 0.12} fill={primaryColor} fillOpacity={0.55} />
        <circle cx={cx} cy={cy} r={R * 0.07} fill={accentColor}  fillOpacity={0.85} />
        <circle cx={cx} cy={cy} r={R * 0.03} fill={tc}           fillOpacity={1.00} />
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Layout: 7 mandalas, asymmetric composition framing the hero.
   New vibrant color pairs from the Indian pop-art palette.
   ───────────────────────────────────────────────────────────── */
const MANDALAS = [
  // Top-left: large Rani Pink anchor — partially cropped
  {
    size: 560, petalCount: 12,
    primaryColor: '#E83E8C', accentColor: '#FF762F', tertiaryColor: '#FFDF4D',
    speed: 65, direction: 'cw' as const, opacity: 0.18,
    style: { position: 'fixed' as const, top: '-180px', left: '-175px' },
  },
  // Top-right: Deep Blue — partially cropped
  {
    size: 400, petalCount: 10,
    primaryColor: '#243B7A', accentColor: '#168B78', tertiaryColor: '#E83E8C',
    speed: 85, direction: 'ccw' as const, opacity: 0.16,
    style: { position: 'fixed' as const, top: '-100px', right: '-120px' },
  },
  // Bottom-left: Peacock Green
  {
    size: 360, petalCount: 8,
    primaryColor: '#168B78', accentColor: '#8BCF63', tertiaryColor: '#FF762F',
    speed: 95, direction: 'cw' as const, opacity: 0.15,
    style: { position: 'fixed' as const, bottom: '-110px', left: '-90px' },
  },
  // Bottom-right: Rani Pink + Leaf Green
  {
    size: 480, petalCount: 16,
    primaryColor: '#E83E8C', accentColor: '#8BCF63', tertiaryColor: '#243B7A',
    speed: 78, direction: 'ccw' as const, opacity: 0.14,
    style: { position: 'fixed' as const, bottom: '-150px', right: '-140px' },
  },
  // Mid-left small floater: Orange
  {
    size: 210, petalCount: 8,
    primaryColor: '#FF762F', accentColor: '#E83E8C', tertiaryColor: '#243B7A',
    speed: 48, direction: 'ccw' as const, opacity: 0.13,
    style: { position: 'fixed' as const, top: '36%', left: '-55px' },
  },
  // Mid-right small floater: Peacock
  {
    size: 230, petalCount: 10,
    primaryColor: '#168B78', accentColor: '#243B7A', tertiaryColor: '#E83E8C',
    speed: 58, direction: 'cw' as const, opacity: 0.13,
    style: { position: 'fixed' as const, top: '42%', right: '-65px' },
  },
  // Center large ghost — very faint, entire page backdrop
  {
    size: 720, petalCount: 16,
    primaryColor: '#243B7A', accentColor: '#E83E8C', tertiaryColor: '#168B78',
    speed: 140, direction: 'cw' as const, opacity: 0.06,
    style: {
      position: 'fixed' as const,
      top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
    },
  },
];

export default function MandalaBackground() {
  return (
    <>
      <style>{`
        @keyframes mandala-spin-cw  { from { transform: rotate(0deg);    } to { transform: rotate(360deg);  } }
        @keyframes mandala-spin-ccw { from { transform: rotate(0deg);    } to { transform: rotate(-360deg); } }
        @media (prefers-reduced-motion: reduce) {
          [data-mandala] { animation: none !important; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}
      >
        {MANDALAS.map((m, i) => (
          <div key={i} style={{ ...m.style, zIndex: 0 }} data-mandala="">
            <Mandala
              size={m.size}
              primaryColor={m.primaryColor}
              accentColor={m.accentColor}
              tertiaryColor={m.tertiaryColor}
              speed={m.speed}
              direction={m.direction}
              opacity={m.opacity}
              petalCount={m.petalCount}
            />
          </div>
        ))}
      </div>
    </>
  );
}
