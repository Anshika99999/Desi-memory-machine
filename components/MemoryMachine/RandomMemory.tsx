'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Memory, MEMORIES } from '@/data/memories';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';

interface RandomMemoryProps {
  onSelectMemory: (memory: Memory) => void;
  onClose?: () => void;
}

export default function RandomMemory({
  onSelectMemory,
  onClose,
}: RandomMemoryProps) {
  const [isPulling, setIsPulling] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const pullLever = () => {
    if (isPulling) return;
    setIsPulling(true);
    sound.playLever();

    // Rattle through random memories
    let count = 0;
    const interval = setInterval(() => {
      sound.playPaper();
      const rand = MEMORIES[Math.floor(Math.random() * MEMORIES.length)];
      setSelectedMemory(rand);
      count++;
      if (count > 9) {
        clearInterval(interval);
        const finalMemory = MEMORIES[Math.floor(Math.random() * MEMORIES.length)];
        setSelectedMemory(finalMemory);
        setIsPulling(false);
        sound.playStamp();
      }
    }, 110);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto mt-10 mb-14 p-6 md:p-10 bg-[#faf7ee] border-4 border-[#171512] rounded-2xl shadow-paper-heavy text-center select-none">
      {/* Top Banner */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-[#171512]/30 mb-6">
        <RubberStamp text="RANDOM SPECIMEN SELECTOR" color="sindoor" size="sm" rotation={-3} />
        <span className="font-typewriter text-xs text-[#171512]/70 uppercase">
          KISMET KA PANNA • PULL TO SPIN
        </span>
        {onClose && (
          <button
            onClick={() => {
              sound.playLatch();
              onClose();
            }}
            className="px-3 py-1 font-bebas text-sm bg-[#171512] text-[#faf7ee] rounded hover:bg-[#a51d25] transition-colors"
          >
            ✕ BAND KARO
          </button>
        )}
      </div>

      <h2 className="font-bebas text-3xl md:text-5xl text-[#a51d25] tracking-wider leading-none">
        LET’S SEE WHAT THE MACHINE REMEMBERS
      </h2>
      <p className="font-kalam text-sm md:text-base text-[#171512] mt-1 font-bold">
        Pull the brass crank and watch the past tumble out of the trunk.
      </p>

      {/* The Physical Lever / Crank Box */}
      <div className="my-8 flex flex-col md:flex-row items-center justify-center gap-8">
        {/* Brass Lever Station */}
        <div className="flex flex-col items-center">
          <button
            onClick={pullLever}
            disabled={isPulling}
            className={`group relative flex flex-col items-center cursor-pointer transition-transform ${
              isPulling ? 'translate-y-6 scale-95' : 'hover:-translate-y-1'
            }`}
          >
            {/* Red Knob */}
            <div className="w-12 h-12 rounded-full bg-[#d52c32] border-3 border-[#171512] shadow-paper flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
              🔴
            </div>
            {/* Brass Shaft */}
            <div className="w-3.5 h-16 bg-gradient-to-r from-[#cf9b33] via-[#f4c542] to-[#8d6216] border-x-2 border-[#171512] shadow-inner" />
            {/* Base Mount */}
            <div className="w-20 h-6 bg-[#3d2703] border-2 border-[#171512] rounded-b-md shadow-md flex items-center justify-center">
              <span className="font-bebas text-[10px] text-[#f4c542] tracking-widest">
                PULL
              </span>
            </div>
          </button>

          <span className="font-bebas text-xs tracking-wider text-[#171512] mt-3">
            {isPulling ? 'SHAKING MEMORIES...' : 'PULL TO DRAW'}
          </span>
        </div>

        {/* The Resulting Ejected Memory Card / Ticket */}
        <div className="flex-1 max-w-sm w-full">
          {selectedMemory ? (
            <div
              className={`relative bg-[#f5e5c2] border-3 border-[#171512] p-4 rounded-lg shadow-paper transition-all duration-300 ${
                isPulling ? 'blur-[1px] scale-95 rotate-2' : 'scale-100 -rotate-1 animate-bounce-short'
              }`}
            >
              <TapeScrap className="-top-3 left-6" width="w-20" height="h-5" angle={-5} />

              <div className="flex items-center justify-between pb-2 border-b border-dashed border-[#171512]/30 mb-2">
                <span className="font-typewriter text-xs font-bold text-[#a51d25]">
                  {selectedMemory.archiveNumber}
                </span>
                <RubberStamp text={selectedMemory.category} color="peacock" size="sm" rotation={-4} />
              </div>

              <div className="relative w-full h-32 flex items-center justify-center p-2 bg-[#faf7ee] rounded border border-[#171512]/20 my-2">
                <Image
                  src={selectedMemory.image}
                  alt={selectedMemory.title}
                  width={110}
                  height={110}
                  className="object-contain drop-shadow-md pointer-events-none"
                  unoptimized
                />
              </div>

              <h3 className="font-rozha text-xl text-[#171512] line-clamp-1">
                {selectedMemory.title}
              </h3>
              <p className="font-kalam text-xs text-[#d52c32] font-bold line-clamp-1">
                {selectedMemory.quote}
              </p>

              <button
                onClick={() => onSelectMemory(selectedMemory)}
                disabled={isPulling}
                className="mt-4 w-full py-2 bg-[#a51d25] hover:bg-[#d52c32] text-[#faf7ee] border-2 border-[#171512] rounded font-bebas text-base tracking-wider shadow-sm transition-all"
              >
                OPEN THIS MEMORY ({selectedMemory.era}) →
              </button>
            </div>
          ) : (
            <div className="h-64 border-3 border-dashed border-[#171512]/30 rounded-lg flex flex-col items-center justify-center p-6 bg-[#faf7ee]">
              <span className="text-4xl mb-2">📜</span>
              <p className="font-kalam text-base text-[#171512] font-bold">
                Pull the red lever to eject a random memory ticket.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
