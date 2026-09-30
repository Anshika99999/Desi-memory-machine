'use client';

import React from 'react';
import Image from 'next/image';
import { sound } from '@/lib/soundEngine';
import { Memory } from '@/data/memories';
import TapeScrap from './TapeScrap';

interface MemoryObjectProps {
  memory: Memory;
  onSelect: (memory: Memory) => void;
  className?: string;
  size?: number;
  rotation?: number;
  pinned?: boolean;
}

export default function MemoryObject({
  memory,
  onSelect,
  className = '',
  size = 140,
  rotation = 0,
  pinned = true,
}: MemoryObjectProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    switch (memory.audioAmbiance) {
      case 'radio':
        sound.playRadio();
        break;
      case 'cassette':
        sound.playCassette();
        break;
      case 'chai':
        sound.playChai();
        break;
      case 'horn':
        sound.playHorn();
        break;
      case 'bangles':
        sound.playBangles();
        break;
      case 'ticket':
        sound.playPaper();
        break;
      case 'stamp':
        sound.playStamp();
        break;
      default:
        sound.playPaper();
    }
    onSelect(memory);
  };

  const handleMouseEnter = () => {
    sound.playPaper();
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      role="button"
      tabIndex={0}
      aria-label={`Open Memory: ${memory.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
      className={`group relative inline-flex flex-col items-center cursor-pointer select-none transition-all duration-200 hover:-translate-y-2 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f29b24] ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      {/* Decorative Tape Strip holding object */}
      {pinned && (
        <TapeScrap
          className="-top-2 left-1/2 -translate-x-1/2 group-hover:rotate-6 transition-transform"
          width="w-14"
          height="h-4"
          angle={-4}
        />
      )}

      {/* The Physical Object / Die-cut Sticker */}
      <div className="relative p-2 transition-all duration-200 shadow-sticker group-hover:shadow-sticker-hover">
        <Image
          src={memory.image}
          alt={memory.title}
          width={size}
          height={size}
          className="object-contain drop-shadow-md group-hover:rotate-1 transition-transform pointer-events-none"
          unoptimized
        />

        {/* Small Era/Archive Tag attached to object */}
        <div className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-[#faf7ee] border border-[#171512] rounded text-[9px] font-typewriter text-[#171512] shadow-sm whitespace-nowrap">
          {memory.era}
        </div>
      </div>

      {/* Handwritten Label underneath */}
      <div className="mt-1 px-2 py-0.5 bg-[#faf7ee]/95 border border-[#171512]/30 rounded shadow-sm group-hover:border-[#a51d25] transition-colors max-w-[160px] text-center">
        <span className="font-kalam text-xs font-bold text-[#171512] group-hover:text-[#a51d25] line-clamp-1">
          {memory.hindiTitle || memory.title}
        </span>
        <span className="block font-typewriter text-[9px] text-[#171512]/60 uppercase">
          {memory.archiveNumber}
        </span>
      </div>
    </div>
  );
}
