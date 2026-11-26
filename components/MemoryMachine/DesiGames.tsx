'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';
import confetti from 'canvas-confetti';

interface DesiGamesProps {
  onClose?: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// TRUMP CARD DATA
// ─────────────────────────────────────────────────────────────────────────────
interface TrumpCard {
  id: string;
  name: string;
  hindiName: string;
  category: string;
  image: string;
  nostalgia: number;
  arreYaar: number;
  price1995: number;
  emotionalWeight: number;
  quote: string;
}

const TRUMP_DECK: TrumpCard[] = [
  { id: 'chai', name: 'Cutting Chai & Parle-G', hindiName: 'कड़क कटिंग चाय', category: 'FOOD', image: '/assets/stickers_v2/chai_glass.png', nostalgia: 98, arreYaar: 95, price1995: 3, emotionalWeight: 99, quote: 'Dipped for exactly 1.5 seconds!' },
  { id: 'radio', name: 'Philips Valve Radio', hindiName: 'फ़िलिप्स रेडियो', category: 'MUSIC', image: '/assets/stickers_v2/philips_radio.png', nostalgia: 95, arreYaar: 92, price1995: 2200, emotionalWeight: 90, quote: 'Antenna on the roof, reception still bad.' },
  { id: 'cassette', name: 'Meri Playlist Cassette', hindiName: 'मेरी प्लेलिस्ट', category: 'MUSIC', image: '/assets/stickers_v2/cassette_meri_playlist.png', nostalgia: 97, arreYaar: 98, price1995: 40, emotionalWeight: 97, quote: 'Pencil in the hole, rewind manually.' },
  { id: 'auto', name: 'Green Auto Rickshaw', hindiName: 'ऑटो रिक्शा', category: 'TRANSPORT', image: '/assets/stickers_v2/auto_rickshaw_green.png', nostalgia: 88, arreYaar: 90, price1995: 8, emotionalWeight: 78, quote: 'Meter down. Speed up. Horn always.' },
  { id: 'limca', name: 'Limca Bottle Cap', hindiName: 'लिम्का', category: 'FOOD', image: '/assets/stickers_v2/limca_cap.png', nostalgia: 94, arreYaar: 88, price1995: 7, emotionalWeight: 85, quote: 'Chilled in a bucket of ice. Pure bliss.' },
  { id: 'nimbu', name: 'Nimbu Mirchi', hindiName: 'नींबू मिर्ची', category: 'CULTURE', image: '/assets/stickers_v2/nimbu_mirchi.png', nostalgia: 92, arreYaar: 96, price1995: 5, emotionalWeight: 88, quote: 'Nazar mat lagao!' },
  { id: 'bangles', name: 'Churi Stack', hindiName: 'रंगीली चूड़ियाँ', category: 'FASHION', image: '/assets/stickers_v2/bangles_stack.png', nostalgia: 89, arreYaar: 82, price1995: 12, emotionalWeight: 86, quote: 'Glass bangles on wedding day.' },
  { id: 'jutti', name: 'Punjabi Jutti', hindiName: 'पंजाबी जूती', category: 'FASHION', image: '/assets/stickers_v2/jutti_shoes.png', nostalgia: 82, arreYaar: 78, price1995: 180, emotionalWeight: 79, quote: 'Embroidered with a mother\'s love.' },
  { id: 'peacock', name: 'Peacock', hindiName: 'मोर', category: 'CULTURE', image: '/assets/stickers_v2/peacock.png', nostalgia: 80, arreYaar: 75, price1995: 0, emotionalWeight: 92, quote: 'Monsoon dance. Pure India.' },
  { id: 'matches', name: 'Elephant Safety Matches', hindiName: 'हाथी माचिस', category: 'OBJ', image: '/assets/stickers_v2/safety_matches_elephant.png', nostalgia: 91, arreYaar: 89, price1995: 2, emotionalWeight: 84, quote: 'Strike on the side. One matchstick = 10 attempts.' },
];

// ─────────────────────────────────────────────────────────────────────────────
// ANTAKSHARI DATA
// ─────────────────────────────────────────────────────────────────────────────
interface Song {
  film: string;
  year: number;
  letter: string;
  firstLine: string;
  options: string[];
  answer: string;
  sticker: string;
}

const ANTAKSHARI_ROUNDS: Song[] = [
  { film: 'Dilwale Dulhania Le Jayenge', year: 1995, letter: 'T', firstLine: '♩ Tujhe dekha toh yeh jaana sanam...', options: ['Kuch Kuch Hota Hai', 'Dilwale Dulhania Le Jayenge', 'Hum Aapke Hain Koun', 'Dil To Pagal Hai'], answer: 'Dilwale Dulhania Le Jayenge', sticker: '/assets/stickers_v2/cassette_meri_playlist.png' },
  { film: 'Kuch Kuch Hota Hai', year: 1998, letter: 'K', firstLine: '♩ Kuch kuch hota hai, Rahul...', options: ['Mohabbatein', 'Kuch Kuch Hota Hai', 'Kabhi Khushi Kabhie Gham', 'Dil Dhadakne Do'], answer: 'Kuch Kuch Hota Hai', sticker: '/assets/stickers_v2/vinyl_record_mood.png' },
  { film: 'Dil Se', year: 1998, letter: 'D', firstLine: '♩ Chaiyya chaiyya chaiyya chaiyya...', options: ['Satya', 'Dil Se', 'Ram Gopal Varma Ki Aag', 'Roja'], answer: 'Dil Se', sticker: '/assets/stickers_v2/filmi_hai_hum.png' },
  { film: 'Kabhi Khushi Kabhie Gham', year: 2001, letter: 'K', firstLine: '♩ You are my soniya, if you leave me...', options: ['Kal Ho Naa Ho', 'Kabhi Khushi Kabhie Gham', 'Devdas', 'Mohabbatein'], answer: 'Kabhi Khushi Kabhie Gham', sticker: '/assets/stickers_v2/dil_mila_cassette.png' },
  { film: 'Lagaan', year: 2001, letter: 'C', firstLine: '♩ Chale chalo, chale chalo, chale chalo...', options: ['Lagaan', 'Gadar', 'Swades', 'Border'], answer: 'Lagaan', sticker: '/assets/stickers_v2/india_lotus_stamp_green.png' },
  { film: 'Kal Ho Naa Ho', year: 2003, letter: 'P', firstLine: '♩ Pretty woman, walking down the street...', options: ['Kal Ho Naa Ho', 'Main Hoon Na', 'Rang De Basanti', 'Dil Chahta Hai'], answer: 'Kal Ho Naa Ho', sticker: '/assets/stickers_v2/dil_se_heart.png' },
];

// ─────────────────────────────────────────────────────────────────────────────
// 90s PRICE IS RIGHT DATA
// ─────────────────────────────────────────────────────────────────────────────
interface PriceItem {
  name: string;
  hindiName: string;
  sticker: string;
  actual1995: number;
  unit: string;
  hint: string;
  minVal: number;
  maxVal: number;
  step: number;
}

const PRICE_ITEMS: PriceItem[] = [
  { name: 'Cutting Chai', hindiName: 'कटिंग चाय', sticker: '/assets/stickers_v2/cutting_chai_tall.png', actual1995: 3, unit: '₹', hint: 'Roadside tapri, 1995', minVal: 1, maxVal: 20, step: 1 },
  { name: 'Limca Bottle', hindiName: 'लिम्का', sticker: '/assets/stickers_v2/limca_cap.png', actual1995: 7, unit: '₹', hint: 'Glass returnable bottle', minVal: 2, maxVal: 30, step: 1 },
  { name: 'Cassette (HMV)', hindiName: 'कैसेट', sticker: '/assets/stickers_v2/cassette_meri_playlist.png', actual1995: 40, unit: '₹', hint: 'Original, not duplicate', minVal: 10, maxVal: 100, step: 5 },
  { name: 'Parle-G Biscuit', hindiName: 'पारले-जी', sticker: '/assets/stickers_v2/chai_glass.png', actual1995: 4, unit: '₹', hint: 'Original small packet', minVal: 1, maxVal: 20, step: 1 },
  { name: 'Cinema Ticket', hindiName: 'सिनेमा टिकट', sticker: '/assets/stickers_v2/cinema_ticket_yellow.png', actual1995: 35, unit: '₹', hint: 'Balcony seat, single screen', minVal: 5, maxVal: 100, step: 5 },
  { name: 'Safety Matches', hindiName: 'माचिस', sticker: '/assets/stickers_v2/safety_matches_elephant.png', actual1995: 1, unit: '₹', hint: 'Box of 50 matchsticks', minVal: 0, maxVal: 10, step: 1 },
  { name: 'Philips Radio', hindiName: 'रेडियो', sticker: '/assets/stickers_v2/philips_radio.png', actual1995: 2200, unit: '₹', hint: 'Good quality FM set', minVal: 500, maxVal: 5000, step: 100 },
  { name: 'Nimbu Mirchi', hindiName: 'नींबू मिर्ची', sticker: '/assets/stickers_v2/nimbu_mirchi.png', actual1995: 5, unit: '₹', hint: 'Fresh from the bazar', minVal: 1, maxVal: 20, step: 1 },
];

// ─────────────────────────────────────────────────────────────────────────────
// STICKER PAIRS (Memory Match) — uses extracted stickers
// ─────────────────────────────────────────────────────────────────────────────
const MATCH_STICKERS = [
  { id: 'chai', src: '/assets/stickers_v2/chai_glass.png', label: 'Chai' },
  { id: 'radio', src: '/assets/stickers_v2/philips_radio.png', label: 'Radio' },
  { id: 'cassette', src: '/assets/stickers_v2/cassette_meri_playlist.png', label: 'Cassette' },
  { id: 'auto', src: '/assets/stickers_v2/auto_rickshaw_green.png', label: 'Auto' },
  { id: 'nimbu', src: '/assets/stickers_v2/nimbu_mirchi.png', label: 'Nimbu' },
  { id: 'peacock', src: '/assets/stickers_v2/peacock.png', label: 'Mor' },
  { id: 'jutti', src: '/assets/stickers_v2/jutti_shoes.png', label: 'Jutti' },
  { id: 'lotus', src: '/assets/stickers_v2/lotus_double_pink.png', label: 'Kamal' },
];

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ─────────────────────────────────────────────────────────────────────────────
// GAME 1: TRUMP CARDS
// ─────────────────────────────────────────────────────────────────────────────
function TrumpCards() {
  const [deck, setDeck] = useState<TrumpCard[]>(shuffleArray(TRUMP_DECK));
  const [cpuDeck, setCpuDeck] = useState<TrumpCard[]>(shuffleArray(TRUMP_DECK));
  const [playerCard, setPlayerCard] = useState<TrumpCard>(deck[0]);
  const [cpuCard, setCpuCard] = useState<TrumpCard | null>(null);
  const [selectedStat, setSelectedStat] = useState<keyof TrumpCard | null>(null);
  const [result, setResult] = useState<'win' | 'lose' | 'draw' | null>(null);
  const [score, setScore] = useState({ player: 0, chachaji: 0 });
  const [reveal, setReveal] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const handlePickStat = (stat: keyof TrumpCard) => {
    if (selectedStat || gameOver) return;
    const cpu = cpuDeck[0];
    setCpuCard(cpu);
    setSelectedStat(stat);
    setReveal(true);

    setTimeout(() => {
      const pVal = playerCard[stat] as number;
      const cVal = cpu[stat] as number;
      let r: 'win' | 'lose' | 'draw' = 'draw';
      if (pVal > cVal) { r = 'win'; setScore(s => ({ ...s, player: s.player + 1 })); confetti({ particleCount: 60, spread: 60, colors: ['#f29b24', '#a51d25', '#f4c542'] }); }
      else if (pVal < cVal) { r = 'lose'; setScore(s => ({ ...s, chachaji: s.chachaji + 1 })); }
      setResult(r);
    }, 800);
  };

  const nextRound = () => {
    const newDeck = deck.length > 1 ? deck.slice(1) : shuffleArray(TRUMP_DECK);
    const newCpu = cpuDeck.length > 1 ? cpuDeck.slice(1) : shuffleArray(TRUMP_DECK);
    setDeck(newDeck);
    setCpuDeck(newCpu);
    setPlayerCard(newDeck[0]);
    setCpuCard(null);
    setSelectedStat(null);
    setResult(null);
    setReveal(false);
    if (score.player >= 5 || score.chachaji >= 5) setGameOver(true);
  };

  const statLabel: Record<string, string> = { nostalgia: '🕰️ Nostalgia', arreYaar: '😂 Arre Yaar!', price1995: '💰 Price 1995 ₹', emotionalWeight: '❤️ Dil Weight' };
  const statKeys = ['nostalgia', 'arreYaar', 'price1995', 'emotionalWeight'] as const;

  if (gameOver) return (
    <div className="text-center py-12 space-y-4">
      <div className="text-5xl">{score.player >= 5 ? '🏆' : '😭'}</div>
      <div className="font-bebas text-4xl text-[#a51d25]">{score.player >= 5 ? 'JEET GAYE YAAR!' : 'CHACHAJI NE HARAAYA'}</div>
      <div className="font-kalam text-xl">{score.player} — {score.chachaji}</div>
      <button onClick={() => { setScore({ player: 0, chachaji: 0 }); setGameOver(false); setDeck(shuffleArray(TRUMP_DECK)); setCpuDeck(shuffleArray(TRUMP_DECK)); setPlayerCard(shuffleArray(TRUMP_DECK)[0]); setResult(null); setReveal(false); setSelectedStat(null); setCpuCard(null); }}
        className="bg-[#a51d25] text-white font-bebas text-2xl px-8 py-3 rounded border-4 border-[#171512] hover:bg-[#d52c32] transition-colors">
        DOBARA KHELO
      </button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center font-typewriter text-sm bg-[#171512] text-[#f4c542] px-4 py-2 rounded">
        <span>YOU: {score.player}</span>
        <span className="font-bebas text-lg">CHACHAJI KA SCORE: {score.chachaji}</span>
        <span>First to 5 wins!</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Player Card */}
        <div className="bg-[#f5e5c2] border-4 border-[#171512] rounded-lg p-4 shadow-paper-heavy rotate-[-1deg]">
          <div className="font-bebas text-xs text-[#a51d25] mb-1">YOUR CARD</div>
          <div className="flex gap-4">
            <div className="relative w-24 h-24 flex-shrink-0">
              <Image src={playerCard.image} alt={playerCard.name} fill className="object-contain drop-shadow-lg" />
            </div>
            <div className="flex-1">
              <div className="font-rozha text-lg leading-tight">{playerCard.name}</div>
              <div className="font-kalam text-[#a51d25] text-sm">{playerCard.hindiName}</div>
              <div className="font-typewriter text-xs text-[#171512]/60 mt-1">{playerCard.category}</div>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {statKeys.map(k => (
              <button key={k} onClick={() => handlePickStat(k)}
                disabled={!!selectedStat}
                className={`w-full flex justify-between items-center px-3 py-2 border-2 rounded font-typewriter text-sm transition-all
                  ${selectedStat === k ? 'bg-[#a51d25] text-white border-[#a51d25]' : 'bg-white border-[#171512]/30 hover:border-[#a51d25] hover:bg-[#a51d25]/10 disabled:opacity-60 disabled:cursor-not-allowed'}`}>
                <span>{statLabel[k]}</span>
                <span className="font-bebas text-lg">{k === 'price1995' ? `₹${playerCard[k]}` : playerCard[k]}</span>
              </button>
            ))}
          </div>
          <div className="font-kalam text-xs text-[#171512]/60 mt-3 italic">"{playerCard.quote}"</div>
        </div>

        {/* CPU Card */}
        <div className={`border-4 border-[#171512] rounded-lg p-4 shadow-paper-heavy rotate-[1deg] transition-all duration-500 ${reveal ? 'bg-[#f5e5c2]' : 'bg-[#263d68]'}`}>
          <div className="font-bebas text-xs text-[#f29b24] mb-1">CHACHAJI KA CARD</div>
          {!reveal ? (
            <div className="h-48 flex items-center justify-center">
              <div className="text-white font-bebas text-2xl text-center opacity-60">CARD CHUPAAYA HAI<br />🃏</div>
            </div>
          ) : cpuCard && (
            <>
              <div className="flex gap-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image src={cpuCard.image} alt={cpuCard.name} fill className="object-contain drop-shadow-lg" />
                </div>
                <div className="flex-1">
                  <div className="font-rozha text-lg leading-tight">{cpuCard.name}</div>
                  <div className="font-kalam text-[#a51d25] text-sm">{cpuCard.hindiName}</div>
                  <div className="font-typewriter text-xs text-[#171512]/60 mt-1">{cpuCard.category}</div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {statKeys.map(k => (
                  <div key={k} className={`w-full flex justify-between items-center px-3 py-2 border-2 rounded font-typewriter text-sm
                    ${selectedStat === k ? (result === 'win' ? 'bg-[#477044] text-white border-[#477044]' : result === 'lose' ? 'bg-[#a51d25] text-white border-[#a51d25]' : 'bg-[#263d68] text-white border-[#263d68]') : 'bg-white border-[#171512]/30'}`}>
                    <span>{statLabel[k]}</span>
                    <span className="font-bebas text-lg">{k === 'price1995' ? `₹${cpuCard[k]}` : cpuCard[k]}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {result && (
        <div className={`text-center p-4 rounded border-4 border-[#171512] font-bebas text-3xl
          ${result === 'win' ? 'bg-[#477044] text-white' : result === 'lose' ? 'bg-[#a51d25] text-white' : 'bg-[#263d68] text-white'}`}>
          {result === 'win' ? '🏆 JEET GAYE! SHABASH!' : result === 'lose' ? '😭 CHACHAJI JEETA' : '🤝 BARABAR — DRAW!'}
          <button onClick={nextRound} className="ml-6 text-lg bg-white/20 border-2 border-white/60 px-4 py-1 rounded hover:bg-white/30 transition-colors">
            AGLE ROUND →
          </button>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GAME 2: ANTAKSHARI — Guess the Bollywood Film
// ─────────────────────────────────────────────────────────────────────────────
function Antakshari() {
  const [rounds] = useState(() => shuffleArray(ANTAKSHARI_ROUNDS));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    setOptions(shuffleArray(rounds[current].options));
    setSelected(null);
    setShowHint(false);
  }, [current, rounds]);

  const handleAnswer = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    if (opt === rounds[current].answer) {
      setScore(s => s + 1);
      confetti({ particleCount: 40, spread: 50, colors: ['#f29b24', '#a51d25'] });
    }
    setTimeout(() => {
      if (current + 1 >= rounds.length) setDone(true);
      else setCurrent(c => c + 1);
    }, 1800);
  };

  if (done) return (
    <div className="text-center py-12 space-y-4">
      <div className="text-6xl">{score >= 5 ? '🎶' : score >= 3 ? '🎵' : '📻'}</div>
      <div className="font-bebas text-4xl text-[#a51d25]">ANTAKSHARI KHATAM!</div>
      <div className="font-rozha text-2xl">{score} / {rounds.length} SAHI</div>
      <div className="font-kalam text-xl text-[#477044]">{score === rounds.length ? 'Poora Bollywood Yaad Hai!' : score >= 4 ? 'Ekdum Filmi!' : 'Thoda Aur Gaao...'}</div>
      <button onClick={() => { setCurrent(0); setScore(0); setDone(false); }} className="bg-[#a51d25] text-white font-bebas text-2xl px-8 py-3 rounded border-4 border-[#171512] hover:bg-[#d52c32] transition-colors">
        DOBARA GAAO
      </button>
    </div>
  );

  const song = rounds[current];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex justify-between font-typewriter text-sm bg-[#171512] text-[#f4c542] px-4 py-2 rounded">
        <span>ROUND {current + 1} / {rounds.length}</span>
        <span>SCORE: {score}</span>
        <span>LETTER: {song.letter}</span>
      </div>

      <div className="bg-[#263d68] text-white rounded-lg border-4 border-[#171512] p-6 shadow-paper-heavy rotate-[-0.5deg]">
        <div className="flex gap-4 items-start">
          <div className="relative w-20 h-20 flex-shrink-0">
            <Image src={song.sticker} alt="song sticker" fill className="object-contain drop-shadow-lg" />
          </div>
          <div className="flex-1">
            <div className="font-bebas text-xs text-[#f29b24] mb-2">IS GAANE KI FILM BATAO</div>
            <div className="font-rozha text-2xl leading-snug">{song.firstLine}</div>
            <div className="font-typewriter text-xs text-white/60 mt-2">{song.year} • Letter: {song.letter}</div>
          </div>
        </div>
        {!showHint && (
          <button onClick={() => setShowHint(true)} className="mt-4 text-xs font-typewriter text-white/50 underline hover:text-white/80">
            hint chahiye?
          </button>
        )}
        {showHint && <div className="mt-3 font-kalam text-[#f29b24] text-sm">💡 Yeh song {song.year} mein aaya tha...</div>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map(opt => (
          <button key={opt} onClick={() => handleAnswer(opt)} disabled={!!selected}
            className={`p-4 border-4 rounded-lg font-kalam text-lg text-left transition-all duration-300
              ${selected
                ? opt === song.answer ? 'bg-[#477044] text-white border-[#477044]'
                  : opt === selected ? 'bg-[#a51d25] text-white border-[#a51d25]'
                    : 'bg-[#f5e5c2] border-[#171512]/30 opacity-50'
                : 'bg-[#f5e5c2] border-[#171512] hover:bg-[#f29b24] hover:border-[#a51d25] hover:scale-105 active:scale-95'}`}>
            {opt}
          </button>
        ))}
      </div>

      {selected && (
        <div className={`text-center font-bebas text-2xl p-3 rounded border-4 border-[#171512] ${selected === song.answer ? 'bg-[#477044] text-white' : 'bg-[#a51d25] text-white'}`}>
          {selected === song.answer ? '🎶 BILKUL SAHI! WAAH WAAH!' : `❌ NAHIN — ${song.answer}`}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GAME 3: 90s PRICE IS RIGHT — Guess the 1995 price with a slider
// ─────────────────────────────────────────────────────────────────────────────
function PriceIsRight() {
  const [items] = useState(() => shuffleArray(PRICE_ITEMS));
  const [current, setCurrent] = useState(0);
  const [guess, setGuess] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalRounds] = useState(6);
  const [done, setDone] = useState(false);

  const item = items[current];

  useEffect(() => {
    setGuess(Math.floor((item.minVal + item.maxVal) / 2));
    setSubmitted(false);
  }, [current, item.minVal, item.maxVal]);

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    const diff = Math.abs(guess - item.actual1995);
    const tolerance = item.actual1995 * 0.25 || 1;
    if (diff <= tolerance) {
      setScore(s => s + 1);
      confetti({ particleCount: 80, spread: 70, colors: ['#f29b24', '#a51d25', '#477044'] });
    }
  };

  const nextItem = () => {
    if (current + 1 >= totalRounds) setDone(true);
    else setCurrent(c => c + 1);
  };

  const accuracy = item.actual1995 > 0 ? Math.max(0, 100 - Math.round((Math.abs(guess - item.actual1995) / item.actual1995) * 100)) : 100;

  if (done) return (
    <div className="text-center py-12 space-y-4">
      <div className="text-6xl">{score >= 5 ? '💰' : score >= 3 ? '🛒' : '😅'}</div>
      <div className="font-bebas text-4xl text-[#a51d25]">MARKET KHATAM!</div>
      <div className="font-rozha text-2xl">{score} / {totalRounds} SAHI PRICE</div>
      <div className="font-kalam text-xl">{score === totalRounds ? '90s ka raja! Sab yaad hai!' : score >= 4 ? 'Ek dum desi economist!' : 'Thoda aur bazaar jao...'}</div>
      <button onClick={() => { setCurrent(0); setScore(0); setDone(false); }} className="bg-[#a51d25] text-white font-bebas text-2xl px-8 py-3 rounded border-4 border-[#171512] hover:bg-[#d52c32] transition-colors">
        PHIR SE BARGAIN KARO
      </button>
    </div>
  );

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="flex justify-between font-typewriter text-sm bg-[#171512] text-[#f4c542] px-4 py-2 rounded">
        <span>ITEM {current + 1} / {totalRounds}</span>
        <span className="font-bebas">90s BAZAAR PRICE GAME</span>
        <span>SCORE: {score}</span>
      </div>

      <div className="bg-[#f5e5c2] border-4 border-[#171512] rounded-lg p-6 shadow-paper-heavy text-center rotate-[0.5deg]">
        <div className="relative w-32 h-32 mx-auto mb-4">
          <Image src={item.sticker} alt={item.name} fill className="object-contain drop-shadow-xl" />
        </div>
        <div className="font-rozha text-2xl">{item.name}</div>
        <div className="font-kalam text-[#a51d25]">{item.hindiName}</div>
        <div className="font-typewriter text-xs text-[#171512]/60 mt-1">{item.hint}</div>
      </div>

      <div className="bg-white border-4 border-[#171512] rounded-lg p-6 shadow-paper">
        <div className="font-bebas text-lg text-center mb-4">1995 MEIN KITNE RUPAYE THA?</div>
        <div className="text-center font-rozha text-5xl text-[#a51d25] mb-4">
          {item.unit}{guess}
        </div>
        <input type="range" min={item.minVal} max={item.maxVal} step={item.step}
          value={guess} onChange={e => !submitted && setGuess(Number(e.target.value))}
          disabled={submitted}
          className="w-full h-3 rounded-lg appearance-none cursor-pointer bg-[#f29b24] accent-[#a51d25] disabled:opacity-60" />
        <div className="flex justify-between font-typewriter text-xs text-[#171512]/50 mt-1">
          <span>{item.unit}{item.minVal}</span>
          <span>{item.unit}{item.maxVal}</span>
        </div>

        {!submitted ? (
          <button onClick={handleSubmit}
            className="mt-4 w-full bg-[#a51d25] text-white font-bebas text-2xl py-3 rounded border-4 border-[#171512] hover:bg-[#d52c32] transition-colors active:scale-95">
            YAHI HAI MERA JAWAB! ₹{guess}
          </button>
        ) : (
          <div className={`mt-4 p-4 rounded border-4 border-[#171512] text-center ${accuracy >= 75 ? 'bg-[#477044] text-white' : 'bg-[#a51d25] text-white'}`}>
            <div className="font-bebas text-2xl">{accuracy >= 75 ? `🎯 BILKUL SAHI! ${accuracy}% accurate!` : `😅 ACTUAL PRICE: ${item.unit}${item.actual1995}`}</div>
            <div className="font-kalam text-sm mt-1">Tumhara guess: {item.unit}{guess} • Farak: {item.unit}{Math.abs(guess - item.actual1995)}</div>
            <button onClick={nextItem} className="mt-3 bg-white/20 border-2 border-white/60 font-bebas text-lg px-6 py-2 rounded hover:bg-white/30 transition-colors">
              AGLE ITEM →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GAME 4: STICKER MEMORY MATCH (card flip pairs)
// ─────────────────────────────────────────────────────────────────────────────
interface MatchCard {
  uid: string;
  stickerId: string;
  src: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

function StickerMemoryMatch() {
  const buildDeck = useCallback((): MatchCard[] => {
    const pairs = MATCH_STICKERS.slice(0, 6);
    const cards = pairs.flatMap(s => [
      { uid: `${s.id}-a`, stickerId: s.id, src: s.src, label: s.label, flipped: false, matched: false },
      { uid: `${s.id}-b`, stickerId: s.id, src: s.src, label: s.label, flipped: false, matched: false },
    ]);
    return shuffleArray(cards);
  }, []);

  const [cards, setCards] = useState<MatchCard[]>(buildDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [startTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (won) return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 500);
    return () => clearInterval(t);
  }, [won, startTime]);

  const handleFlip = (uid: string) => {
    if (isChecking || won) return;
    const card = cards.find(c => c.uid === uid);
    if (!card || card.flipped || card.matched) return;
    if (flipped.includes(uid)) return;

    const newFlipped = [...flipped, uid];
    setCards(prev => prev.map(c => c.uid === uid ? { ...c, flipped: true } : c));
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves(m => m + 1);
      const [a, b] = newFlipped;
      const cardA = cards.find(c => c.uid === a)!;
      const cardB = { ...card };

      setTimeout(() => {
        if (cardA.stickerId === cardB.stickerId) {
          setCards(prev => prev.map(c => newFlipped.includes(c.uid) ? { ...c, matched: true } : c));
          setFlipped([]);
          setIsChecking(false);
          // Check win
          setCards(prev => {
            const allMatched = prev.every(c => c.matched || newFlipped.includes(c.uid));
            if (allMatched) { setWon(true); confetti({ particleCount: 120, spread: 90, colors: ['#f29b24', '#a51d25', '#f4c542', '#477044'] }); }
            return prev;
          });
        } else {
          setCards(prev => prev.map(c => newFlipped.includes(c.uid) ? { ...c, flipped: false } : c));
          setFlipped([]);
          setIsChecking(false);
        }
      }, 900);
    }
  };

  if (won) return (
    <div className="text-center py-12 space-y-4">
      <div className="text-6xl">🎊</div>
      <div className="font-bebas text-4xl text-[#a51d25]">MEMORY MATCH JEETA!</div>
      <div className="font-rozha text-2xl">{moves} MOVES • {elapsed}s</div>
      <div className="font-kalam text-xl">{moves <= 8 ? 'Bhai, tere paas desi photographic memory hai!' : moves <= 14 ? 'Ek dum sahi — bahut acha!' : 'Chalo koi baat nahin, yaadein toh milaayi!'}</div>
      <button onClick={() => { setCards(buildDeck()); setFlipped([]); setMoves(0); setWon(false); setIsChecking(false); }}
        className="bg-[#a51d25] text-white font-bebas text-2xl px-8 py-3 rounded border-4 border-[#171512] hover:bg-[#d52c32] transition-colors">
        DOBARA KHELNA HAI
      </button>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex justify-between font-typewriter text-sm bg-[#171512] text-[#f4c542] px-4 py-2 rounded">
        <span>MOVES: {moves}</span>
        <span className="font-bebas">STICKER YAAD KARO</span>
        <span>TIME: {elapsed}s</span>
      </div>
      <div className="grid grid-cols-4 gap-3 max-w-lg mx-auto">
        {cards.map(card => (
          <button key={card.uid} onClick={() => handleFlip(card.uid)}
            className={`aspect-square rounded-lg border-4 transition-all duration-300 relative overflow-hidden select-none
              ${card.matched ? 'border-[#477044] bg-[#477044]/20' : card.flipped ? 'border-[#a51d25] bg-[#f5e5c2]' : 'border-[#171512] bg-[#263d68] hover:bg-[#263d68]/80 hover:scale-105'}
              ${isChecking && !card.flipped && !card.matched ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
            {card.flipped || card.matched ? (
              <div className="w-full h-full p-2 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <Image src={card.src} alt={card.label} fill className="object-contain drop-shadow-sm" />
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-2xl opacity-40">🎴</span>
              </div>
            )}
          </button>
        ))}
      </div>
      <div className="text-center font-kalam text-sm text-[#171512]/60">
        {cards.filter(c => c.matched).length / 2} / {MATCH_STICKERS.slice(0, 6).length} pairs matched
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DesiGames container — Game selector hub
// ─────────────────────────────────────────────────────────────────────────────
type GameId = 'trump' | 'antakshari' | 'price' | 'match' | null;

interface GameDef {
  id: GameId;
  emoji: string;
  title: string;
  hindi: string;
  desc: string;
  badge: string;
  color: string;
  borderColor: string;
  rotate: string;
}

const GAMES: GameDef[] = [
  { id: 'trump', emoji: '🃏', title: 'SUPER TRUMP CARDS', hindi: 'सुपर तस्वीर पत्ते', desc: 'Pick a stat! Beat Chachaji\'s card!', badge: '2 PLAYERS', color: 'bg-[#d52c32]', borderColor: 'border-[#a51d25]', rotate: 'rotate-[-2deg]' },
  { id: 'antakshari', emoji: '🎶', title: 'ANTAKSHARI', hindi: 'अंताक्षरी', desc: 'Guess the Bollywood film from a song line!', badge: 'FILMI', color: 'bg-[#263d68]', borderColor: 'border-[#171512]', rotate: 'rotate-[1.5deg]' },
  { id: 'price', emoji: '💰', title: '90s BAZAAR', hindi: 'नब्बे के दशक का बाज़ार', desc: 'Guess the real 1995 price of desi items!', badge: 'CLASSIC', color: 'bg-[#477044]', borderColor: 'border-[#171512]', rotate: 'rotate-[-1deg]' },
  { id: 'match', emoji: '🎴', title: 'STICKER YAADAASHT', hindi: 'स्टिकर याददाश्त', desc: 'Flip sticker cards and find matching pairs!', badge: 'MEMORY', color: 'bg-[#68466d]', borderColor: 'border-[#171512]', rotate: 'rotate-[2deg]' },
];

export default function DesiGames({ onClose }: DesiGamesProps) {
  const [activeGame, setActiveGame] = useState<GameId>(null);

  const currentGame = GAMES.find(g => g.id === activeGame);

  return (
    <div className="relative w-full max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="relative mb-8 flex flex-col items-center">
        <div className="relative -mb-4 z-10">
          <TapeScrap width="w-24" height="h-6" angle={-4} opacity={0.85} />
        </div>
        <div className="bg-[#f5e5c2] border-4 border-[#171512] px-8 py-3 shadow-paper-heavy rotate-[-1deg] z-20 relative">
          <div className="font-bebas text-4xl md:text-5xl text-[#a51d25] tracking-wider">
            🎮 DESI KHEL GHAR
          </div>
          <div className="font-kalam text-center text-[#171512]/70 text-sm">Yaar ke ghar pe khele jaane wale khel</div>
        </div>
        <div className="absolute top-2 right-4 z-30">
          <RubberStamp text="PLAY" color="peacock" size="sm" rotation={12} />
        </div>
      </div>

      {/* Game selector grid */}
      {!activeGame && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {GAMES.map(game => (
              <button key={game.id} onClick={() => setActiveGame(game.id)}
                className={`group ${game.color} ${game.borderColor} ${game.rotate} border-4 rounded-lg p-6 shadow-paper-heavy text-left
                  transition-all duration-200 hover:scale-105 hover:rotate-0 active:scale-95`}>
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{game.emoji}</div>
                  <div className="flex-1">
                    <div className="font-bebas text-2xl text-white leading-tight">{game.title}</div>
                    <div className="font-kalam text-white/80 text-sm">{game.hindi}</div>
                    <div className="font-typewriter text-white/70 text-xs mt-2">{game.desc}</div>
                  </div>
                </div>
                <div className="mt-3 inline-block bg-white/20 border border-white/40 px-2 py-0.5 font-typewriter text-white text-xs rounded">
                  {game.badge}
                </div>
                <div className="mt-2 text-right text-white/60 font-bebas text-sm group-hover:text-white transition-colors">
                  KHELNA HAI →
                </div>
              </button>
            ))}
          </div>

          {/* Decorative stickers around the game hub */}
          <div className="absolute top-20 right-0 w-16 h-16 opacity-80 rotate-[15deg] pointer-events-none hidden md:block">
            <Image src="/assets/stickers_v2/good_vibes_only.png" alt="" fill className="object-contain drop-shadow-md" />
          </div>
          <div className="absolute bottom-0 left-2 w-12 h-12 opacity-70 rotate-[-12deg] pointer-events-none hidden md:block">
            <Image src="/assets/stickers_v2/shabash_mere_yaar.png" alt="" fill className="object-contain drop-shadow-md" />
          </div>
        </>
      )}

      {/* Active game panel */}
      {activeGame && currentGame && (
        <div className="w-full">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => setActiveGame(null)}
              className="bg-[#171512] text-[#f4c542] font-bebas text-sm px-4 py-2 rounded border-2 border-[#171512] hover:bg-[#a51d25] transition-colors">
              ← GAMES MENU
            </button>
            <div className="flex-1">
              <span className={`inline-block ${currentGame.color} text-white font-bebas text-lg px-4 py-1 rounded border-2 border-[#171512] rotate-[-1deg]`}>
                {currentGame.emoji} {currentGame.title}
              </span>
            </div>
          </div>

          {activeGame === 'trump' && <TrumpCards />}
          {activeGame === 'antakshari' && <Antakshari />}
          {activeGame === 'price' && <PriceIsRight />}
          {activeGame === 'match' && <StickerMemoryMatch />}
        </div>
      )}

      {/* Back button */}
      {onClose && (
        <div className="mt-10 flex justify-center">
          <button onClick={onClose} className="font-typewriter text-xs text-[#171512]/50 underline hover:text-[#a51d25]">
            ← MACHINE PAR WAPAS JAO
          </button>
        </div>
      )}
    </div>
  );
}
