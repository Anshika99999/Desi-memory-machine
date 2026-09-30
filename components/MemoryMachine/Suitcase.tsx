'use client';

import React from 'react';
import Image from 'next/image';
import SuitcaseLatch from './SuitcaseLatch';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';

interface SuitcaseProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpen: () => void;
}

export default function Suitcase({
  isOpen,
  onToggle,
  onOpen,
}: SuitcaseProps) {
  if (isOpen) {
    // When open, render a sleek opened trunk base bar that stays at the top of the table
    return (
      <div className="relative w-full max-w-5xl mx-auto mb-4 select-none">
        <div className="relative w-full rounded-xl border-3 border-[#351014] bg-gradient-to-r from-[#82151c] via-[#a51d25] to-[#82151c] p-3 px-6 shadow-paper flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#f4c542] border border-[#594008] shadow-sm" />
            <RubberStamp text="TRUNK OPEN • संदूक खुला है" color="sindoor" size="sm" rotation={-1} />
            <span className="font-typewriter text-xs text-[#faf7ee] font-bold hidden sm:inline">
              REG. NO. 1984/DEL • SINDH TRUNK FACTORY
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-kalam text-xs text-[#f5e5c2] hidden md:inline">
              “यादों का पिटारा सामने खुला है”
            </span>
            <button
              onClick={onToggle}
              className="px-3 py-1 bg-[#171512] hover:bg-[#351014] text-[#f5e5c2] border border-[#f4c542] rounded font-bebas text-xs tracking-wider transition-all"
            >
              🔒 CLOSE TRUNK (बंद करो)
            </button>
          </div>
        </div>
      </div>
    );
  }

  // CLOSED STATE: Rich Tabletop with Vintage Indian Trunk in Center surrounded by scattered memories
  return (
    <div className="relative w-full max-w-5xl mx-auto py-6 select-none">
      {/* Tabletop Scattered Scraps Around Closed Trunk */}
      <div className="relative w-full flex flex-col items-center">
        {/* Scraps at Top Corners */}
        <div className="hidden sm:block absolute -top-4 left-6 z-10 rotate-6">
          <div className="relative w-28 h-20 shadow-sticker">
            <Image
              src="/assets/stickers/air_india_ticket.png"
              alt="Air India Ticket"
              width={112}
              height={80}
              className="object-contain"
              unoptimized
            />
          </div>
        </div>

        <div className="hidden sm:block absolute -top-3 right-8 z-10 -rotate-8">
          <div className="relative w-24 h-24 shadow-sticker">
            <Image
              src="/assets/stickers/marigold_twins.png"
              alt="Marigold Flowers"
              width={96}
              height={96}
              className="object-contain"
              unoptimized
            />
          </div>
        </div>

        {/* The Indian Trunk Body */}
        <div
          className="relative w-full max-w-3xl rounded-2xl border-4 border-[#351014] bg-[#a51d25] shadow-paper-heavy transition-all duration-300 transform hover:-translate-y-1"
          style={{
            background: 'radial-gradient(ellipse at center, #ba2630 0%, #751218 100%)',
          }}
        >
          {/* Brass Corner Reinforcements */}
          <div className="absolute -top-1 -left-1 w-12 h-12 border-t-4 border-l-4 border-[#f4c542] rounded-tl-xl pointer-events-none z-30 flex items-start justify-start p-1">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f4c542] shadow-sm border border-[#594008]" />
          </div>
          <div className="absolute -top-1 -right-1 w-12 h-12 border-t-4 border-r-4 border-[#f4c542] rounded-tr-xl pointer-events-none z-30 flex items-start justify-end p-1">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f4c542] shadow-sm border border-[#594008]" />
          </div>
          <div className="absolute -bottom-1 -left-1 w-12 h-12 border-b-4 border-l-4 border-[#f4c542] rounded-bl-xl pointer-events-none z-30 flex items-end justify-start p-1">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f4c542] shadow-sm border border-[#594008]" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-12 h-12 border-b-4 border-r-4 border-[#f4c542] rounded-br-xl pointer-events-none z-30 flex items-end justify-end p-1">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f4c542] shadow-sm border border-[#594008]" />
          </div>

          {/* Leather Straps with Brass Buckles */}
          <div className="absolute left-1/4 top-0 bottom-0 w-7 bg-[#3d2314] border-x-2 border-[#201007] shadow-inner z-20 flex flex-col justify-between items-center py-2 pointer-events-none">
            <div className="w-6 h-4 border-2 border-[#f4c542] rounded-sm bg-[#5c371f] shadow-sm" />
            <div className="w-6 h-4 border-2 border-[#f4c542] rounded-sm bg-[#5c371f] shadow-sm" />
          </div>
          <div className="absolute right-1/4 top-0 bottom-0 w-7 bg-[#3d2314] border-x-2 border-[#201007] shadow-inner z-20 flex flex-col justify-between items-center py-2 pointer-events-none">
            <div className="w-6 h-4 border-2 border-[#f4c542] rounded-sm bg-[#5c371f] shadow-sm" />
            <div className="w-6 h-4 border-2 border-[#f4c542] rounded-sm bg-[#5c371f] shadow-sm" />
          </div>

          {/* Front Trunk Face */}
          <div className="relative z-10 flex flex-col items-center justify-center px-4 py-8 md:py-12">
            {/* Travel Stickers Plastered on Trunk Lid */}
            <div className="absolute top-4 left-6 -rotate-6 hidden sm:block pointer-events-none">
              <div className="relative w-20 h-20 shadow-md">
                <Image
                  src="/assets/stickers/chai_hindi_badge.png"
                  alt="Chai Badge"
                  width={80}
                  height={80}
                  className="object-contain"
                  unoptimized
                />
              </div>
            </div>

            <div className="absolute top-4 right-6 rotate-8 hidden sm:block pointer-events-none">
              <div className="relative w-20 h-20 shadow-md">
                <Image
                  src="/assets/stickers/good_vibes_only.png"
                  alt="Good Vibes Only"
                  width={80}
                  height={80}
                  className="object-contain"
                  unoptimized
                />
              </div>
            </div>

            {/* Center Label Card */}
            <div className="relative z-30 bg-[#faf7ee] border-3 border-[#171512] p-4 sm:p-6 rounded-xl shadow-paper max-w-sm sm:max-w-md w-full text-center">
              <TapeScrap className="-top-3 left-1/2 -translate-x-1/2" width="w-28" height="h-6" angle={-1} />

              <div className="flex items-center justify-center gap-2 mb-1">
                <RubberStamp text="DO NOT LOSE THIS" color="deepblue" size="sm" rotation={-2} />
                <span className="font-typewriter text-[10px] text-[#171512]/60">SPECIMEN #004</span>
              </div>

              <h1 className="font-bebas text-3xl sm:text-5xl text-[#a51d25] tracking-wider leading-none mt-1">
                DESI MEMORY MACHINE™
              </h1>

              <p className="font-kalam text-xs sm:text-sm text-[#171512] mt-1 font-bold">
                “A machine for remembering things.”
              </p>

              <p className="font-typewriter text-[9px] sm:text-[10px] text-[#171512]/80 mt-2 px-2 leading-relaxed">
                INSIDE: 90s CASSETTES, CUTTING CHAI, CINEMA TICKETS, DADI’S BANGLES & TRUCK ART.
              </p>

              {/* TACTILE OPEN BUTTON */}
              <div className="mt-5 flex flex-col items-center justify-center">
                <button
                  onClick={onOpen}
                  className="group relative px-6 py-3 bg-[#f29b24] hover:bg-[#f4c542] text-[#171512] border-3 border-[#171512] rounded-md font-bebas text-xl md:text-2xl tracking-widest shadow-paper hover:shadow-paper-heavy transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-3"
                >
                  <span className="text-2xl group-hover:rotate-12 transition-transform">🔑</span>
                  <span>OPEN THE MEMORY MACHINE</span>
                  <span className="text-2xl group-hover:-rotate-12 transition-transform">✨</span>
                </button>

                <span className="font-kalam text-xs text-[#a51d25] font-bold mt-2">
                  सन्दूक खोलो और यादों की दुनिया में चलो
                </span>
              </div>
            </div>
          </div>

          {/* Lower Brass Latches and Handle Bar */}
          <div className="relative w-full bg-[#240c0e] border-t-3 border-[#f4c542]/50 py-3 px-8 flex items-center justify-between rounded-b-xl">
            <SuitcaseLatch isOpen={isOpen} onToggle={onToggle} />

            {/* Leather Travel Handle */}
            <div className="relative flex flex-col items-center">
              <div className="flex items-center gap-12 -mb-2 z-10">
                <div className="w-4 h-5 bg-gradient-to-b from-[#f4c542] to-[#7d560c] border border-[#171512] rounded-t shadow-sm" />
                <div className="w-4 h-5 bg-gradient-to-b from-[#f4c542] to-[#7d560c] border border-[#171512] rounded-t shadow-sm" />
              </div>
              <div className="w-32 h-6 bg-[#42210e] border-2 border-[#171512] rounded-full shadow-md flex items-center justify-center">
                <div className="w-28 h-1 border-t border-dashed border-[#f4c542]/40" />
              </div>
            </div>

            <SuitcaseLatch isOpen={isOpen} onToggle={onToggle} />
          </div>
        </div>

        {/* Scraps at Bottom of Table */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-6">
          <div className="-rotate-6">
            <div className="relative w-20 h-20 shadow-sticker">
              <Image
                src="/assets/stickers/chai_glass.png"
                alt="Cutting Chai Glass"
                width={80}
                height={80}
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="font-kalam text-[10px] text-[#a51d25] font-bold block text-center mt-1">
              गरम चाय
            </span>
          </div>

          <div className="rotate-4">
            <div className="relative w-28 h-16 shadow-sticker">
              <Image
                src="/assets/stickers/cinema_ticket_yellow.png"
                alt="Cinema Ticket"
                width={112}
                height={64}
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="font-typewriter text-[9px] text-[#171512]/70 block text-center mt-1">
              ADMIT ONE 037842
            </span>
          </div>

          <div className="-rotate-3">
            <div className="relative w-24 h-20 shadow-sticker">
              <Image
                src="/assets/stickers/times_of_india.png"
                alt="Times of India clipping"
                width={96}
                height={80}
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="font-typewriter text-[9px] text-[#171512]/70 block text-center mt-1">
              OCT 1989
            </span>
          </div>

          <div className="rotate-6">
            <div className="relative w-20 h-20 shadow-sticker">
              <Image
                src="/assets/stickers/elephant_red_stamp.png"
                alt="Elephant Stamp"
                width={80}
                height={80}
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="font-typewriter text-[9px] text-[#d52c32] block text-center mt-1">
              DAK GHAR
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
