'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';

interface StickerPackViewerProps {
  onSelectStickerMemory?: (stickerName: string) => void;
  onClose?: () => void;
}

/* ── All 107 extracted stickers (v2) with labels and categories ── */
const ALL_STICKERS = [
  // ── Sheet 1: Bombay & Chai ──────────────────────────────────────
  { name: 'philips_radio',           label: 'Philips Radio',        category: 'MUSIC',    sheet: 1 },
  { name: 'cassette_meri_playlist',  label: 'Meri Playlist',        category: 'MUSIC',    sheet: 1 },
  { name: 'cinema_ticket_yellow',    label: 'Cinema Ticket',        category: 'FILMS',    sheet: 1 },
  { name: 'chai_glass',              label: 'Cutting Chai',         category: 'FOOD',     sheet: 1 },
  { name: 'bangles_stack',           label: 'Lac Bangles',          category: 'CULTURE',  sheet: 1 },
  { name: 'marigold_twins',          label: 'Marigold Phool',       category: 'NATURE',   sheet: 1 },
  { name: 'auto_rickshaw_green',     label: 'Green Auto',           category: 'PLACES',   sheet: 1 },
  { name: 'safety_matches_yellow',   label: 'Safety Matches',       category: 'OBJ',      sheet: 1 },
  { name: 'bombay_postcard',         label: 'Bombay Postcard',      category: 'PLACES',   sheet: 1 },
  { name: 'times_of_india',          label: 'Times of India',       category: 'CULTURE',  sheet: 1 },
  { name: 'lotus_double_pink',       label: 'Pink Lotus',           category: 'NATURE',   sheet: 1 },
  { name: 'nimbu_mirchi',            label: 'Nimbu Mirchi',         category: 'CULTURE',  sheet: 1 },
  { name: 'limca_cap',               label: 'Limca',                category: 'FOOD',     sheet: 1 },
  { name: 'haldirams_badge',         label: "Haldiram's",           category: 'FOOD',     sheet: 1 },
  { name: 'classic_tea_badge',       label: 'Classic Indian Tea',   category: 'FOOD',     sheet: 1 },
  { name: 'hibiscus_pink',           label: 'Hibiscus',             category: 'NATURE',   sheet: 1 },
  { name: 'sun_face_folk',           label: 'Suraj Mukhi',          category: 'CULTURE',  sheet: 1 },
  { name: 'peacock',                 label: 'Royal Peacock',        category: 'NATURE',   sheet: 1 },
  { name: 'safety_matches_elephant', label: 'Elephant Matches',     category: 'OBJ',      sheet: 1 },
  { name: 'bombay_postmark',         label: 'Bombay Stamp',         category: 'PLACES',   sheet: 1 },
  { name: 'evil_eye',                label: 'Nazar Battu',          category: 'CULTURE',  sheet: 1 },
  { name: 'elephant_red_stamp',      label: 'Elephant Stamp',       category: 'CULTURE',  sheet: 1 },
  { name: 'india_lotus_stamp_green', label: 'India Lotus (Green)',  category: 'CULTURE',  sheet: 1 },
  { name: 'india_lotus_stamp_blue',  label: 'India Lotus (Blue)',   category: 'CULTURE',  sheet: 1 },
  { name: 'chai_hindi_badge',        label: 'Chai चाय',             category: 'FOOD',     sheet: 1 },
  { name: 'good_vibes_only',         label: 'Good Vibes Only',      category: 'CULTURE',  sheet: 1 },
  { name: 'good_vibes_box',          label: 'Good Vibes Box',       category: 'CULTURE',  sheet: 1 },
  { name: 'filmi_hai_hum',           label: 'Filmi Hai Hum',        category: 'FILMS',    sheet: 1 },
  // ── Sheet 2: Delhi & Cinema ────────────────────────────────────
  { name: 'aao_kabhi_haveli_pe',     label: 'Haveli Pe Aao',        category: 'PLACES',   sheet: 2 },
  { name: 'chai_hindi_large',        label: 'चाय (Large)',           category: 'FOOD',     sheet: 2 },
  { name: 'sunglasses_v2',           label: 'Retro Sunglasses',     category: 'CULTURE',  sheet: 2 },
  { name: 'cutting_chai_orange',     label: 'Cutting Chai (Orange)',category: 'FOOD',     sheet: 2 },
  { name: 'dil_se_heart',            label: 'Dil Se ❤',             category: 'FILMS',    sheet: 2 },
  { name: 'hibiscus_red_v2',         label: 'Red Hibiscus',         category: 'NATURE',   sheet: 2 },
  { name: 'dil_mila_cassette',       label: 'Dil Mila Cassette',    category: 'MUSIC',    sheet: 2 },
  { name: 'bangles_v2',              label: 'Bangles v2',           category: 'CULTURE',  sheet: 2 },
  { name: 'tabla',                   label: 'Tabla Jodi',           category: 'MUSIC',    sheet: 2 },
  { name: 'air_india_ticket',        label: 'Air India BOM-DEL',    category: 'PLACES',   sheet: 2 },
  { name: 'auto_rickshaw_yellow_v2', label: 'Yellow Auto',          category: 'PLACES',   sheet: 2 },
  { name: 'tiger_stamp',             label: 'Tiger Stamp',          category: 'NATURE',   sheet: 2 },
  { name: 'cinema_hall_red',         label: 'Cinema Hall',          category: 'FILMS',    sheet: 2 },
  { name: 'hindustan_times',         label: 'Hindustan Times',      category: 'CULTURE',  sheet: 2 },
  { name: 'bombay_postcard_v2',      label: 'Bombay v2',            category: 'PLACES',   sheet: 2 },
  { name: 'vinyl_record_mood',       label: 'Vinyl Record',         category: 'MUSIC',    sheet: 2 },
  { name: 'marigold_flower_v2',      label: 'Marigold v2',          category: 'NATURE',   sheet: 2 },
  { name: 'lotus_pink_v2',           label: 'Lotus Pink v2',        category: 'NATURE',   sheet: 2 },
  { name: 'paisley_blue',            label: 'Blue Paisley',         category: 'CULTURE',  sheet: 2 },
  { name: 'bas_yahi_zindagi',        label: 'बस यही ज़िंदगी',        category: 'CULTURE',  sheet: 2 },
  { name: 'retro_lady',              label: '70s Film Queen',       category: 'FILMS',    sheet: 2 },
  { name: 'om_symbol',               label: 'ॐ Om',                 category: 'CULTURE',  sheet: 2 },
  { name: 'lota_brass',              label: 'Brass Lota',           category: 'OBJ',      sheet: 2 },
  { name: 'limca_v2',                label: 'Limca v2',             category: 'FOOD',     sheet: 2 },
  { name: 'flower_folk_v2',          label: 'Folk Flower',          category: 'NATURE',   sheet: 2 },
  { name: 'philips_radio_v2',        label: 'Philips Radio v2',     category: 'MUSIC',    sheet: 2 },
  { name: 'chai_cup_blue_pottery',   label: 'Blue Pottery Chai',    category: 'FOOD',     sheet: 2 },
  { name: 'shabash_sign',            label: 'Shabash Sign',         category: 'CULTURE',  sheet: 2 },
  { name: 'henna_hand',              label: 'Mehndi Haath',         category: 'CULTURE',  sheet: 2 },
  { name: 'chai_stall_aloo_tikki',   label: 'Chai Stall',           category: 'FOOD',     sheet: 2 },
  { name: 'aloo_tikki_stall',        label: 'Aloo Tikki Stall',     category: 'FOOD',     sheet: 2 },
  { name: 'jutti_shoes',             label: 'Tilla Juttis',         category: 'CULTURE',  sheet: 2 },
  { name: 'chai_sutta_dosti',        label: 'Chai Sutta Dosti',     category: 'CULTURE',  sheet: 2 },
  { name: 'horn_please_truck',       label: 'Horn Please',          category: 'PLACES',   sheet: 2 },
  { name: 'desi_girl',               label: 'Desi Girl',            category: 'CULTURE',  sheet: 2 },
  { name: 'camera_retro',            label: 'Retro Camera',         category: 'OBJ',      sheet: 2 },
  { name: 'marigold_small',          label: 'Marigold (Small)',     category: 'NATURE',   sheet: 2 },
  { name: 'flower_paisley_folk',     label: 'Folk Paisley',         category: 'CULTURE',  sheet: 2 },
  { name: 'evil_eye_v2',             label: 'Evil Eye v2',          category: 'CULTURE',  sheet: 2 },
  { name: 'india_elephant_stamp',    label: 'India Elephant',       category: 'CULTURE',  sheet: 2 },
  { name: 'shabash_mere_yaar',       label: 'शाबाश मेरे यार',        category: 'CULTURE',  sheet: 2 },
  { name: 'lantern',                 label: 'Diya Lantern',         category: 'OBJ',      sheet: 2 },
  { name: 'india_stamp_v2',          label: 'India Stamp v2',       category: 'CULTURE',  sheet: 2 },
  { name: 'elephant_blue',           label: 'Blue Elephant',        category: 'CULTURE',  sheet: 2 },
  { name: 'mast_plaque',             label: 'Mast! मस्त',            category: 'CULTURE',  sheet: 2 },
  { name: 'retro_sunglasses',        label: 'Sunglasses',           category: 'CULTURE',  sheet: 2 },
  { name: 'tabla_v2',                label: 'Tabla v2',             category: 'MUSIC',    sheet: 2 },
  { name: 'blue_pottery_cup',        label: 'Blue Pottery Cup',     category: 'OBJ',      sheet: 2 },
  { name: 'cutting_chai_tall',       label: 'Tall Cutting Chai',    category: 'FOOD',     sheet: 2 },
  { name: 'aloo_tikki_plate',        label: 'Aloo Tikki Plate',     category: 'FOOD',     sheet: 2 },
  { name: 'dil_mila_v2',             label: 'Dil Mila v2',          category: 'MUSIC',    sheet: 2 },
  { name: 'test_chai',               label: 'Test Chai',            category: 'FOOD',     sheet: 2 },
];

const CATEGORIES = ['ALL', 'FOOD', 'MUSIC', 'FILMS', 'PLACES', 'CULTURE', 'NATURE', 'OBJ'];

const CAT_COLORS: Record<string, string> = {
  ALL:     '#171512',
  FOOD:    '#d52c32',
  MUSIC:   '#263d68',
  FILMS:   '#68466d',
  PLACES:  '#176a78',
  CULTURE: '#a51d25',
  NATURE:  '#477044',
  OBJ:     '#f29b24',
};

export default function StickerPackViewer({
  onSelectStickerMemory,
  onClose,
}: StickerPackViewerProps) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return ALL_STICKERS.filter((s) => {
      const matchCat = activeCategory === 'ALL' || s.category === activeCategory;
      const matchSearch = !searchQuery || s.label.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="relative w-full max-w-6xl mx-auto mt-8 mb-14 p-4 md:p-8 bg-[#faf7ee] border-4 border-[#171512] rounded-lg shadow-paper-heavy text-[#171512]">
      {/* Decorative Tape */}
      <TapeScrap className="-top-3 -left-4" width="w-24" height="h-7" angle={-15} />
      <TapeScrap className="-top-3 -right-4" width="w-24" height="h-7" angle={18} />
      <TapeScrap className="-bottom-3 -left-4" width="w-24" height="h-7" angle={12} />
      <TapeScrap className="-bottom-3 -right-4" width="w-24" height="h-7" angle={-10} />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-2 border-[#171512]/30">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <RubberStamp text="OFFICIAL PACK" color="sindoor" size="sm" rotation={-3} />
            <h2 className="font-bebas text-2xl md:text-3xl tracking-wider text-[#a51d25]">
              ORIGINAL DESI STICKER COLLECTION
            </h2>
          </div>
          <p className="font-kalam text-sm text-[#171512]/80">
            असली स्टिकर शीट — {ALL_STICKERS.length} stickers • Printed in Sivakasi & Bombay
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Search */}
          <input
            type="text"
            placeholder="ढूंढो..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-1.5 font-kalam text-sm bg-white border-2 border-[#171512]/40 rounded focus:border-[#a51d25] focus:outline-none w-32"
          />
          {onClose && (
            <button
              onClick={() => { sound.playPaper(); onClose(); }}
              className="px-3 py-1.5 font-bebas text-sm bg-[#171512] text-[#faf7ee] rounded hover:bg-[#a51d25] transition-colors"
            >
              ✕ BAND KARO
            </button>
          )}
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-2 mt-4 mb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => { sound.playPaper(); setActiveCategory(cat); }}
            className="px-3 py-1 font-bebas text-sm border-2 border-[#171512] rounded transition-all hover:scale-105"
            style={{
              backgroundColor: activeCategory === cat ? CAT_COLORS[cat] : 'transparent',
              color: activeCategory === cat ? '#faf7ee' : CAT_COLORS[cat] || '#171512',
              borderColor: CAT_COLORS[cat] || '#171512',
            }}
          >
            {cat}
          </button>
        ))}
        <span className="ml-auto font-typewriter text-xs text-[#171512]/60 self-center">
          {filtered.length} / {ALL_STICKERS.length} stickers
        </span>
      </div>

      {/* Sticker Grid */}
      <div
        className="grid gap-3 max-h-[620px] overflow-y-auto p-3 rounded-lg"
        style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
          background: 'repeating-linear-gradient(45deg, #f5e5c2 0px, #f5e5c2 2px, transparent 2px, transparent 20px)',
        }}
      >
        {filtered.map((st, i) => (
          <button
            key={st.name}
            onClick={() => {
              sound.playPaper();
              onSelectStickerMemory?.(st.name);
            }}
            title={st.label}
            className="group flex flex-col items-center justify-start gap-1.5 p-2 bg-[#faf7ee] border border-[#171512]/20 rounded hover:border-[#a51d25] hover:shadow-paper transition-all hover:scale-105 hover:-translate-y-0.5"
            style={{
              transform: `rotate(${((i * 37) % 7) - 3}deg)`,
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
          >
            {/* Sticker image */}
            <div className="relative w-[80px] h-[80px] flex items-center justify-center">
              <Image
                src={`/assets/stickers_v2/${st.name}.png`}
                alt={st.label}
                width={76}
                height={76}
                className="object-contain w-full h-full group-hover:scale-110 transition-transform duration-150"
                style={{
                  imageRendering: 'auto',
                  filter: 'drop-shadow(0 0 2px #fff) drop-shadow(0 2px 5px rgba(23,21,18,0.25))',
                }}
                unoptimized
              />
            </div>

            {/* Category pip */}
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: CAT_COLORS[st.category] || '#171512' }}
              title={st.category}
            />

            {/* Label */}
            <span className="font-kalam text-[9px] text-center text-[#171512] font-bold leading-tight line-clamp-2">
              {st.label}
            </span>
          </button>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 font-kalam text-[#171512]/60">
            कोई स्टिकर नहीं मिला — try a different category!
          </div>
        )}
      </div>

      {/* Footer */}
      <p className="mt-4 text-center font-typewriter text-[10px] text-[#171512]/50">
        CLICK ANY STICKER TO OPEN ITS MEMORY • DIE-CUT ADHESIVE VINYL • SIVAKASI PRINT
      </p>
    </div>
  );
}
