'use client';

import React from 'react';
import { sound } from '@/lib/soundEngine';
import SoundToggle from './SoundToggle';

interface NavigationProps {
  activeTab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers';
  onSelectTab: (tab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers') => void;
  suitcaseOpen: boolean;
}

export default function Navigation({ activeTab, onSelectTab, suitcaseOpen }: NavigationProps) {
  const handleNav = (tab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers') => {
    sound.playPaper();
    onSelectTab(tab);
  };

  return (
    <header className="sticky top-2 z-50 w-full px-2 sm:px-4 pointer-events-auto">
      <div
        className="max-w-6xl mx-auto flex items-center justify-between gap-2 p-1.5 rounded-xl border-2 border-[#242039] shadow-paper"
        style={{ background: 'rgba(255,248,233,0.96)', backdropFilter: 'blur(12px)' }}
      >
        {/* Navigation Tabs */}
        <nav
          aria-label="Main Navigation"
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 px-1 scrollbar-none"
        >
          {/* MACHINE */}
          <button
            onClick={() => handleNav('machine')}
            className="nav-pill flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded cursor-pointer"
            style={
              activeTab === 'machine'
                ? { background: '#243B7A', color: '#FFF8E9', borderColor: '#242039', transform: 'rotate(-1deg) scale(1.05)' }
                : { background: 'transparent', color: '#242039', borderColor: 'rgba(36,32,57,0.35)' }
            }
          >
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FFDF4D' }} />
              MACHINE
            </span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">
              {suitcaseOpen ? 'ट्रंक खुला है' : 'संदूक'}
            </span>
          </button>

          {/* MEMORIES */}
          <button
            onClick={() => handleNav('memories')}
            className="nav-pill flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded cursor-pointer"
            style={
              activeTab === 'memories'
                ? { background: '#FF762F', color: '#FFF8E9', borderColor: '#242039', transform: 'rotate(1deg) scale(1.05)' }
                : { background: 'transparent', color: '#242039', borderColor: 'rgba(36,32,57,0.35)' }
            }
          >
            <span>MEMORIES</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">किताब</span>
          </button>

          {/* DESI KHEL */}
          <button
            onClick={() => handleNav('games')}
            className="nav-pill flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded cursor-pointer"
            style={
              activeTab === 'games'
                ? { background: '#168B78', color: '#FFF8E9', borderColor: '#242039', transform: 'scale(1.05)' }
                : { background: 'transparent', color: '#242039', borderColor: 'rgba(36,32,57,0.35)' }
            }
          >
            <span>🃏 DESI KHEL</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">देसी खेल</span>
          </button>

          {/* RANDOM */}
          <button
            onClick={() => handleNav('random')}
            className="nav-pill flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded cursor-pointer"
            style={
              activeTab === 'random'
                ? { background: '#E83E8C', color: '#FFF8E9', borderColor: '#242039', transform: 'rotate(-1deg) scale(1.05)' }
                : { background: 'transparent', color: '#242039', borderColor: 'rgba(36,32,57,0.35)' }
            }
          >
            <span>🎲 RANDOM</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">किस्मत</span>
          </button>

          {/* STICKERS */}
          <button
            onClick={() => handleNav('stickers')}
            className="nav-pill flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded cursor-pointer"
            style={
              activeTab === 'stickers'
                ? { background: '#8BCF63', color: '#242039', borderColor: '#242039', transform: 'rotate(1deg) scale(1.05)' }
                : { background: 'transparent', color: '#242039', borderColor: 'rgba(36,32,57,0.35)' }
            }
          >
            <span>🏷️ STICKERS</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5 opacity-90">पैक</span>
          </button>

          {/* CHAOS */}
          <button
            onClick={() => handleNav('chaos')}
            className="nav-pill flex-shrink-0 px-2.5 sm:px-3 py-1 text-xs font-bebas tracking-wider border-2 rounded cursor-pointer"
            style={
              activeTab === 'chaos'
                ? { background: '#E83E8C', color: '#FFF8E9', borderColor: '#242039', animation: 'pulse 1s infinite' }
                : { background: '#FFDF4D', color: '#242039', borderColor: '#242039' }
            }
          >
            <span>⚡ CHAOS</span>
            <span className="block font-kalam text-[8px] sm:text-[9px] -mt-0.5" style={{ color: '#242039' }}>
              अरे यार!
            </span>
          </button>
        </nav>

        {/* Right: Sound Toggle */}
        <div className="flex-shrink-0 pl-1 border-l border-[#242039]/20">
          <SoundToggle />
        </div>
      </div>
    </header>
  );
}
