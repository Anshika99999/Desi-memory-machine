'use client';

import React, { useState } from 'react';
import Navigation from './Navigation';
import Suitcase from './Suitcase';
import MachineHero from './MachineHero';
import ScrapbookPage from './ScrapbookPage';
import DesiGames from './DesiGames';
import RandomMemory from './RandomMemory';
import StickerPackViewer from './StickerPackViewer';
import ChaosMode from './ChaosMode';
import CustomCursor from './CustomCursor';
import BollywoodWalkman from './BollywoodWalkman';
import MandalaBackground from './MandalaBackground';
import { Memory, MEMORIES } from '@/data/memories';
import { sound } from '@/lib/soundEngine';

export default function MemoryMachine() {
  const [suitcaseOpen, setSuitcaseOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers'>('machine');
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isChaosActive, setIsChaosActive] = useState(false);

  const handleOpenSuitcase = () => {
    sound.playSuitcaseOpen();
    setSuitcaseOpen(true);
    setActiveTab('machine');
  };

  const handleToggleSuitcase = () => {
    if (suitcaseOpen) {
      sound.playLatch();
      setSuitcaseOpen(false);
    } else {
      handleOpenSuitcase();
    }
  };

  const handleSelectMemory = (memory: Memory) => {
    setSelectedMemory(memory);
  };

  const handleTabChange = (tab: 'machine' | 'memories' | 'games' | 'random' | 'chaos' | 'stickers') => {
    if (tab === 'chaos') {
      setIsChaosActive(true);
      return;
    }
    setActiveTab(tab);
    if (tab === 'memories' && !selectedMemory) {
      setSelectedMemory(MEMORIES[0]);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FFDF4D] text-[#242039] font-sans pb-24">
      {/* Rotating Indian mandala layer — fixed, behind everything */}
      <MandalaBackground />

      {/* Custom Desi Cursor */}
      <CustomCursor />

      {/* Background 90s / 2000s Bollywood Cassette Deck & Walkman */}
      <BollywoodWalkman />

      {/* Chaos Overlay */}
      <ChaosMode
        isActive={isChaosActive}
        onDeactivate={() => setIsChaosActive(false)}
      />

      {/* Physical Table Navigation */}
      <Navigation
        activeTab={activeTab}
        onSelectTab={handleTabChange}
        suitcaseOpen={suitcaseOpen}
      />

      {/* Main Tabletop Work Area */}
      <main className="relative pt-4 sm:pt-6 px-2 sm:px-6 max-w-7xl mx-auto flex flex-col items-center">
        {/* If a memory scrapbook page is open, show the scrapbook view */}
        {selectedMemory && (
          <div className="w-full animate-fadeIn">
            <ScrapbookPage
              memory={selectedMemory}
              onClose={() => setSelectedMemory(null)}
              onNavigate={(mem) => setSelectedMemory(mem)}
            />
          </div>
        )}

        {/* TAB 1: THE SUITCASE & MACHINE HERO */}
        {activeTab === 'machine' && !selectedMemory && (
          <div className="w-full flex flex-col items-center">
            {/* The Suitcase Trunk */}
            <div className="w-full my-6">
              <Suitcase
                isOpen={suitcaseOpen}
                onToggle={handleToggleSuitcase}
                onOpen={handleOpenSuitcase}
              />
            </div>

            {/* When opened, reveal the Tabletop Hero Composition with Main Title Artwork */}
            {suitcaseOpen && (
              <div className="w-full animate-fadeIn">
                <MachineHero
                  onSelectMemory={handleSelectMemory}
                  onOpenStickerPack={() => setActiveTab('stickers')}
                  onPullRandom={() => setActiveTab('random')}
                  onReleaseChaos={() => setIsChaosActive(true)}
                  onOpenGames={() => setActiveTab('games')}
                />
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ALL MEMORIES SCRAPBOOK ALBUM SPREAD */}
        {activeTab === 'memories' && !selectedMemory && (
          <div className="w-full">
            <ScrapbookPage
              memory={MEMORIES[0]}
              onClose={() => setActiveTab('machine')}
              onNavigate={(mem) => setSelectedMemory(mem)}
            />
          </div>
        )}

        {/* TAB 3: DESI KHEL (GAMES - REPLACING THE DRAWER) */}
        {activeTab === 'games' && !selectedMemory && (
          <div className="w-full animate-fadeIn">
            <DesiGames onClose={() => setActiveTab('machine')} />
          </div>
        )}

        {/* TAB 4: RANDOM MEMORY CRANK MACHINE */}
        {activeTab === 'random' && !selectedMemory && (
          <div className="w-full animate-fadeIn">
            <RandomMemory
              onSelectMemory={handleSelectMemory}
              onClose={() => setActiveTab('machine')}
            />
          </div>
        )}

        {/* TAB 5: PHYSICAL STICKER PACK SHEET VIEWER */}
        {activeTab === 'stickers' && !selectedMemory && (
          <div className="w-full animate-fadeIn">
            <StickerPackViewer
              onSelectStickerMemory={(stkName) => {
                const matched = MEMORIES.find(
                  (m) =>
                    m.image.includes(stkName) ||
                    m.stickers.some((s) => s.includes(stkName))
                );
                if (matched) {
                  setSelectedMemory(matched);
                } else {
                  setSelectedMemory(MEMORIES[0]);
                }
              }}
              onClose={() => setActiveTab('machine')}
            />
          </div>
        )}
      </main>

      {/* Tabletop Footnotes & Copyright Stamp */}
      <footer className="mt-16 text-center select-none pb-8" style={{ color: 'rgba(36,32,57,0.55)' }}>
        <div className="inline-block px-4 py-1 border-t-2 border-b-2 border-dashed font-typewriter text-xs" style={{ borderColor: 'rgba(36,32,57,0.25)' }}>
          DESI MEMORY MACHINE™ • BOMBAY — DELHI — BENARAS • ALL RIGHTS PRESERVED IN STEEL GODREJ TRUNK
        </div>
      </footer>
    </div>
  );
}
