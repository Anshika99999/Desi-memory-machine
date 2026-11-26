'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { sound } from '@/lib/soundEngine';

interface ChaosModeProps {
  isActive: boolean;
  onDeactivate: () => void;
}

export default function ChaosMode({
  isActive,
  onDeactivate,
}: ChaosModeProps) {
  const [rickshawX, setRickshawX] = useState(-300);

  useEffect(() => {
    if (!isActive) return;

    sound.playChaos();

    // Shoot marigold flower confetti
    const shootConfetti = () => {
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f29b24', '#d52c32', '#f4c542', '#477044', '#faf7ee'],
      });
    };

    shootConfetti();
    const timer1 = setTimeout(shootConfetti, 1200);
    const timer2 = setTimeout(shootConfetti, 2400);

    // Auto rickshaw drive across screen
    let currentX = -300;
    const driveInterval = setInterval(() => {
      currentX += 16;
      setRickshawX(currentX);
      if (currentX > window.innerWidth + 350) {
        clearInterval(driveInterval);
      }
    }, 25);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearInterval(driveInterval);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden select-none">
      {/* Calm Down Floating Control Bar (Clickable!) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 pointer-events-auto z-[120]">
        <button
          onClick={() => {
            sound.playLatch();
            onDeactivate();
          }}
          className="px-6 py-3 bg-[#faf7ee] hover:bg-[#eeece5] text-[#171512] border-4 border-[#171512] rounded-full font-bebas text-xl md:text-2xl tracking-widest shadow-paper-heavy hover:scale-105 active:scale-95 transition-all flex items-center gap-3 cursor-pointer"
        >
          <span className="text-2xl animate-spin">🌀</span>
          <span>CALM DOWN / शान्ति शान्ति</span>
          <span className="text-2xl">🧘</span>
        </button>
      </div>

      {/* Zooming Auto Rickshaw */}
      <div
        className="absolute bottom-16 pointer-events-none z-[110]"
        style={{
          left: `${rickshawX}px`,
          transform: 'scaleX(-1)', // Heading right
        }}
      >
        <div className="relative w-44 h-44 drop-shadow-2xl">
          <Image
            src="/assets/stickers_v2/auto_rickshaw_green.png"
            alt="Zooming Auto Rickshaw"
            width={180}
            height={180}
            className="object-contain"
            unoptimized
          />
          {/* Exhaust Smoke */}
          <div className="absolute bottom-2 -left-6 flex gap-1 animate-pulse">
            <span className="text-xl opacity-60">💨</span>
          </div>
        </div>
      </div>

      {/* Floating Animated Stickers Across the Screen */}
      <div className="absolute top-12 left-10 animate-bounce duration-700">
        <Image
          src="/assets/stickers_v2/marigold_twins.png"
          alt="Floating Marigold"
          width={90}
          height={90}
          className="object-contain drop-shadow-lg rotate-12"
          unoptimized
        />
      </div>

      <div className="absolute top-28 right-16 animate-bounce duration-1000">
        <Image
          src="/assets/stickers_v2/bangles_stack.png"
          alt="Floating Bangles"
          width={95}
          height={95}
          className="object-contain drop-shadow-lg -rotate-12"
          unoptimized
        />
      </div>

      <div className="absolute bottom-32 left-1/4 animate-bounce duration-500">
        <Image
          src="/assets/stickers_v2/dil_se_heart.png"
          alt="Floating Dil Se"
          width={80}
          height={80}
          className="object-contain drop-shadow-lg rotate-6"
          unoptimized
        />
      </div>

      <div className="absolute top-1/3 right-1/4 animate-bounce duration-800">
        <Image
          src="/assets/stickers_v2/chai_hindi_badge.png"
          alt="Floating Chai"
          width={90}
          height={90}
          className="object-contain drop-shadow-lg -rotate-6"
          unoptimized
        />
      </div>

      <div className="absolute bottom-40 right-10 animate-pulse duration-700">
        <Image
          src="/assets/stickers_v2/horn_please_truck.png"
          alt="Floating Truck"
          width={110}
          height={110}
          className="object-contain drop-shadow-xl rotate-4"
          unoptimized
        />
      </div>
    </div>
  );
}
