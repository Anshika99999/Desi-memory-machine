'use client';

import React from 'react';
import Image from 'next/image';
import { Memory, MEMORIES } from '@/data/memories';
import MemoryObject from './MemoryObject';
import Sticker from './Sticker';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';

interface MachineHeroProps {
  onSelectMemory: (memory: Memory) => void;
  onOpenStickerPack: () => void;
  onPullRandom: () => void;
  onReleaseChaos: () => void;
  onOpenGames: () => void;
}

export default function MachineHero({
  onSelectMemory,
  onOpenStickerPack,
  onPullRandom,
  onReleaseChaos,
  onOpenGames,
}: MachineHeroProps) {
  // Map specific memories to hero table placement
  const memRadio = MEMORIES.find((m) => m.id === 'mem-001')!;
  const memCassette = MEMORIES.find((m) => m.id === 'mem-002')!;
  const memChai = MEMORIES.find((m) => m.id === 'mem-003')!;
  const memTicket = MEMORIES.find((m) => m.id === 'mem-004')!;
  const memBangles = MEMORIES.find((m) => m.id === 'mem-005')!;
  const memAuto = MEMORIES.find((m) => m.id === 'mem-006')!;
  const memPostcard = MEMORIES.find((m) => m.id === 'mem-007')!;
  const memNews = MEMORIES.find((m) => m.id === 'mem-008')!;
  const memNimbu = MEMORIES.find((m) => m.id === 'mem-009')!;
  const memLimca = MEMORIES.find((m) => m.id === 'mem-010')!;
  const memTruck = MEMORIES.find((m) => m.id === 'mem-011')!;
  const memTikki = MEMORIES.find((m) => m.id === 'mem-012')!;
  const memAirIndia = MEMORIES.find((m) => m.id === 'mem-013')!;
  const memRetroLady = MEMORIES.find((m) => m.id === 'mem-014')!;
  const memJutti = MEMORIES.find((m) => m.id === 'mem-015')!;
  const memMatchbox = MEMORIES.find((m) => m.id === 'mem-016')!;

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 py-8 select-none">
      {/* ========================================================================= */}
      {/* 1. GIANT USER-SUPPLIED TITLE ARTWORK STICKER (THE MASTHEAD) */}
      {/* ========================================================================= */}
      <div className="relative z-30 flex flex-col items-center justify-center my-6 md:my-10">
        {/* Taped label on top */}
        <div className="relative -mb-6 z-40">
          <TapeScrap width="w-32" height="h-7" angle={-3} opacity={0.9} />
          <div className="px-4 py-1 bg-[#f5e5c2] border-2 border-[#171512] rounded shadow-paper -rotate-2">
            <span className="font-typewriter text-[11px] md:text-xs font-bold text-[#a51d25] tracking-widest uppercase">
              NOSTALGIA ARCHIVE • SPECIMEN NO. 1947–1999
            </span>
          </div>
        </div>

        {/* THE GIANT ORIGINAL SUPPLIED ARTWORK */}
        <div className="relative w-full max-w-xl md:max-w-2xl px-2 transition-transform duration-300 hover:scale-[1.02]">
          <div
            className="relative w-full aspect-[1024/762] max-h-[380px] md:max-h-[460px] filter drop-shadow-[0_12px_24px_rgba(23,21,18,0.28)]"
            style={{
              transform: 'rotate(-1.5deg)',
            }}
          >
            <Image
              src="/assets/desi_memory_machine_title.png"
              alt="DESI MEMORY MACHINE — A machine for remembering things"
              fill
              className="object-contain pointer-events-none"
              priority
            />
          </div>

          {/* Side Stamp Pins */}
          <div className="absolute top-8 -left-2 md:-left-6 z-40">
            <RubberStamp text="FOUND" color="sindoor" size="sm" rotation={-14} />
          </div>
          <div className="absolute top-12 -right-2 md:-right-6 z-40">
            <RubberStamp text="OLD BUT GOLD" color="deepblue" size="sm" rotation={12} />
          </div>
          <div className="absolute -bottom-2 right-4 md:right-12 z-40">
            <RubberStamp text="MAA KE GHAR" color="peacock" size="sm" rotation={-5} />
          </div>
        </div>

        {/* Tagline & Handwritten Metadata Banner */}
        <div className="relative mt-2 text-center max-w-xl px-4">
          <p className="font-rozha text-xl md:text-3xl text-[#171512] tracking-wide">
            “A machine for remembering things.”
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-2 font-kalam text-sm text-[#a51d25]">
            <span className="bg-[#faf7ee] px-2 py-0.5 border border-[#171512]/30 rounded shadow-xs">
              arre yaar... remember this?
            </span>
            <span>•</span>
            <span className="bg-[#faf7ee] px-2 py-0.5 border border-[#171512]/30 rounded shadow-xs">
              don&apos;t lose this
            </span>
            <span>•</span>
            <span className="bg-[#faf7ee] px-2 py-0.5 border border-[#171512]/30 rounded shadow-xs">
              bas yunhi
            </span>
          </div>
        </div>

        {/* Quick Interaction Levers & Actions Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button
            onClick={onPullRandom}
            className="group px-4 py-2 bg-[#f29b24] hover:bg-[#f4c542] text-[#171512] border-2 border-[#171512] rounded font-bebas text-lg tracking-wider shadow-paper hover:shadow-paper-heavy transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span className="text-xl group-hover:rotate-45 transition-transform">🎲</span>
            <span>PULL RANDOM MEMORY</span>
          </button>

          <button
            onClick={onOpenStickerPack}
            className="group px-4 py-2 bg-[#faf7ee] hover:bg-white text-[#171512] border-2 border-[#171512] rounded font-bebas text-lg tracking-wider shadow-paper hover:shadow-paper-heavy transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            <span className="text-xl group-hover:scale-125 transition-transform">🏷️</span>
            <span>VIEW STICKER PACK</span>
          </button>

          <button
            onClick={onReleaseChaos}
            className="group px-4 py-2 bg-[#d52c32] hover:bg-[#a51d25] text-[#faf7ee] border-2 border-[#171512] rounded font-bebas text-lg tracking-wider shadow-paper hover:shadow-paper-heavy transition-all hover:scale-105 active:scale-95 flex items-center gap-2 cursor-pointer animate-pulse"
          >
            <span className="text-xl">💥</span>
            <span>RELEASE DESI CHAOS</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE HAND-ASSEMBLED MEMORY TABLETOP (PHYSICAL DESK ARRANGEMENT) */}
      {/* ========================================================================= */}
      <div className="relative mt-8 pt-4 pb-16">
        {/* Tabletop Decorative Scraps & Postmarks Background */}
        <div className="relative mb-6 text-center">
          <div className="inline-block bg-[#faf7ee] px-4 py-1 border-2 border-dashed border-[#171512]/40 rounded-full">
            <span className="font-typewriter text-xs text-[#171512]/80 uppercase tracking-widest">
              ↓ CLICK ANY PHYSICAL OBJECT BELOW TO OPEN ITS STORY ↓
            </span>
          </div>
        </div>

        {/* CLUSTER 1: THE SUNDAY MORNING TAPRI CORNER (Chai, Radio, Newspaper) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center my-6">
          {/* Radio */}
          <div className="relative">
            <TapeScrap className="-top-3 left-4" width="w-20" height="h-5" angle={-8} />
            <MemoryObject
              memory={memRadio}
              onSelect={onSelectMemory}
              size={180}
              rotation={-3}
            />
            {/* Handwritten Note Pin */}
            <div className="mt-2 -rotate-2 bg-[#f5e5c2] p-2 border border-[#171512]/30 rounded shadow-xs max-w-[180px]">
              <p className="font-kalam text-xs text-[#171512]">
                “Ameen Sayani on Vividh Bharati every Sunday at 8 AM.”
              </p>
            </div>
          </div>

          {/* Cutting Chai Glass with steam and Limca cap */}
          <div className="relative flex flex-col items-center">
            <div className="relative">
              <MemoryObject
                memory={memChai}
                onSelect={onSelectMemory}
                size={140}
                rotation={4}
              />
              {/* Overlapping Limca Cap Sticker */}
              <div className="absolute -bottom-4 -right-4 z-20">
                <Sticker
                  src="/assets/stickers_v2/limca_cap.png"
                  alt="Limca Bottle Cap"
                  width={64}
                  height={64}
                  rotation={-12}
                  caption="Chilled Limca!"
                  onClick={() => onSelectMemory(memLimca)}
                />
              </div>
            </div>
            <div className="mt-4 rotate-1 bg-[#faf7ee] px-3 py-1 border border-[#171512]/30 rounded shadow-xs text-center">
              <span className="font-kalam text-xs font-bold text-[#d52c32]">
                कड़क अदरक इलायची चाय
              </span>
            </div>
          </div>

          {/* Sunday Times of India Newspaper clipping */}
          <div className="relative">
            <TapeScrap className="-top-2 right-4" width="w-20" height="h-5" angle={12} />
            <MemoryObject
              memory={memNews}
              onSelect={onSelectMemory}
              size={180}
              rotation={2}
            />
            <div className="mt-2 rotate-2 bg-[#faf7ee] p-2 border border-[#171512]/30 rounded shadow-xs max-w-[190px]">
              <p className="font-typewriter text-[10px] text-[#171512]/80">
                OCT 1989: Babuji took the editorial; children fought over Phantom comics.
              </p>
            </div>
          </div>
        </div>

        {/* CLUSTER 2: BOLLYWOOD 90S & CINEMA PARADISE (Cassette, Ticket, Retro Lady) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center my-10 bg-[#faf7ee]/60 p-6 rounded-2xl border-2 border-[#171512]/20 shadow-inner">
          {/* Cassette Tape */}
          <div className="relative">
            <MemoryObject
              memory={memCassette}
              onSelect={onSelectMemory}
              size={170}
              rotation={3}
            />
            <div className="mt-2 -rotate-3 bg-[#f5e5c2] p-2 border border-[#171512]/30 rounded shadow-xs max-w-[180px]">
              <p className="font-kalam text-xs text-[#a51d25]">
                “Rewound exclusively using a Nataraj hexagonal pencil.”
              </p>
            </div>
          </div>

          {/* Cinema Ticket Balcony */}
          <div className="relative flex flex-col items-center">
            <MemoryObject
              memory={memTicket}
              onSelect={onSelectMemory}
              size={160}
              rotation={-4}
            />
            {/* Overlapping Red Cinema Hall Ticket */}
            <div className="mt-2 flex items-center gap-2">
              <Sticker
                src="/assets/stickers_v2/cinema_hall_red.png"
                alt="Cinema Hall Admit One"
                width={56}
                height={56}
                rotation={8}
                caption="Housefull!"
                onClick={() => onSelectMemory(memTicket)}
              />
              <span className="font-bebas text-xs tracking-wider text-[#a51d25]">
                BALCONY ROW J • ₹12.50
              </span>
            </div>
          </div>

          {/* Retro 70s Bollywood Lady */}
          <div className="relative">
            <MemoryObject
              memory={memRetroLady}
              onSelect={onSelectMemory}
              size={150}
              rotation={-2}
            />
            <div className="mt-2 rotate-2 bg-[#f5e5c2] p-2 border border-[#171512]/30 rounded shadow-xs max-w-[170px] text-center">
              <span className="font-kalam text-xs font-bold text-[#171512]">
                फ़िल्मी हैं हम! 💃
              </span>
            </div>
          </div>
        </div>

        {/* CLUSTER 3: THE STREETS & HIGHWAYS (Auto Rickshaw, Horn Please Truck, Nimbu Mirchi) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-items-center my-10">
          {/* Green Auto Rickshaw */}
          <div className="relative">
            <MemoryObject
              memory={memAuto}
              onSelect={onSelectMemory}
              size={180}
              rotation={-4}
            />
            <div className="mt-2 -rotate-2 bg-[#faf7ee] p-2 border border-[#171512]/30 rounded shadow-xs max-w-[180px]">
              <p className="font-kalam text-xs text-[#477044] font-bold">
                “Meter Down! Ring Road roller coaster for six rupees.”
              </p>
            </div>
          </div>

          {/* Horn Please Truck with Nimbu Mirchi */}
          <div className="relative flex flex-col items-center">
            <div className="relative">
              <MemoryObject
                memory={memTruck}
                onSelect={onSelectMemory}
                size={170}
                rotation={2}
              />
              {/* Hanging Nimbu Mirchi Charm */}
              <div className="absolute -top-4 -right-6 z-20">
                <Sticker
                  src="/assets/stickers_v2/nimbu_mirchi.png"
                  alt="Nimbu Mirchi Protective Charm"
                  width={55}
                  height={110}
                  rotation={-6}
                  caption="Buri Nazar Wale!"
                  onClick={() => onSelectMemory(memNimbu)}
                />
              </div>
            </div>
            <div className="mt-3 bg-[#f4c542] px-3 py-1 border-2 border-[#171512] rounded font-bebas text-sm tracking-widest text-[#171512] shadow-xs">
              HORN PLEASE • OK • TATA
            </div>
          </div>

          {/* Street Food Aloo Tikki Stall */}
          <div className="relative">
            <MemoryObject
              memory={memTikki}
              onSelect={onSelectMemory}
              size={170}
              rotation={3}
            />
            {/* Sizzling Aloo Tikki Plate Sticker */}
            <div className="absolute -bottom-2 -left-4 z-20">
              <Sticker
                src="/assets/stickers_v2/aloo_tikki_plate.png"
                alt="Aloo Tikki Plate"
                width={70}
                height={70}
                rotation={-8}
                caption="Garama Garam Tikki!"
                onClick={() => onSelectMemory(memTikki)}
              />
            </div>
            <div className="mt-3 rotate-1 bg-[#faf7ee] p-2 border border-[#171512]/30 rounded shadow-xs max-w-[180px]">
              <p className="font-kalam text-xs text-[#a51d25] font-bold">
                “Crispy in desi ghee, leaf dona, sonth chutney.”
              </p>
            </div>
          </div>
        </div>

        {/* CLUSTER 4: HEIRLOOMS & JOURNEYS (Bangles, Postcard, Air India, Juttis, Matchbox) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 items-center justify-items-center my-8 p-4 bg-[#faf7ee] rounded-xl border border-[#171512]/30 shadow-paper">
          {/* Bangles */}
          <div className="flex flex-col items-center">
            <MemoryObject
              memory={memBangles}
              onSelect={onSelectMemory}
              size={120}
              rotation={-5}
            />
            <span className="font-kalam text-xs text-[#a51d25] font-bold mt-1">
              छन-छन चूड़ियाँ
            </span>
          </div>

          {/* Bombay Postcard */}
          <div className="flex flex-col items-center">
            <MemoryObject
              memory={memPostcard}
              onSelect={onSelectMemory}
              size={130}
              rotation={3}
            />
            <span className="font-typewriter text-[10px] text-[#171512]/70 mt-1">
              POSTCARD 15 PAISE
            </span>
          </div>

          {/* Air India Boeing 747 */}
          <div className="flex flex-col items-center">
            <MemoryObject
              memory={memAirIndia}
              onSelect={onSelectMemory}
              size={130}
              rotation={-2}
            />
            <span className="font-bebas text-xs tracking-wider text-[#d52c32] mt-1">
              THE MAHARAJAH
            </span>
          </div>

          {/* Tilla Juttis */}
          <div className="flex flex-col items-center">
            <MemoryObject
              memory={memJutti}
              onSelect={onSelectMemory}
              size={110}
              rotation={4}
            />
            <span className="font-kalam text-xs text-[#171512] font-bold mt-1">
              अमृतसरी जूती
            </span>
          </div>

          {/* Safety Matches Castle */}
          <div className="flex flex-col items-center">
            <MemoryObject
              memory={memMatchbox}
              onSelect={onSelectMemory}
              size={110}
              rotation={-4}
            />
            <span className="font-typewriter text-[10px] text-[#171512]/70 mt-1">
              SAFETY MATCHES
            </span>
          </div>
        </div>

        {/* Scattered Physical Table Stickers & Ephemera */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t-2 border-dashed border-[#171512]/20">
          <Sticker
            src="/assets/stickers_v2/aao_kabhi_haveli_pe.png"
            alt="Aao Kabhi Haveli Pe"
            width={75}
            height={75}
            rotation={-8}
            caption="आओ कभी हवेली पे!"
          />
          <Sticker
            src="/assets/stickers_v2/marigold_twins.png"
            alt="Marigold Phool"
            width={75}
            height={75}
            rotation={12}
            caption="ताज़े गेंदे के फूल"
          />
          <Sticker
            src="/assets/stickers_v2/dil_se_heart.png"
            alt="Dil Se Heart"
            width={65}
            height={65}
            rotation={-5}
            caption="दिल से ❤️"
          />
          <Sticker
            src="/assets/stickers_v2/tabla.png"
            alt="Tabla Pair"
            width={70}
            height={70}
            rotation={6}
            caption="धिन तक धिन"
          />
          <Sticker
            src="/assets/stickers_v2/haldirams_badge.png"
            alt="Haldirams Badge"
            width={75}
            height={75}
            rotation={-7}
            caption="Taste of Tradition"
          />
          <Sticker
            src="/assets/stickers_v2/peacock.png"
            alt="Royal Indian Peacock"
            width={55}
            height={100}
            rotation={4}
            caption="राष्ट्रीय पक्षी मोर"
          />
          <Sticker
            src="/assets/stickers_v2/sun_face_folk.png"
            alt="Folk Sun Face"
            width={65}
            height={65}
            rotation={-3}
            caption="शुभ प्रभात"
          />
          <Sticker
            src="/assets/stickers_v2/evil_eye.png"
            alt="Evil Eye Nazar"
            width={50}
            height={90}
            rotation={8}
            caption="नज़र न लगे 🧿"
          />
        </div>
      </div>
    </div>
  );
}
