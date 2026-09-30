'use client';

import React from 'react';
import { sound } from '@/lib/soundEngine';
import SoundToggle from './SoundToggle';

interface NavigationProps {
  activeTab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers';
  onSelectTab: (tab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers') => void;
  suitcaseOpen: boolean;
}

export default function Navigation({
  activeTab,
  onSelectTab,
  suitcaseOpen,
}: NavigationProps) {
  const handleNav = (tab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers') => {
    sound.playPaper();
    onSelectTab(tab);
  };

  return (
    <header className="sticky top-2 z-50 w-full px-2 sm:px-4 pointer-events-auto">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 p-1.5 bg-[#faf7ee]/95 backdrop-blur-md rounded-xl border-2 border-[#171512] shadow-paper">
        {/* Left: Scrollable Found-Object Navigation Tabs */}
        <nav
          aria-label="Table Navigation"
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 px-1 scrollbar-none"
        >
          {/* 1. MACHINE / TRUNK */}
          <button
            onClick={() => handleNav('machine')}
            className={`flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded transition-all cursor-pointer ${
              activeTab === 'machine'
                ? 'bg-[#a51d25] text-[#faf7ee] border-[#171512] shadow-sm -rotate-1 scale-105'
                : 'bg-[#eeece5] text-[#171512] border-[#171512]/30 hover:border-[#171512]'
            }`}
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f29b24]" />
              MACHINE
            </span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">
              {suitcaseOpen ? 'ट्रंक खुला है' : 'संदूक'}
            </span>
          </button>

          {/* 2. MEMORIES */}
          <button
            onClick={() => handleNav('memories')}
            className={`flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded transition-all cursor-pointer ${
              activeTab === 'memories'
                ? 'bg-[#f29b24] text-[#171512] border-[#171512] shadow-sm rotate-1 scale-105'
                : 'bg-[#eeece5] text-[#171512] border-[#171512]/30 hover:border-[#171512]'
            }`}
          >
            <span>MEMORIES</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">
              किताब
            </span>
          </button>

          {/* 3. DESI KHEL (GAMES - REPLACING THE DRAWER) */}
          <button
            onClick={() => handleNav('games')}
            className={`flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded transition-all cursor-pointer ${
              activeTab === 'games'
                ? 'bg-[#176a78] text-[#faf7ee] border-[#171512] shadow-sm scale-105'
                : 'bg-[#eeece5] text-[#171512] border-[#171512]/30 hover:border-[#171512]'
            }`}
          >
            <span>🃏 DESI KHEL</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">
              देसी खेल
            </span>
          </button>

          {/* 4. RANDOM MEMORY */}
          <button
            onClick={() => handleNav('random')}
            className={`flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded transition-all cursor-pointer ${
              activeTab === 'random'
                ? 'bg-[#68466d] text-[#faf7ee] border-[#171512] shadow-sm -rotate-1 scale-105'
                : 'bg-[#eeece5] text-[#171512] border-[#171512]/30 hover:border-[#171512]'
            }`}
          >
            <span>🎲 RANDOM</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">
              किस्मत
            </span>
          </button>

          {/* 5. STICKER PACK */}
          <button
            onClick={() => handleNav('stickers')}
            className={`flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded transition-all cursor-pointer ${
              activeTab === 'stickers'
                ? 'bg-[#477044] text-[#faf7ee] border-[#171512] shadow-sm rotate-1 scale-105'
                : 'bg-[#eeece5] text-[#171512] border-[#171512]/30 hover:border-[#171512]'
            }`}
          >
            <span>🏷️ STICKERS</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">
              पैक
            </span>
          </button>

          {/* 6. DESI CHAOS */}
          <button
            onClick={() => handleNav('chaos')}
            className={`flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded transition-all cursor-pointer ${
              activeTab === 'chaos'
                ? 'bg-[#d52c32] text-[#faf7ee] border-[#171512] animate-pulse shadow-sm scale-105'
                : 'bg-[#f4c542] text-[#171512] border-[#171512] hover:bg-[#f29b24]'
            }`}
          >
            <span>⚡ CHAOS</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 text-[#171512]">
              अरे यार!
            </span>
          </button>
        </nav>

        {/* Right: Sound Toggle */}
        <div className="flex-shrink-0 pl-1 border-l border-[#171512]/20">
          <SoundToggle />
        </div>
      </div>
    </header>
  );
}
