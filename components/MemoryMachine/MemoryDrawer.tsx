'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { Memory, MEMORIES } from '@/data/memories';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';
import { Search } from 'lucide-react';

interface MemoryDrawerProps {
  onSelectMemory: (memory: Memory) => void;
  onClose?: () => void;
}

type CategoryFilter = 'ALL' | 'PEOPLE' | 'PLACES' | 'FOOD' | 'MUSIC' | 'FILMS' | 'OBJECTS' | 'CHILDHOOD' | '90s' | '80s' | 'EVERYDAY';

export default function MemoryDrawer({
  onSelectMemory,
  onClose,
}: MemoryDrawerProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { label: CategoryFilter; hindi: string; color: string }[] = [
    { label: 'ALL', hindi: 'सब यादें', color: '#a51d25' },
    { label: 'MUSIC', hindi: 'संगीत', color: '#176a78' },
    { label: 'FOOD', hindi: 'खाना-पीना', color: '#f29b24' },
    { label: 'FILMS', hindi: 'सिनेमा', color: '#d52c32' },
    { label: 'OBJECTS', hindi: 'चीजें', color: '#68466d' },
    { label: 'PLACES', hindi: 'शहर', color: '#263d68' },
    { label: 'CHILDHOOD', hindi: 'बचपन', color: '#477044' },
    { label: '90s', hindi: 'नब्बे का दशक', color: '#d94c73' },
    { label: '80s', hindi: 'अस्सी का दौर', color: '#f4c542' },
    { label: 'EVERYDAY', hindi: 'रोज़मर्रा', color: '#171512' },
  ];

  const filteredMemories = useMemo(() => {
    return MEMORIES.filter((m) => {
      const matchesCategory =
        selectedCategory === 'ALL' ||
        m.category === selectedCategory ||
        (selectedCategory === '90s' && m.era.startsWith('199')) ||
        (selectedCategory === '80s' && m.era.startsWith('198'));

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.story.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="relative w-full max-w-6xl mx-auto mt-10 mb-14 p-4 md:p-8 bg-[#f5e5c2] border-4 border-[#3a1d0d] rounded-2xl shadow-paper-heavy select-none">
      {/* Wooden Drawer Header with Brass Handle */}
      <div className="relative pb-6 border-b-3 border-[#3a1d0d]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brass Handle */}
        <div className="flex items-center gap-4">
          <div className="relative w-28 h-10 bg-gradient-to-b from-[#f4c542] via-[#cf9b33] to-[#7d560c] border-2 border-[#3a1d0d] rounded-lg shadow-md flex items-center justify-center px-2">
            <span className="font-bebas text-xs tracking-widest text-[#2a1407] font-bold">
              DRAWER #004
            </span>
          </div>

          <div>
            <h2 className="font-bebas text-3xl md:text-4xl text-[#3a1d0d] tracking-wider leading-none">
              THE MEMORY DRAWER
            </h2>
            <p className="font-kalam text-sm text-[#a51d25] font-bold">
              यादों की पुरानी अलमारी — Library Index Cards & Postal Slips
            </p>
          </div>
        </div>

        {/* Typewriter Search Slip */}
        <div className="relative bg-[#faf7ee] border-2 border-[#171512] rounded p-1.5 shadow-sm max-w-xs w-full flex items-center gap-2">
          <Search size={16} className="text-[#171512]/60 ml-1" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="KHOJO: chai, cassette, bombay..."
            className="w-full bg-transparent font-typewriter text-xs text-[#171512] focus:outline-none placeholder:text-[#171512]/40"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-bold px-1.5 text-[#a51d25]"
            >
              ✕
            </button>
          )}
        </div>

        {onClose && (
          <button
            onClick={() => {
              sound.playLatch();
              onClose();
            }}
            className="px-3 py-1 font-bebas text-sm bg-[#171512] text-[#faf7ee] rounded hover:bg-[#a51d25] transition-colors self-end md:self-auto"
          >
            ✕ BAND KARO
          </button>
        )}
      </div>

      {/* Filter Tabs: Rubber Stamps & Paper Tabs */}
      <div className="mt-4 flex flex-wrap items-center gap-2 pb-4">
        {categories.map((cat, idx) => {
          const isSelected = selectedCategory === cat.label;
          return (
            <button
              key={cat.label}
              onClick={() => {
                sound.playPaper();
                setSelectedCategory(cat.label);
              }}
              className={`group relative px-3 py-1.5 text-xs font-bebas tracking-wider border-2 rounded transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'bg-[#a51d25] text-[#faf7ee] border-[#171512] shadow-md -translate-y-0.5 scale-105'
                  : 'bg-[#faf7ee] text-[#171512] border-[#171512]/40 hover:border-[#171512] hover:-translate-y-0.5'
              }`}
              style={{
                transform: `rotate(${(idx % 3) - 1}deg)`,
              }}
            >
              <span>{cat.label}</span>
              <span className="block font-kalam text-[9px] -mt-0.5 opacity-90">
                {cat.hindi}
              </span>
            </button>
          );
        })}
      </div>

      {/* Catalogue Cards Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[360px]">
        {filteredMemories.map((mem, idx) => (
          <div
            key={mem.id}
            onClick={() => {
              sound.playPaper();
              onSelectMemory(mem);
            }}
            className="group relative bg-[#faf7ee] border-3 border-[#171512] p-4 rounded-lg shadow-paper hover:shadow-paper-heavy transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-2 hover:scale-[1.02]"
            style={{
              transform: `rotate(${(idx % 5) - 2}deg)`,
            }}
          >
            {/* Corner Tape Scrap */}
            <TapeScrap
              className="-top-3 left-4 group-hover:rotate-6 transition-transform"
              width="w-16"
              height="h-5"
              angle={-6}
            />

            <div>
              {/* Header: Archive No & Stamp */}
              <div className="flex items-center justify-between pb-2 border-b border-dashed border-[#171512]/30 mb-2">
                <span className="font-typewriter text-[10px] font-bold text-[#a51d25]">
                  {mem.archiveNumber}
                </span>
                <RubberStamp text={mem.category} color="deepblue" size="sm" rotation={3} />
              </div>

              {/* Memory Visual Stamp */}
              <div className="relative w-full h-32 flex items-center justify-center p-2 bg-[#f4f1e6] rounded border border-[#171512]/20 my-2 group-hover:bg-[#fbf9f4] transition-colors">
                <Image
                  src={mem.image}
                  alt={mem.title}
                  width={110}
                  height={110}
                  className="object-contain drop-shadow-md group-hover:scale-110 transition-transform pointer-events-none"
                  unoptimized
                />
              </div>

              {/* Title & Description */}
              <h3 className="font-rozha text-lg text-[#171512] group-hover:text-[#a51d25] transition-colors line-clamp-1">
                {mem.title}
              </h3>
              {mem.hindiTitle && (
                <p className="font-yatra text-xs text-[#d52c32] line-clamp-1">
                  {mem.hindiTitle}
                </p>
              )}
              <p className="font-serif text-xs text-[#171512]/80 line-clamp-2 mt-1">
                {mem.description}
              </p>
            </div>

            {/* Footer Metadata */}
            <div className="mt-3 pt-2 border-t border-dashed border-[#171512]/30 flex items-center justify-between text-[10px] font-typewriter text-[#171512]/70">
              <span>{mem.location}</span>
              <span className="font-bold text-[#171512]">{mem.era}</span>
            </div>
          </div>
        ))}

        {filteredMemories.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <RubberStamp text="KUCHH NAHI MILA" color="sindoor" size="lg" rotation={-4} />
            <p className="font-kalam text-lg text-[#171512] mt-3 font-bold">
              Arre yaar! No memory matched your search slip.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="mt-3 px-4 py-1.5 bg-[#f29b24] text-[#171512] border-2 border-[#171512] rounded font-bebas text-sm"
            >
              SABHI YAADEN DIKHAO (RESET)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
