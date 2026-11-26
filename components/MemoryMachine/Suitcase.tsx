'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import SuitcaseLatch from './SuitcaseLatch';

/* ─────────────────────────────────────────────────────────────
   SUITCASE — v3 Redesign
   
   CLOSED STATE: Vibrant hero composition on Sunshine Yellow.
   The suitcase is the dominant visual element — bold red Indian
   trunk with brass details, large and central.

   OPEN STATE: A dramatic staged animation:
   Phase 1 — anticipation shake
   Phase 2 — lid swings open (CSS 3D rotateX)
   Phase 3 — stickers burst out in all directions
   Phase 4 — resolved: minimal "open trunk" bar
   ───────────────────────────────────────────────────────────── */

interface SuitcaseProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

/* Curated sticker burst items — a selection of the most vivid assets */
const BURST_STICKERS = [
  { src: '/assets/stickers_v2/chai_glass.png',              alt: 'Chai',          w: 80,  h: 90  },
  { src: '/assets/stickers_v2/cinema_ticket_yellow.png',    alt: 'Ticket',        w: 110, h: 70  },
  { src: '/assets/stickers_v2/marigold_twins.png',          alt: 'Marigold',      w: 90,  h: 80  },
  { src: '/assets/stickers_v2/cassette_meri_playlist.png',  alt: 'Cassette',      w: 105, h: 80  },
  { src: '/assets/stickers_v2/bangles_stack.png',           alt: 'Bangles',       w: 85,  h: 85  },
  { src: '/assets/stickers_v2/auto_rickshaw_green.png',     alt: 'Auto',          w: 100, h: 95  },
  { src: '/assets/stickers_v2/lotus_double_pink.png',       alt: 'Lotus',         w: 80,  h: 80  },
  { src: '/assets/stickers_v2/philips_radio.png',           alt: 'Radio',         w: 90,  h: 95  },
  { src: '/assets/stickers_v2/dil_se_heart.png',            alt: 'Dil Se',        w: 75,  h: 55  },
  { src: '/assets/stickers_v2/good_vibes_only.png',         alt: 'Good Vibes',    w: 100, h: 75  },
  { src: '/assets/stickers_v2/limca_cap.png',               alt: 'Limca',         w: 75,  h: 60  },
  { src: '/assets/stickers_v2/times_of_india.png',          alt: 'TOI',           w: 95,  h: 80  },
  { src: '/assets/stickers_v2/peacock.png',                 alt: 'Peacock',       w: 65,  h: 100 },
  { src: '/assets/stickers_v2/nimbu_mirchi.png',            alt: 'Nimbu Mirchi',  w: 70,  h: 85  },
  { src: '/assets/stickers_v2/sun_face_folk.png',           alt: 'Sun',           w: 80,  h: 80  },
  { src: '/assets/stickers_v2/hibiscus_pink.png',           alt: 'Hibiscus',      w: 75,  h: 95  },
];

/* Each burst element has a unique trajectory */
const BURST_CONFIGS = [
  // tx, ty (final rest offset from center), rotation, scale, delay(ms), duration(ms), settled (stays visible after burst)
  { tx: '-220px, -180px', rot: '-35deg', scale: 1.0, delay: 0,    dur: 700, settled: true,  sx: -160, sy: -130 },
  { tx: '200px, -200px',  rot: '28deg',  scale: 0.9, delay: 60,   dur: 720, settled: true,  sx: 155,  sy: -145 },
  { tx: '-280px, -80px',  rot: '-22deg', scale: 1.1, delay: 30,   dur: 680, settled: true,  sx: -210, sy: -55  },
  { tx: '260px, -90px',   rot: '40deg',  scale: 0.95,delay: 90,   dur: 740, settled: true,  sx: 200,  sy: -65  },
  { tx: '-160px, -240px', rot: '15deg',  scale: 1.0, delay: 45,   dur: 660, settled: true,  sx: -120, sy: -175 },
  { tx: '140px, -250px',  rot: '-18deg', scale: 0.85,delay: 120,  dur: 710, settled: true,  sx: 105,  sy: -185 },
  { tx: '-320px, 60px',   rot: '32deg',  scale: 0.9, delay: 20,   dur: 750, settled: false, sx: -260, sy: 40   },
  { tx: '300px, 80px',    rot: '-28deg', scale: 1.05,delay: 80,   dur: 730, settled: false, sx: 240,  sy: 55   },
  { tx: '0px, -270px',    rot: '10deg',  scale: 1.0, delay: 150,  dur: 650, settled: true,  sx: 0,    sy: -200 },
  { tx: '-100px, -280px', rot: '-45deg', scale: 0.8, delay: 100,  dur: 690, settled: false, sx: -75,  sy: -210 },
  { tx: '120px, -260px',  rot: '50deg',  scale: 0.85,delay: 170,  dur: 720, settled: false, sx: 90,   sy: -195 },
  { tx: '-240px, 100px',  rot: '-12deg', scale: 1.0, delay: 50,   dur: 700, settled: true,  sx: -185, sy: 70   },
  { tx: '220px, 120px',   rot: '22deg',  scale: 0.9, delay: 110,  dur: 740, settled: true,  sx: 170,  sy: 88   },
  { tx: '-350px, -130px', rot: '38deg',  scale: 0.75,delay: 140,  dur: 660, settled: false, sx: -270, sy: -95  },
  { tx: '340px, -150px',  rot: '-42deg', scale: 0.80,delay: 70,   dur: 710, settled: false, sx: 265,  sy: -110 },
  { tx: '60px, -300px',   rot: '5deg',   scale: 1.1, delay: 200,  dur: 680, settled: true,  sx: 45,   sy: -230 },
];

type AnimPhase = 'idle' | 'shaking' | 'opening' | 'burst' | 'done';

export default function Suitcase({ isOpen, onToggle, onOpen }: SuitcaseProps) {
  const [phase, setPhase] = useState<AnimPhase>('idle');
  const [burstVisible, setBurstVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  /* Run animation sequence on first open */
  const runOpenSequence = useCallback(() => {
    if (hasAnimated) return;
    setHasAnimated(true);

    // Phase 1: shake (150ms)
    setPhase('shaking');
    setTimeout(() => {
      // Phase 2: lid opens (600ms)
      setPhase('opening');
      setTimeout(() => {
        // Phase 3: burst
        setPhase('burst');
        setBurstVisible(true);
        setTimeout(() => {
          // Phase 4: done — call the real open handler
          setPhase('done');
          onOpen();
        }, 900);
      }, 550);
    }, 200);
  }, [hasAnimated, onOpen]);

  /* When isOpen changes to true from outside (e.g. nav) without animation */
  useEffect(() => {
    if (isOpen && !hasAnimated) {
      setHasAnimated(true);
      setPhase('done');
      setBurstVisible(true);
    }
    if (!isOpen) {
      setPhase('idle');
      setBurstVisible(false);
      setHasAnimated(false);
    }
  }, [isOpen, hasAnimated]);

  /* ── OPEN STATE: minimal trunk bar at top ── */
  if (isOpen && phase === 'done') {
    return (
      <div className="relative w-full max-w-5xl mx-auto mb-4 select-none">
        <div
          className="relative w-full rounded-xl border-[3px] border-[#242039] p-3 px-6 flex flex-wrap items-center justify-between gap-4"
          style={{ background: 'linear-gradient(90deg, #243B7A 0%, #168B78 100%)' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#FFDF4D] border border-[#242039] shadow-sm animate-pulse" />
            <span className="font-bebas tracking-widest text-[#FFDF4D] text-sm">TRUNK OPEN • संदूक खुला है</span>
            <span className="font-typewriter text-xs text-[#FFF8E9]/70 hidden sm:inline">
              REG. NO. 1984/DEL • SINDH TRUNK FACTORY
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-kalam text-xs text-[#FFF8E9] hidden md:inline">
              "यादों का पिटारा सामने खुला है"
            </span>
            <button
              onClick={onToggle}
              className="px-3 py-1 bg-[#242039] hover:bg-[#E83E8C] text-[#FFDF4D] border border-[#FFDF4D] rounded font-bebas text-xs tracking-wider transition-all"
            >
              🔒 CLOSE TRUNK (बंद करो)
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ── CLOSED / ANIMATING STATE ── */
  const isShaking = phase === 'shaking';
  const isOpening = phase === 'opening' || phase === 'burst';

  return (
    <div className="relative w-full max-w-4xl mx-auto py-4 select-none flex flex-col items-center">

      {/* ── BURST LAYER — stickers flying out ── */}
      {burstVisible && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible"
          style={{ zIndex: 40 }}
        >
          {BURST_STICKERS.map((stk, i) => {
            const cfg = BURST_CONFIGS[i % BURST_CONFIGS.length];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  '--burst-tx': `translate(${cfg.tx})`,
                  '--burst-rot': cfg.rot,
                  '--burst-scale': cfg.scale,
                  '--settle-x': `${cfg.sx}px`,
                  '--settle-y': `${cfg.sy}px`,
                  '--settle-mx': `${cfg.sx * 1.3}px`,
                  '--settle-my': `${cfg.sy * 1.3}px`,
                  animation: cfg.settled
                    ? `burst-settle ${cfg.dur}ms cubic-bezier(0.34,1.2,0.64,1) ${cfg.delay}ms forwards`
                    : `burst-fly ${cfg.dur}ms cubic-bezier(0.22,1,0.36,1) ${cfg.delay}ms forwards`,
                  opacity: 0,
                  zIndex: 40 + i,
                } as React.CSSProperties}
              >
                <Image
                  src={stk.src}
                  alt={stk.alt}
                  width={stk.w}
                  height={stk.h}
                  className="object-contain"
                  style={{
                    filter: 'drop-shadow(0 4px 12px rgba(36,32,57,0.35)) drop-shadow(0 0 4px #fff)',
                  }}
                  unoptimized
                />
              </div>
            );
          })}
        </div>
      )}

      {/* ── SUITCASE BODY ── */}
      <div
        className="relative w-full flex flex-col items-center"
        style={{
          animation: isShaking
            ? 'suitcase-shake 0.22s ease-in-out 3'
            : undefined,
        }}
      >
        {/* Scattered preview stickers around the closed trunk */}
        <div className="hidden sm:block absolute -top-6 left-4 z-10" style={{ transform: 'rotate(8deg)' }}>
          <Image src="/assets/stickers_v2/air_india_ticket.png" alt="Air India" width={105} height={72} className="object-contain" style={{ filter: 'drop-shadow(0 3px 8px rgba(36,32,57,0.25))' }} unoptimized />
        </div>
        <div className="hidden sm:block absolute -top-4 right-6 z-10" style={{ transform: 'rotate(-10deg)' }}>
          <Image src="/assets/stickers_v2/marigold_twins.png" alt="Marigold" width={88} height={88} className="object-contain" style={{ filter: 'drop-shadow(0 3px 8px rgba(36,32,57,0.25))' }} unoptimized />
        </div>

        {/* ── SUITCASE LID (animates open) ── */}
        <div
          className="relative w-full max-w-3xl z-30"
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            animation: isOpening
              ? 'lid-open 0.6s cubic-bezier(0.34,1.1,0.64,1) forwards'
              : undefined,
          }}
        >
          {/* Lid face */}
          <div
            className="relative rounded-t-2xl border-[4px] border-b-[2px] border-[#242039]"
            style={{
              background: 'linear-gradient(160deg, #c0242e 0%, #8a141c 60%, #6b0f15 100%)',
              minHeight: '80px',
            }}
          >
            {/* Brass corner top-left */}
            <div className="absolute -top-1 -left-1 w-10 h-10 border-t-[4px] border-l-[4px] border-[#FFDF4D] rounded-tl-xl pointer-events-none z-20 flex items-start justify-start p-1">
              <div className="w-2 h-2 rounded-full bg-[#FFDF4D] border border-[#594008]" />
            </div>
            {/* Brass corner top-right */}
            <div className="absolute -top-1 -right-1 w-10 h-10 border-t-[4px] border-r-[4px] border-[#FFDF4D] rounded-tr-xl pointer-events-none z-20 flex items-start justify-end p-1">
              <div className="w-2 h-2 rounded-full bg-[#FFDF4D] border border-[#594008]" />
            </div>

            {/* Travel stickers plastered on lid */}
            <div className="absolute top-3 left-8 pointer-events-none" style={{ transform: 'rotate(-6deg)' }}>
              <Image src="/assets/stickers_v2/chai_hindi_badge.png" alt="Chai" width={72} height={72} className="object-contain" unoptimized />
            </div>
            <div className="absolute top-3 right-8 pointer-events-none hidden sm:block" style={{ transform: 'rotate(7deg)' }}>
              <Image src="/assets/stickers_v2/good_vibes_only.png" alt="Good Vibes" width={72} height={55} className="object-contain" unoptimized />
            </div>

            {/* Lid leather strap */}
            <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-6 bg-[#3d2314] border-x-2 border-[#201007] z-20 pointer-events-none flex flex-col justify-around items-center py-2">
              <div className="w-5 h-3 border-2 border-[#FFDF4D] rounded-sm bg-[#5c371f]" />
              <div className="w-5 h-3 border-2 border-[#FFDF4D] rounded-sm bg-[#5c371f]" />
            </div>
          </div>
        </div>

        {/* ── SUITCASE BODY (stays put) ── */}
        <div
          className="relative w-full max-w-3xl z-20 rounded-b-2xl border-[4px] border-t-[2px] border-[#242039]"
          style={{
            background: 'radial-gradient(ellipse at 40% 30%, #c0242e 0%, #751218 100%)',
          }}
        >
          {/* Brass corner bottom-left */}
          <div className="absolute -bottom-1 -left-1 w-10 h-10 border-b-[4px] border-l-[4px] border-[#FFDF4D] rounded-bl-xl pointer-events-none z-30 flex items-end justify-start p-1">
            <div className="w-2 h-2 rounded-full bg-[#FFDF4D] border border-[#594008]" />
          </div>
          {/* Brass corner bottom-right */}
          <div className="absolute -bottom-1 -right-1 w-10 h-10 border-b-[4px] border-r-[4px] border-[#FFDF4D] rounded-br-xl pointer-events-none z-30 flex items-end justify-end p-1">
            <div className="w-2 h-2 rounded-full bg-[#FFDF4D] border border-[#594008]" />
          </div>

          {/* Body leather straps */}
          <div className="absolute left-1/4 top-0 bottom-0 w-6 bg-[#3d2314] border-x-2 border-[#201007] z-20 flex flex-col justify-between items-center py-2 pointer-events-none">
            <div className="w-5 h-3 border-2 border-[#FFDF4D] rounded-sm bg-[#5c371f]" />
            <div className="w-5 h-3 border-2 border-[#FFDF4D] rounded-sm bg-[#5c371f]" />
          </div>
          <div className="absolute right-1/4 top-0 bottom-0 w-6 bg-[#3d2314] border-x-2 border-[#201007] z-20 flex flex-col justify-between items-center py-2 pointer-events-none">
            <div className="w-5 h-3 border-2 border-[#FFDF4D] rounded-sm bg-[#5c371f]" />
            <div className="w-5 h-3 border-2 border-[#FFDF4D] rounded-sm bg-[#5c371f]" />
          </div>

          {/* ── CENTER HERO LABEL ── */}
          <div className="relative z-30 flex flex-col items-center justify-center px-4 py-8 md:py-12">

            {/* Title card */}
            <div
              className="relative bg-[#FFF8E9] border-[3px] border-[#242039] p-5 sm:p-7 rounded-2xl max-w-sm sm:max-w-md w-full text-center"
              style={{ boxShadow: '0 6px 32px rgba(36,32,57,0.22), 0 2px 8px rgba(36,32,57,0.12)' }}
            >
              {/* Tape strip holding card down */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 rounded-sm"
                style={{
                  background: 'rgba(255,223,77,0.75)',
                  backdropFilter: 'blur(1px)',
                  border: '1px dashed rgba(36,32,57,0.3)',
                  boxShadow: '0 1px 4px rgba(36,32,57,0.12)',
                  transform: 'translateX(-50%) rotate(-1deg)',
                }}
              />

              {/* Archive tag */}
              <div className="flex items-center justify-center gap-2 mb-2">
                <span
                  className="inline-block px-2 py-0.5 font-bebas text-xs tracking-widest border-2 rounded"
                  style={{ borderColor: '#243B7A', color: '#243B7A' }}
                >
                  SPECIMEN #004
                </span>
                <span
                  className="inline-block px-2 py-0.5 font-bebas text-xs tracking-widest border-2 rounded"
                  style={{ borderColor: '#E83E8C', color: '#E83E8C' }}
                >
                  DO NOT LOSE
                </span>
              </div>

              {/* Main title */}
              <h1
                className="font-bebas tracking-wider leading-none mt-1"
                style={{ fontSize: 'clamp(2rem, 7vw, 3.5rem)', color: '#243B7A' }}
              >
                DESI MEMORY
                <br />
                <span style={{ color: '#E83E8C' }}>MACHINE™</span>
              </h1>

              {/* Tagline */}
              <p className="font-kalam text-sm text-[#242039] mt-2 font-bold">
                "A machine for remembering things."
              </p>
              <p className="font-typewriter text-[9px] text-[#242039]/70 mt-1 px-2 leading-relaxed">
                INSIDE: 90s CASSETTES • CUTTING CHAI • CINEMA TICKETS • DADI'S BANGLES
              </p>

              {/* CTA Button */}
              <div className="mt-5 flex flex-col items-center">
                <button
                  onClick={phase === 'idle' ? runOpenSequence : undefined}
                  disabled={phase !== 'idle'}
                  className="btn-pop group relative px-7 py-3 text-[#FFF8E9] border-[3px] border-[#242039] rounded-xl font-bebas text-xl md:text-2xl tracking-widest flex items-center gap-3 cursor-pointer disabled:opacity-70"
                  style={{
                    background: 'linear-gradient(135deg, #E83E8C 0%, #FF762F 100%)',
                    boxShadow: '0 4px 0 #242039, 0 6px 20px rgba(232,62,140,0.35)',
                  }}
                >
                  <span className="text-xl group-hover:rotate-12 transition-transform">🔑</span>
                  <span>OPEN THE MEMORY MACHINE</span>
                  <span className="text-xl group-hover:-rotate-12 transition-transform">✨</span>
                </button>
                <span className="font-kalam text-xs mt-2 font-bold" style={{ color: '#243B7A' }}>
                  सन्दूक खोलो और यादों की दुनिया में चलो
                </span>
              </div>
            </div>
          </div>

          {/* Lower latch bar */}
          <div
            className="relative w-full border-t-[3px] border-[#FFDF4D]/40 py-3 px-6 flex items-center justify-between rounded-b-xl"
            style={{ background: '#1a0608' }}
          >
            <SuitcaseLatch isOpen={isOpen} onToggle={onToggle} />

            {/* Leather handle */}
            <div className="relative flex flex-col items-center">
              <div className="flex items-center gap-10 -mb-1.5 z-10">
                <div className="w-4 h-5 rounded-t border border-[#242039]"
                  style={{ background: 'linear-gradient(to bottom, #FFDF4D, #7d560c)' }} />
                <div className="w-4 h-5 rounded-t border border-[#242039]"
                  style={{ background: 'linear-gradient(to bottom, #FFDF4D, #7d560c)' }} />
              </div>
              <div className="w-28 h-5 rounded-full border-2 border-[#242039] flex items-center justify-center"
                style={{ background: '#42210e' }}>
                <div className="w-24 h-px border-t border-dashed border-[#FFDF4D]/40" />
              </div>
            </div>

            <SuitcaseLatch isOpen={isOpen} onToggle={onToggle} />
          </div>
        </div>

        {/* Preview stickers below suitcase */}
        <div className="flex flex-wrap items-end justify-center gap-6 mt-8">
          {[
            { src: '/assets/stickers_v2/chai_glass.png',            alt: 'Chai',        label: 'गरम चाय',    rot: '-6deg',  w: 72, h: 80 },
            { src: '/assets/stickers_v2/cinema_ticket_yellow.png',  alt: 'Ticket',      label: 'ADMIT ONE',  rot: '4deg',   w: 100, h: 60 },
            { src: '/assets/stickers_v2/times_of_india.png',        alt: 'Times',       label: 'OCT 1989',   rot: '-3deg',  w: 88, h: 72 },
            { src: '/assets/stickers_v2/elephant_red_stamp.png',    alt: 'Stamp',       label: 'DAK GHAR',   rot: '7deg',   w: 72, h: 72 },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center" style={{ transform: `rotate(${item.rot})` }}>
              <Image
                src={item.src} alt={item.alt} width={item.w} height={item.h}
                className="object-contain"
                style={{ filter: 'drop-shadow(0 4px 10px rgba(36,32,57,0.22)) drop-shadow(0 0 3px #fff)' }}
                unoptimized
              />
              <span className="font-kalam text-[10px] font-bold mt-1" style={{ color: '#243B7A' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
