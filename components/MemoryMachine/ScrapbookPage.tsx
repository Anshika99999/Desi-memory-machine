'use client';

import React from 'react';
import Image from 'next/image';
import { Memory, MEMORIES } from '@/data/memories';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';
import { Volume2, ArrowLeft, ArrowRight, X } from 'lucide-react';

interface ScrapbookPageProps {
  memory: Memory;
  onClose: () => void;
  onNavigate: (memory: Memory) => void;
}

export default function ScrapbookPage({
  memory,
  onClose,
  onNavigate,
}: ScrapbookPageProps) {
  const currentIndex = MEMORIES.findIndex((m) => m.id === memory.id);
  const prevMemory = MEMORIES[(currentIndex - 1 + MEMORIES.length) % MEMORIES.length];
  const nextMemory = MEMORIES[(currentIndex + 1) % MEMORIES.length];

  const playAmbiance = () => {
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
      case 'paper':
        sound.playPaper();
        break;
      case 'stamp':
        sound.playStamp();
        break;
      default:
        sound.playPaper();
    }
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-10 mb-12 px-2 sm:px-4 select-none">
      {/* Tabletop Shadow & Bookmark Ribbon */}
      <div className="absolute -top-6 right-16 w-8 h-20 bg-[#a51d25] border-x border-[#171512] shadow-md z-30 flex items-end justify-center pb-2 pointer-events-none">
        <div className="w-0 h-0 border-x-4 border-x-transparent border-b-6 border-b-[#eeece5]" />
      </div>

      {/* The Open Album Spread (Left Page & Right Page) */}
      <div className="relative bg-[#faf7ee] border-4 border-[#171512] rounded-xl shadow-paper-heavy overflow-hidden">
        {/* Center Book Spine Stitching */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-[#e5dfce] via-[#d0c9b4] to-[#e5dfce] border-x border-[#171512]/30 shadow-inner z-20 pointer-events-none">
          <div className="h-full flex flex-col justify-around items-center py-4 opacity-40">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-1 h-3 bg-[#171512] rounded-full" />
            ))}
          </div>
        </div>

        {/* Top Album Controls Bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-[#eeece5] border-b-2 border-[#171512]/30">
          <div className="flex items-center gap-3">
            <RubberStamp text={memory.archiveNumber} color="sindoor" size="sm" rotation={-2} />
            <span className="font-typewriter text-xs text-[#171512]/70 uppercase tracking-widest hidden sm:inline">
              DEPARTMENT OF INDIAN NOSTALGIA
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sound.playPaper();
                onNavigate(prevMemory);
              }}
              className="flex items-center gap-1 px-3 py-1 bg-[#faf7ee] hover:bg-[#f5e5c2] border border-[#171512] rounded font-bebas text-xs tracking-wider transition-all"
              title="Pichli Yaad (Previous)"
            >
              <ArrowLeft size={12} /> PREV
            </button>
            <button
              onClick={() => {
                sound.playPaper();
                onNavigate(nextMemory);
              }}
              className="flex items-center gap-1 px-3 py-1 bg-[#faf7ee] hover:bg-[#f5e5c2] border border-[#171512] rounded font-bebas text-xs tracking-wider transition-all"
              title="Agli Yaad (Next)"
            >
              NEXT <ArrowRight size={12} />
            </button>
            <button
              onClick={() => {
                sound.playPaper();
                onClose();
              }}
              className="flex items-center gap-1 px-3 py-1 bg-[#a51d25] hover:bg-[#d52c32] text-[#faf7ee] border border-[#171512] rounded font-bebas text-xs tracking-wider transition-all ml-2"
              title="Return to Tabletop"
            >
              <X size={13} /> BAND KARO
            </button>
          </div>
        </div>

        {/* The Two-Page Spread Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x-2 divide-[#171512]/20 min-h-[580px]">
          {/* ================= LEFT PAGE: THE TACTILE PHOTOGRAPH & ARTIFACT ================= */}
          <div className="relative p-6 md:p-8 flex flex-col justify-between bg-[#fbf9f4]">
            {/* Corner Tapes */}
            <TapeScrap className="top-4 left-4" width="w-20" height="h-6" angle={-35} />
            <TapeScrap className="top-4 right-4" width="w-20" height="h-6" angle={35} />
            <TapeScrap className="bottom-4 left-4" width="w-20" height="h-6" angle={25} />
            <TapeScrap className="bottom-4 right-4" width="w-20" height="h-6" angle={-30} />

            {/* Vintage Photo Mount Card */}
            <div className="relative my-auto bg-[#faf7ee] border-3 border-[#171512] p-4 rounded shadow-paper text-center">
              <div className="relative w-full aspect-square max-h-[290px] flex items-center justify-center p-2 bg-gradient-to-b from-[#f7f4ea] to-[#eee8d7] rounded border border-[#171512]/20">
                <Image
                  src={memory.image}
                  alt={memory.title}
                  width={240}
                  height={240}
                  className="object-contain filter drop-shadow-[0_8px_16px_rgba(23,21,18,0.25)] pointer-events-none hover:scale-105 transition-transform"
                  unoptimized
                />
              </div>

              {/* Photo Caption in Monospace Typewriter */}
              <div className="mt-3 pt-2 border-t border-dashed border-[#171512]/30 flex flex-wrap items-center justify-between gap-2 text-left">
                <div>
                  <span className="block font-typewriter text-xs font-bold text-[#171512]">
                    LOC: {memory.location}
                  </span>
                  <span className="block font-typewriter text-[10px] text-[#171512]/70">
                    ERA: CIRCA {memory.era} • SPECIMEN ACQUIRED
                  </span>
                </div>
                <RubberStamp text={memory.category} color="deepblue" size="sm" rotation={4} />
              </div>
            </div>

            {/* Listen to Ambiance Button & Related Stickers Bar */}
            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={playAmbiance}
                className="group w-full py-2.5 px-4 bg-[#f29b24] hover:bg-[#f4c542] text-[#171512] border-2 border-[#171512] rounded font-bebas text-sm tracking-widest shadow-xs hover:shadow-paper transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <Volume2 size={16} className="group-hover:animate-pulse" />
                <span>SUNO: PLAY AMBIANCE SOUND ({memory.audioAmbiance.toUpperCase()})</span>
              </button>

              {/* Related Stickers Peeled on the Page */}
              <div className="flex items-center gap-3 pt-2">
                <span className="font-typewriter text-[10px] text-[#171512]/70 uppercase">
                  ATTACHED SCRAPS:
                </span>
                <div className="flex items-center gap-2">
                  {memory.stickers.map((stk, i) => (
                    <div
                      key={i}
                      className="relative w-10 h-10 shadow-sticker hover:scale-125 transition-transform cursor-pointer"
                      style={{
                        transform: `rotate(${(i * 7) - 6}deg)`,
                      }}
                      onClick={() => sound.playPaper()}
                    >
                      <Image
                        src={stk}
                        alt="Sticker scrap"
                        width={40}
                        height={40}
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT PAGE: THE HANDWRITTEN STORY & PROSE ================= */}
          <div className="relative p-6 md:p-8 flex flex-col justify-between bg-[#faf7ee]">
            <div>
              {/* Category Breadcrumb & Era Stamp */}
              <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-[#171512]/30 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-bebas text-xs tracking-wider text-[#a51d25] px-2 py-0.5 bg-[#f5e5c2] border border-[#171512]/40 rounded">
                    {memory.category}
                  </span>
                  <span className="font-typewriter text-xs text-[#171512]/70">
                    / INDIA / ARCHIVE
                  </span>
                </div>
                <span className="font-kalam text-xs text-[#d52c32] font-bold">
                  {memory.foundNote ? 'हाथ से लिखा किस्सा' : ''}
                </span>
              </div>

              {/* Memory Title */}
              <h2 className="font-rozha text-2xl md:text-3xl text-[#171512] leading-tight">
                {memory.title}
              </h2>
              {memory.hindiTitle && (
                <p className="font-yatra text-base md:text-lg text-[#a51d25] mt-1">
                  {memory.hindiTitle}
                </p>
              )}

              {/* Handwritten Quote Block */}
              <div className="my-4 p-3 bg-[#f5e5c2] border-l-4 border-[#a51d25] rounded-r shadow-xs">
                <p className="font-kalam text-sm md:text-base text-[#171512] font-bold italic">
                  {memory.quote}
                </p>
              </div>

              {/* Story Narrative */}
              <div className="font-serif text-[#171512]/90 text-sm md:text-base leading-relaxed space-y-3 whitespace-pre-line">
                {memory.story}
              </div>
            </div>

            {/* Bottom Archive Details & Tags */}
            <div className="mt-8 pt-4 border-t-2 border-dashed border-[#171512]/30 space-y-3">
              {/* Tags */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-typewriter text-[10px] text-[#171512]/60 uppercase mr-1">
                  TAGS:
                </span>
                {memory.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-bebas text-[11px] px-2 py-0.5 bg-[#eeece5] border border-[#171512]/30 rounded text-[#171512]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Handwritten Provenance Note */}
              <div className="p-2 bg-[#faf7ee] border border-[#171512]/20 rounded text-left">
                <span className="block font-typewriter text-[9px] text-[#a51d25] font-bold uppercase">
                  PROVENANCE & FIELD NOTES:
                </span>
                <span className="font-kalam text-xs text-[#171512]">
                  {memory.foundNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
