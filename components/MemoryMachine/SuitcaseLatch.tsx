'use client';

import React from 'react';
import { sound } from '@/lib/soundEngine';

interface SuitcaseLatchProps {
  isOpen: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export default function SuitcaseLatch({
  isOpen,
  onToggle,
  disabled = false,
}: SuitcaseLatchProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    if (isOpen) {
      sound.playLatch();
    } else {
      sound.playSuitcaseOpen();
    }
    onToggle();
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      aria-label={isOpen ? 'Close Suitcase Latch' : 'Open Suitcase Latch'}
      className="group relative flex flex-col items-center justify-center cursor-pointer transition-transform active:scale-95 focus:outline-none"
    >
      {/* Top Brass Plate Mounted on Lid */}
      <div className="relative w-16 h-8 bg-gradient-to-b from-[#e8be5b] via-[#cf9b33] to-[#8d6216] border-2 border-[#4a3207] rounded-t flex items-center justify-between px-1.5 shadow-md">
        {/* Brass Rivets */}
        <div className="w-1.5 h-1.5 rounded-full bg-[#4a3207] shadow-inner" />
        <div className="w-2 h-2 rounded-full bg-[#fff4cc] opacity-80" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#4a3207] shadow-inner" />
      </div>

      {/* Center Hasp / Flap */}
      <div
        className={`relative w-10 h-12 bg-gradient-to-b from-[#f3d37a] via-[#c69128] to-[#6d490c] border-2 border-[#3d2703] rounded-b flex flex-col items-center justify-center transition-all duration-300 origin-top shadow-lg ${
          isOpen ? '-rotate-180 -translate-y-2 opacity-90' : 'group-hover:translate-y-0.5'
        }`}
      >
        {/* Keyhole */}
        <div className="w-2 h-3.5 bg-[#251502] rounded-full shadow-inner relative flex flex-col items-center">
          <div className="w-1.5 h-1.5 bg-[#171512] rounded-full mt-0.5" />
          <div className="w-0.5 h-1.5 bg-[#171512]" />
        </div>
      </div>

      {/* Bottom Catch Plate Mounted on Base */}
      <div className="relative w-14 h-6 bg-gradient-to-b from-[#b37f1f] to-[#603e05] border-2 border-[#3d2703] rounded-b flex items-center justify-center shadow-inner -mt-1">
        <div className="w-6 h-1.5 bg-[#2a1b04] rounded-full" />
      </div>
    </button>
  );
}
