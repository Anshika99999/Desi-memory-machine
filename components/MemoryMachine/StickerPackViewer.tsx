'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';

interface StickerPackViewerProps {
  onSelectStickerMemory?: (stickerName: string) => void;
  onClose?: () => void;
}

export default function StickerPackViewer({
  onSelectStickerMemory,
  onClose,
}: StickerPackViewerProps) {
  const [activeSheet, setActiveSheet] = useState<1 | 2>(1);

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-10 mb-14 p-4 md:p-8 bg-[#faf7ee] border-4 border-[#171512] rounded-lg shadow-paper-heavy text-[#171512]">
      {/* Decorative Tape on corners */}
      <TapeScrap className="-top-3 -left-4" width="w-24" height="h-7" angle={-15} />
      <TapeScrap className="-top-3 -right-4" width="w-24" height="h-7" angle={18} />
      <TapeScrap className="-bottom-3 -left-4" width="w-24" height="h-7" angle={12} />
      <TapeScrap className="-bottom-3 -right-4" width="w-24" height="h-7" angle={-10} />

      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-[#171512]/30">
        <div>
          <div className="flex items-center gap-2">
            <RubberStamp text="OFFICIAL PACK" color="sindoor" size="sm" rotation={-3} />
            <h2 className="font-bebas text-2xl md:text-3xl tracking-wider text-[#a51d25]">
              ORIGINAL DESI STICKER COLLECTION
            </h2>
          </div>
          <p className="font-kalam text-sm text-[#171512]/80">
            असली स्टिकर शीट — Printed in Sivakasi & Bombay, 1980–1999
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Sheet 1 / Sheet 2 tabs */}
          <div className="flex bg-[#eeece5] p-1 border-2 border-[#171512] rounded">
            <button
              onClick={() => {
                sound.playPaper();
                setActiveSheet(1);
              }}
              className={`px-3 py-1 font-bebas text-sm transition-all ${
                activeSheet === 1
                  ? 'bg-[#d52c32] text-[#faf7ee] shadow-sm'
                  : 'text-[#171512] hover:bg-[#faf7ee]'
              }`}
            >
              SHEET #01 (BOMBAY & CHAI)
            </button>
            <button
              onClick={() => {
                sound.playPaper();
                setActiveSheet(2);
              }}
              className={`px-3 py-1 font-bebas text-sm transition-all ${
                activeSheet === 2
                  ? 'bg-[#d52c32] text-[#faf7ee] shadow-sm'
                  : 'text-[#171512] hover:bg-[#faf7ee]'
              }`}
            >
              SHEET #02 (DELHI & CINEMA)
            </button>
          </div>

          {onClose && (
            <button
              onClick={() => {
                sound.playPaper();
                onClose();
              }}
              className="px-3 py-1.5 font-bebas text-sm bg-[#171512] text-[#faf7ee] rounded hover:bg-[#a51d25] transition-colors"
            >
              ✕ BAND KARO
            </button>
          )}
        </div>
      </div>

      {/* Sheet Display Area */}
      <div className="mt-6 flex flex-col md:flex-row gap-8 items-start justify-center">
        {/* The Physical Sheet */}
        <div className="relative mx-auto bg-[#eeece5] p-3 rounded-lg border-2 border-[#171512] shadow-paper max-w-md w-full">
          <div className="absolute top-2 right-2 z-10">
            <span className="font-typewriter text-[10px] bg-[#faf7ee] px-2 py-0.5 border border-[#171512] uppercase font-bold">
              DIE-CUT ADHESIVE VINYL
            </span>
          </div>

          <div className="relative w-full aspect-[576/1024] max-h-[620px] rounded overflow-hidden border border-[#171512]/40 bg-[#e4e7eb]">
            <Image
              src={activeSheet === 1 ? '/assets/sticker_sheet_1.jpg' : '/assets/sticker_sheet_2.jpg'}
              alt={`Original Sticker Pack Sheet ${activeSheet}`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 450px"
              priority
            />
          </div>
          <p className="mt-2 text-center font-typewriter text-xs text-[#171512]/70">
            {activeSheet === 1 ? 'SHEET 1 OF 2 — PHILIPS RADIO, TICKET, CHAI, AUTO' : 'SHEET 2 OF 2 — HAVELI, DIL SE, TABLA, TRUCK HORN'}
          </p>
        </div>

        {/* Extracted Interactive Peel Tray */}
        <div className="flex-1 w-full bg-[#f5e5c2]/60 p-4 rounded-lg border-2 border-dashed border-[#171512]/40">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bebas tracking-wider text-base text-[#171512]">
              PEELED STICKERS (CLICK TO OPEN MEMORY)
            </span>
            <span className="font-kalam text-xs text-[#a51d25]">छू कर देखो!</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-h-[520px] overflow-y-auto p-2">
            {(activeSheet === 1
              ? [
                  { name: 'philips_radio', label: 'Philips Radio', icon: '/assets/stickers/philips_radio.png' },
                  { name: 'cassette_meri_playlist', label: 'Meri Playlist', icon: '/assets/stickers/cassette_meri_playlist.png' },
                  { name: 'chai_glass', label: 'Cutting Chai', icon: '/assets/stickers/chai_glass.png' },
                  { name: 'cinema_ticket_yellow', label: 'Cinema Ticket', icon: '/assets/stickers/cinema_ticket_yellow.png' },
                  { name: 'bangles_stack', label: 'Lac Bangles', icon: '/assets/stickers/bangles_stack.png' },
                  { name: 'auto_rickshaw_green', label: 'Auto Rickshaw', icon: '/assets/stickers/auto_rickshaw_green.png' },
                  { name: 'bombay_postcard', label: 'Bombay Postcard', icon: '/assets/stickers/bombay_postcard.png' },
                  { name: 'times_of_india', label: 'Times of India', icon: '/assets/stickers/times_of_india.png' },
                  { name: 'nimbu_mirchi', label: 'Nimbu Mirchi', icon: '/assets/stickers/nimbu_mirchi.png' },
                  { name: 'limca_cap', label: 'Limca Cap', icon: '/assets/stickers/limca_cap.png' },
                  { name: 'safety_matches_yellow', label: 'Safety Matches', icon: '/assets/stickers/safety_matches_yellow.png' },
                  { name: 'marigold_twins', label: 'Marigold Phool', icon: '/assets/stickers/marigold_twins.png' },
                ]
              : [
                  { name: 'horn_please_truck', label: 'Horn Please Truck', icon: '/assets/stickers/horn_please_truck.png' },
                  { name: 'aloo_tikki_stall', label: 'Aloo Tikki Stall', icon: '/assets/stickers/aloo_tikki_stall.png' },
                  { name: 'air_india_ticket', label: 'Air India 747', icon: '/assets/stickers/air_india_ticket.png' },
                  { name: 'retro_lady', label: '70s Film Queen', icon: '/assets/stickers/retro_lady.png' },
                  { name: 'jutti_shoes', label: 'Tilla Juttis', icon: '/assets/stickers/jutti_shoes.png' },
                  { name: 'aao_kabhi_haveli_pe', label: 'Haveli Pe Aao', icon: '/assets/stickers/aao_kabhi_haveli_pe.png' },
                  { name: 'dil_se_heart', label: 'Dil Se', icon: '/assets/stickers/dil_se_heart.png' },
                  { name: 'tabla', label: 'Tabla Jodi', icon: '/assets/stickers/tabla.png' },
                  { name: 'hindustan_times', label: 'Hindustan Times', icon: '/assets/stickers/hindustan_times.png' },
                  { name: 'peacock', label: 'Royal Peacock', icon: '/assets/stickers/peacock.png' },
                  { name: 'evil_eye', label: 'Nazar Battu', icon: '/assets/stickers/evil_eye.png' },
                  { name: 'mast_plaque', label: 'Mast Plaque', icon: '/assets/stickers/mast_plaque.png' },
                ]
            ).map((st, i) => (
              <button
                key={st.name}
                onClick={() => {
                  sound.playPaper();
                  onSelectStickerMemory?.(st.name);
                }}
                className="group flex flex-col items-center justify-between p-2 bg-[#faf7ee] border border-[#171512]/30 rounded hover:border-[#a51d25] hover:shadow-paper transition-all hover:scale-105"
                style={{
                  transform: `rotate(${(i % 5) - 2}deg)`,
                }}
              >
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <Image
                    src={st.icon}
                    alt={st.label}
                    width={56}
                    height={56}
                    className="object-contain drop-shadow-sm group-hover:scale-110 transition-transform"
                    unoptimized
                  />
                </div>
                <span className="font-kalam text-[10px] text-center text-[#171512] font-bold line-clamp-1 mt-1">
                  {st.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
