'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';
import confetti from 'canvas-confetti';

interface DesiGamesProps {
  onClose?: () => void;
}

// ----------------------------------------------------
// TRUMP CARD DATA
// ----------------------------------------------------
interface TrumpCard {
  id: string;
  name: string;
  hindiName: string;
  category: string;
  image: string;
  nostalgia: number; // 0 - 100
  arreYaar: number; // 0 - 100
  price1995: number; // In Rupees
  emotionalWeight: number; // 0 - 100
  quote: string;
}

const TRUMP_DECK: TrumpCard[] = [
  {
    id: 'chai',
    name: 'Cutting Chai & Parle-G',
    hindiName: 'कड़क कटिंग चाय',
    category: 'FOOD',
    image: '/assets/stickers/chai_glass.png',
    nostalgia: 98,
    arreYaar: 95,
    price1995: 3,
    emotionalWeight: 99,
    quote: 'Dipped for exactly 1.5 seconds!',
  },
  {
    id: 'radio',
    name: 'Philips Valve Radio',
    hindiName: 'फ़िलिप्स रेडियो',
    category: 'MUSIC',
    image: '/assets/stickers/philips_radio.png',
    nostalgia: 95,
    arreYaar: 92,
    price1995: 450,
    emotionalWeight: 96,
    quote: 'Ameen Sayani at 8 AM sharp.',
  },
  {
    id: 'cassette',
    name: 'Meri Playlist D-90 Cassette',
    hindiName: 'मेरी प्लेलिस्ट कैसेट',
    category: '90s',
    image: '/assets/stickers/cassette_meri_playlist.png',
    nostalgia: 99,
    arreYaar: 97,
    price1995: 25,
    emotionalWeight: 98,
    quote: 'Rewound with Nataraj pencil.',
  },
  {
    id: 'auto',
    name: 'Bajaj Two-Stroke Auto',
    hindiName: 'ऑटो रिक्शा (मीटर डाउन)',
    category: 'EVERYDAY',
    image: '/assets/stickers/auto_rickshaw_green.png',
    nostalgia: 92,
    arreYaar: 100,
    price1995: 32000,
    emotionalWeight: 90,
    quote: 'Meter down! Ring Road rocket.',
  },
  {
    id: 'cinema',
    name: 'Balcony Cinema Ticket',
    hindiName: 'चाणक्य टॉकीज़ टिकट',
    category: 'FILMS',
    image: '/assets/stickers/cinema_ticket_yellow.png',
    nostalgia: 94,
    arreYaar: 89,
    price1995: 12.5,
    emotionalWeight: 93,
    quote: 'Row J Seat 14, samosa interval.',
  },
  {
    id: 'bangles',
    name: 'Dadi’s Lac Bangles',
    hindiName: 'लाख की खनकती चूड़ियाँ',
    category: 'OBJECTS',
    image: '/assets/stickers/bangles_stack.png',
    nostalgia: 97,
    arreYaar: 91,
    price1995: 60,
    emotionalWeight: 100,
    quote: 'Chhan-chhan tracking through haveli.',
  },
  {
    id: 'truck',
    name: 'Horn Please Tata Truck',
    hindiName: 'हॉर्न प्लीज ट्रक',
    category: 'HIGHWAY',
    image: '/assets/stickers/horn_please_truck.png',
    nostalgia: 93,
    arreYaar: 98,
    price1995: 350000,
    emotionalWeight: 94,
    quote: 'B U R R A A H at 2 AM dhaba.',
  },
  {
    id: 'airindia',
    name: 'Air India Boeing 747',
    hindiName: 'महाराजा की उड़ान',
    category: 'TRAVEL',
    image: '/assets/stickers/air_india_ticket.png',
    nostalgia: 91,
    arreYaar: 88,
    price1995: 1850,
    emotionalWeight: 92,
    quote: 'Roasted cashews & red velvet.',
  },
  {
    id: 'tikki',
    name: 'Crispy Aloo Tikki Cart',
    hindiName: 'गरमा-गरम आलू टिक्की',
    category: 'FOOD',
    image: '/assets/stickers/aloo_tikki_stall.png',
    nostalgia: 96,
    arreYaar: 94,
    price1995: 8,
    emotionalWeight: 95,
    quote: 'Sizzling on giant convex tawa.',
  },
  {
    id: 'limca',
    name: 'Chilled Limca Bottle',
    hindiName: 'ठंडी लिम्का की बोतल',
    category: 'FOOD',
    image: '/assets/stickers/limca_cap.png',
    nostalgia: 90,
    arreYaar: 87,
    price1995: 5,
    emotionalWeight: 89,
    quote: 'TSHHH hiss on burning platform.',
  },
];

// ----------------------------------------------------
// RAJA MANTRI CHOR SIPAHI TYPES
// ----------------------------------------------------
type Role = 'RAJA' | 'MANTRI' | 'CHOR' | 'SIPAHI';
interface Chit {
  id: number;
  role: Role;
  points: number;
  isOpened: boolean;
  playerName: string;
}

export default function DesiGames({ onClose }: DesiGamesProps) {
  const [activeGame, setActiveGame] = useState<'trump' | 'chits'>('trump');

  // --- TRUMP CARDS STATE ---
  const [playerHand, setPlayerHand] = useState<TrumpCard[]>(() => TRUMP_DECK.slice(0, 5));
  const [aiHand, setAiHand] = useState<TrumpCard[]>(() => TRUMP_DECK.slice(5, 10));
  const [playerScore, setPlayerScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [selectedStat, setSelectedStat] = useState<keyof Pick<TrumpCard, 'nostalgia' | 'arreYaar' | 'price1995' | 'emotionalWeight'> | null>(null);
  const [roundResult, setRoundResult] = useState<string | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  // --- RAJA MANTRI CHOR SIPAHI STATE ---
  const [chits, setChits] = useState<Chit[]>([
    { id: 1, role: 'RAJA', points: 1000, isOpened: false, playerName: 'You' },
    { id: 2, role: 'MANTRI', points: 800, isOpened: false, playerName: 'Chintu' },
    { id: 3, role: 'SIPAHI', points: 500, isOpened: false, playerName: 'Pinky' },
    { id: 4, role: 'CHOR', points: 0, isOpened: false, playerName: 'Bablu' },
  ]);
  const [userRole, setUserRole] = useState<Role | null>(null);
  const [mantriGuess, setMantriGuess] = useState<number | null>(null);
  const [chitMessage, setChitMessage] = useState('Pick a folded chit from the table!');
  const [totalChitScore, setTotalChitScore] = useState(0);

  // --------------------------------------------------------------------------
  // TRUMP CARD HANDLERS
  // --------------------------------------------------------------------------
  const currentCard = playerHand[0];
  const aiCard = aiHand[0];

  const handleStatSelect = (stat: keyof Pick<TrumpCard, 'nostalgia' | 'arreYaar' | 'price1995' | 'emotionalWeight'>) => {
    if (isRevealed || !currentCard || !aiCard) return;
    setSelectedStat(stat);
    setIsRevealed(true);
    sound.playPaper();

    const pVal = currentCard[stat];
    const aVal = aiCard[stat];

    setTimeout(() => {
      if (pVal > aVal) {
        sound.playHorn();
        setPlayerScore((s) => s + 1);
        setRoundResult(`SHABASH! Your ${currentCard.name} beats Chachaji's ${aiCard.name}! (+1 Point)`);
        confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
      } else if (pVal < aVal) {
        sound.playStamp();
        setAiScore((s) => s + 1);
        setRoundResult(`ARRE YAAR! Chachaji's ${aiCard.name} was stronger!`);
      } else {
        setRoundResult('TIE! Dono barabar nikle.');
      }
    }, 600);
  };

  const handleNextTrumpRound = () => {
    sound.playPaper();
    setIsRevealed(false);
    setSelectedStat(null);
    setRoundResult(null);

    // Rotate cards
    if (playerHand.length > 1) {
      setPlayerHand((prev) => [...prev.slice(1), prev[0]]);
      setAiHand((prev) => [...prev.slice(1), prev[0]]);
    } else {
      // Re-deal
      setPlayerHand(TRUMP_DECK.slice(0, 5).sort(() => Math.random() - 0.5));
      setAiHand(TRUMP_DECK.slice(5, 10).sort(() => Math.random() - 0.5));
    }
  };

  // --------------------------------------------------------------------------
  // RAJA MANTRI CHOR SIPAHI HANDLERS
  // --------------------------------------------------------------------------
  const shuffleChits = () => {
    sound.playPaper();
    const roles: Role[] = ['RAJA', 'MANTRI', 'SIPAHI', 'CHOR'];
    roles.sort(() => Math.random() - 0.5);

    const players = ['You', 'Chintu (Neighbour)', 'Pinky (Cousin)', 'Bablu (School Friend)'];
    const newChits: Chit[] = roles.map((role, idx) => ({
      id: idx + 1,
      role,
      points: role === 'RAJA' ? 1000 : role === 'MANTRI' ? 800 : role === 'SIPAHI' ? 500 : 0,
      isOpened: false,
      playerName: players[idx],
    }));

    setChits(newChits);
    setUserRole(null);
    setMantriGuess(null);
    setChitMessage('Chits shuffled! Pick one folded chit to reveal your destiny.');
  };

  const openUserChit = (chit: Chit) => {
    if (userRole !== null) return;
    sound.playPaper();
    setUserRole(chit.role);

    setChits((prev) =>
      prev.map((c) => (c.id === chit.id ? { ...c, isOpened: true } : c))
    );

    if (chit.role === 'RAJA') {
      sound.playHorn();
      setChitMessage('👑 RAJA SAHAB! Aap 1000 points ke haqdaar hain!');
      setTotalChitScore((s) => s + 1000);
      revealAllChits();
    } else if (chit.role === 'SIPAHI') {
      sound.playStamp();
      setChitMessage('⚔️ SIPAHI! Aapko 500 points milte hain. Raja Sahab ki hifazat karo!');
      setTotalChitScore((s) => s + 500);
      revealAllChits();
    } else if (chit.role === 'CHOR') {
      sound.playStamp();
      setChitMessage('🦹 CHOR! Shh... chup raho, Mantri ji ko pata na chale!');
      revealAllChits();
    } else if (chit.role === 'MANTRI') {
      sound.playBangles();
      setChitMessage('📜 MANTRI JI: "Mera dil kaanp raha hai!" Guess who is the CHOR among the other 3!');
    }
  };

  const handleMantriGuessChor = (targetChit: Chit) => {
    if (userRole !== 'MANTRI' || mantriGuess !== null) return;
    setMantriGuess(targetChit.id);

    revealAllChits();

    if (targetChit.role === 'CHOR') {
      sound.playHorn();
      setChitMessage(`🎉 SAHI PEHCHANA! ${targetChit.playerName} is the CHOR! Mantri keeps 800 Points!`);
      setTotalChitScore((s) => s + 800);
      confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
    } else {
      sound.playStamp();
      setChitMessage(`❌ GALAT JAWAB! ${targetChit.playerName} was innocent! The real Chor stole your 800 Points!`);
    }
  };

  const revealAllChits = () => {
    setChits((prev) => prev.map((c) => ({ ...c, isOpened: true })));
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-10 mb-14 p-4 sm:p-8 bg-[#f5e5c2] border-4 border-[#3a1d0d] rounded-2xl shadow-paper-heavy select-none text-[#171512]">
      <TapeScrap className="-top-4 left-8" width="w-24" height="h-6" angle={-8} />
      <TapeScrap className="-top-4 right-8" width="w-24" height="h-6" angle={8} />

      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b-3 border-[#3a1d0d]/30">
        <div>
          <div className="flex items-center gap-2">
            <RubberStamp text="DESI GULLY ARCADE" color="sindoor" size="sm" rotation={-3} />
            <h2 className="font-bebas text-3xl md:text-4xl text-[#a51d25] tracking-wider leading-none">
              DESI KHEL (देसी खेल का कमरा)
            </h2>
          </div>
          <p className="font-kalam text-xs sm:text-sm text-[#171512]/80 mt-1 font-bold">
            Real 90s School Break Games — Trump Cards & Raja Mantri Chor Sipahi
          </p>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex items-center gap-2">
          <div className="flex bg-[#eeece5] p-1 border-2 border-[#171512] rounded">
            <button
              onClick={() => {
                sound.playPaper();
                setActiveGame('trump');
              }}
              className={`px-3 py-1 font-bebas text-xs sm:text-sm transition-all cursor-pointer ${
                activeGame === 'trump'
                  ? 'bg-[#d52c32] text-[#faf7ee] shadow-sm'
                  : 'text-[#171512] hover:bg-[#faf7ee]'
              }`}
            >
              🃏 90s TRUMP CARDS
            </button>
            <button
              onClick={() => {
                sound.playPaper();
                setActiveGame('chits');
              }}
              className={`px-3 py-1 font-bebas text-xs sm:text-sm transition-all cursor-pointer ${
                activeGame === 'chits'
                  ? 'bg-[#d52c32] text-[#faf7ee] shadow-sm'
                  : 'text-[#171512] hover:bg-[#faf7ee]'
              }`}
            >
              👑 RAJA MANTRI CHOR SIPAHI
            </button>
          </div>

          {onClose && (
            <button
              onClick={() => {
                sound.playLatch();
                onClose();
              }}
              className="px-3 py-1 font-bebas text-xs sm:text-sm bg-[#171512] text-[#faf7ee] rounded hover:bg-[#a51d25] transition-colors cursor-pointer"
            >
              ✕ BAND KARO
            </button>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* GAME 1: 90s DESI TRUMP CARDS BATTLE */}
      {/* ========================================================================= */}
      {activeGame === 'trump' && (
        <div className="mt-6 flex flex-col items-center">
          {/* Scoreboard */}
          <div className="flex items-center justify-between w-full max-w-xl bg-[#faf7ee] px-4 py-2 border-2 border-[#171512] rounded-lg shadow-sm mb-6">
            <div className="text-left">
              <span className="font-bebas text-xs text-[#a51d25] tracking-wider block">
                YOU (AAP)
              </span>
              <span className="font-bebas text-2xl text-[#171512] font-bold">
                {playerScore} WINS
              </span>
            </div>

            <div className="text-center px-3 py-1 bg-[#eeece5] rounded border border-[#171512]/30">
              <span className="font-kalam text-xs text-[#171512] font-bold block">
                मुकाबला (VERSUS)
              </span>
              <span className="font-typewriter text-[10px] text-[#171512]/70">
                Pick highest stat!
              </span>
            </div>

            <div className="text-right">
              <span className="font-bebas text-xs text-[#176a78] tracking-wider block">
                CHACHAJI (MACHINE)
              </span>
              <span className="font-bebas text-2xl text-[#171512] font-bold">
                {aiScore} WINS
              </span>
            </div>
          </div>

          {/* Cards Arena (Player Card vs Chachaji Card) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl items-start justify-items-center">
            {/* --- PLAYER CARD --- */}
            <div className="relative bg-[#faf7ee] border-3 border-[#171512] rounded-xl p-4 shadow-paper max-w-xs w-full flex flex-col justify-between -rotate-1">
              <TapeScrap className="-top-3 left-4" width="w-16" height="h-5" angle={-4} />

              <div>
                <div className="flex items-center justify-between pb-1 border-b border-dashed border-[#171512]/30">
                  <span className="font-bebas text-xs tracking-wider text-[#a51d25]">
                    YOUR CARD • YOUR TURN
                  </span>
                  <RubberStamp text={currentCard.category} color="sindoor" size="sm" rotation={2} />
                </div>

                <div className="relative w-full h-36 flex items-center justify-center p-2 bg-[#f4f1e6] rounded border border-[#171512]/20 my-2">
                  <Image
                    src={currentCard.image}
                    alt={currentCard.name}
                    width={110}
                    height={110}
                    className="object-contain drop-shadow-md"
                    unoptimized
                  />
                </div>

                <h3 className="font-rozha text-lg text-[#171512] line-clamp-1">
                  {currentCard.name}
                </h3>
                <p className="font-kalam text-xs text-[#a51d25] font-bold line-clamp-1 -mt-0.5">
                  {currentCard.quote}
                </p>
              </div>

              {/* Stat Selection Buttons */}
              <div className="mt-3 space-y-1.5 pt-2 border-t border-dashed border-[#171512]/30">
                <button
                  onClick={() => handleStatSelect('nostalgia')}
                  disabled={isRevealed}
                  className={`w-full px-2.5 py-1.5 rounded text-xs font-bebas tracking-wide flex items-center justify-between border-2 transition-all cursor-pointer ${
                    selectedStat === 'nostalgia'
                      ? 'bg-[#f29b24] text-[#171512] border-[#171512]'
                      : 'bg-[#eeece5] hover:bg-[#f4c542] text-[#171512] border-[#171512]/30'
                  }`}
                >
                  <span>NOSTALGIA POWER:</span>
                  <span className="text-sm font-bold">{currentCard.nostalgia} / 100</span>
                </button>

                <button
                  onClick={() => handleStatSelect('arreYaar')}
                  disabled={isRevealed}
                  className={`w-full px-2.5 py-1.5 rounded text-xs font-bebas tracking-wide flex items-center justify-between border-2 transition-all cursor-pointer ${
                    selectedStat === 'arreYaar'
                      ? 'bg-[#f29b24] text-[#171512] border-[#171512]'
                      : 'bg-[#eeece5] hover:bg-[#f4c542] text-[#171512] border-[#171512]/30'
                  }`}
                >
                  <span>ARRE YAAR LEVEL:</span>
                  <span className="text-sm font-bold">{currentCard.arreYaar} / 100</span>
                </button>

                <button
                  onClick={() => handleStatSelect('price1995')}
                  disabled={isRevealed}
                  className={`w-full px-2.5 py-1.5 rounded text-xs font-bebas tracking-wide flex items-center justify-between border-2 transition-all cursor-pointer ${
                    selectedStat === 'price1995'
                      ? 'bg-[#f29b24] text-[#171512] border-[#171512]'
                      : 'bg-[#eeece5] hover:bg-[#f4c542] text-[#171512] border-[#171512]/30'
                  }`}
                >
                  <span>PRICE IN 1995:</span>
                  <span className="text-sm font-bold">₹{currentCard.price1995}</span>
                </button>

                <button
                  onClick={() => handleStatSelect('emotionalWeight')}
                  disabled={isRevealed}
                  className={`w-full px-2.5 py-1.5 rounded text-xs font-bebas tracking-wide flex items-center justify-between border-2 transition-all cursor-pointer ${
                    selectedStat === 'emotionalWeight'
                      ? 'bg-[#f29b24] text-[#171512] border-[#171512]'
                      : 'bg-[#eeece5] hover:bg-[#f4c542] text-[#171512] border-[#171512]/30'
                  }`}
                >
                  <span>EMOTIONAL WEIGHT:</span>
                  <span className="text-sm font-bold">{currentCard.emotionalWeight} / 100</span>
                </button>
              </div>
            </div>

            {/* --- CHACHAJI / AI CARD --- */}
            <div className="relative bg-[#faf7ee] border-3 border-[#171512] rounded-xl p-4 shadow-paper max-w-xs w-full flex flex-col justify-between rotate-1">
              <TapeScrap className="-top-3 right-4" width="w-16" height="h-5" angle={5} />

              <div>
                <div className="flex items-center justify-between pb-1 border-b border-dashed border-[#171512]/30">
                  <span className="font-bebas text-xs tracking-wider text-[#176a78]">
                    CHACHAJI’S CARD
                  </span>
                  <RubberStamp
                    text={isRevealed ? aiCard.category : 'SECRET'}
                    color="deepblue"
                    size="sm"
                    rotation={-2}
                  />
                </div>

                {isRevealed ? (
                  <>
                    <div className="relative w-full h-36 flex items-center justify-center p-2 bg-[#f4f1e6] rounded border border-[#171512]/20 my-2 animate-fadeIn">
                      <Image
                        src={aiCard.image}
                        alt={aiCard.name}
                        width={110}
                        height={110}
                        className="object-contain drop-shadow-md"
                        unoptimized
                      />
                    </div>

                    <h3 className="font-rozha text-lg text-[#171512] line-clamp-1">
                      {aiCard.name}
                    </h3>
                    <p className="font-kalam text-xs text-[#176a78] font-bold line-clamp-1 -mt-0.5">
                      {aiCard.quote}
                    </p>

                    <div className="mt-3 space-y-1.5 pt-2 border-t border-dashed border-[#171512]/30 text-xs font-bebas">
                      <div className={`p-1.5 rounded flex justify-between border ${selectedStat === 'nostalgia' ? 'bg-[#f29b24] font-bold' : 'bg-[#eeece5]'}`}>
                        <span>NOSTALGIA POWER:</span>
                        <span>{aiCard.nostalgia} / 100</span>
                      </div>
                      <div className={`p-1.5 rounded flex justify-between border ${selectedStat === 'arreYaar' ? 'bg-[#f29b24] font-bold' : 'bg-[#eeece5]'}`}>
                        <span>ARRE YAAR LEVEL:</span>
                        <span>{aiCard.arreYaar} / 100</span>
                      </div>
                      <div className={`p-1.5 rounded flex justify-between border ${selectedStat === 'price1995' ? 'bg-[#f29b24] font-bold' : 'bg-[#eeece5]'}`}>
                        <span>PRICE IN 1995:</span>
                        <span>₹{aiCard.price1995}</span>
                      </div>
                      <div className={`p-1.5 rounded flex justify-between border ${selectedStat === 'emotionalWeight' ? 'bg-[#f29b24] font-bold' : 'bg-[#eeece5]'}`}>
                        <span>EMOTIONAL WEIGHT:</span>
                        <span>{aiCard.emotionalWeight} / 100</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-[#171512]/30 rounded-lg p-6 my-2 bg-[#eeece5]">
                    <span className="text-4xl mb-2">🎴</span>
                    <span className="font-bebas text-base text-[#171512]">CARD FACE DOWN</span>
                    <p className="font-kalam text-xs text-[#171512]/70 text-center mt-1">
                      Select any stat on your card to force Chachaji to reveal!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Round Result & Next Round Button */}
          {roundResult && (
            <div className="mt-6 flex flex-col items-center animate-fadeIn">
              <div className="px-6 py-2.5 bg-[#faf7ee] border-3 border-[#171512] rounded-lg shadow-paper font-kalam text-base sm:text-lg font-bold text-[#a51d25] text-center max-w-lg">
                {roundResult}
              </div>

              <button
                onClick={handleNextTrumpRound}
                className="mt-3 px-6 py-2 bg-[#f29b24] hover:bg-[#f4c542] text-[#171512] border-2 border-[#171512] rounded font-bebas text-lg tracking-wider shadow-paper hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                AGLA ROUND (NEXT CARD) →
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* GAME 2: RAJA MANTRI CHOR SIPAHI (FOLDED PAPER CHITS) */}
      {/* ========================================================================= */}
      {activeGame === 'chits' && (
        <div className="mt-6 flex flex-col items-center">
          {/* Instructions & Score */}
          <div className="w-full max-w-xl bg-[#faf7ee] p-3 border-2 border-[#171512] rounded-lg shadow-sm text-center mb-6">
            <span className="font-bebas text-sm tracking-wider text-[#a51d25] block">
              TOTAL KHAZANA SCORE: {totalChitScore} PTS
            </span>
            <p className="font-kalam text-base font-bold text-[#171512] mt-0.5">
              {chitMessage}
            </p>
            <button
              onClick={shuffleChits}
              className="mt-2 px-3 py-1 bg-[#eeece5] hover:bg-[#f5e5c2] border border-[#171512] rounded font-bebas text-xs tracking-wider transition-all cursor-pointer"
            >
              🔄 SHUFFLE & RE-DEAL CHITS (पर्चियाँ दोबारा फेंको)
            </button>
          </div>

          {/* 4 Folded Chits on the Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl justify-items-center my-4">
            {chits.map((chit) => (
              <div
                key={chit.id}
                onClick={() => {
                  if (!chit.isOpened && userRole === null) {
                    openUserChit(chit);
                  } else if (userRole === 'MANTRI' && mantriGuess === null && !chit.isOpened) {
                    handleMantriGuessChor(chit);
                  }
                }}
                className={`relative w-36 h-44 p-3 rounded-lg border-3 border-[#171512] shadow-paper flex flex-col items-center justify-between text-center transition-all cursor-pointer ${
                  chit.isOpened
                    ? chit.role === 'RAJA'
                      ? 'bg-[#f4c542] rotate-1'
                      : chit.role === 'MANTRI'
                      ? 'bg-[#f5e5c2] -rotate-1'
                      : chit.role === 'SIPAHI'
                      ? 'bg-[#eeece5] rotate-2'
                      : 'bg-[#d94c73] -rotate-2'
                    : 'bg-[#faf7ee] hover:scale-105 hover:-translate-y-1'
                }`}
              >
                <TapeScrap className="-top-2" width="w-12" height="h-4" angle={-3} />

                {chit.isOpened ? (
                  <>
                    <span className="font-typewriter text-[9px] text-[#171512]/60 uppercase">
                      {chit.playerName}
                    </span>
                    <div className="text-3xl my-1">
                      {chit.role === 'RAJA' && '👑'}
                      {chit.role === 'MANTRI' && '📜'}
                      {chit.role === 'SIPAHI' && '⚔️'}
                      {chit.role === 'CHOR' && '🦹'}
                    </div>
                    <span className="font-bebas text-xl text-[#171512] leading-none">
                      {chit.role}
                    </span>
                    <span className="font-bebas text-xs text-[#a51d25] font-bold">
                      {chit.points} PTS
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-typewriter text-[10px] text-[#171512]/70 uppercase">
                      {chit.playerName}
                    </span>
                    <div className="my-auto">
                      <span className="text-3xl">✉️</span>
                      <span className="font-kalam text-xs text-[#a51d25] font-bold block mt-1">
                        {userRole === 'MANTRI' ? 'IS THIS CHOR?' : 'FOLDED CHIT'}
                      </span>
                    </div>
                    <span className="font-typewriter text-[9px] text-[#171512]/60">
                      {userRole === 'MANTRI' ? 'Click to Guess' : 'Click to Open'}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Points Table Explainer */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs font-bebas tracking-wide">
            <span className="px-2.5 py-1 bg-[#f4c542] border border-[#171512] rounded">
              👑 RAJA: 1000 PTS
            </span>
            <span className="px-2.5 py-1 bg-[#f5e5c2] border border-[#171512] rounded">
              📜 MANTRI: 800 PTS
            </span>
            <span className="px-2.5 py-1 bg-[#eeece5] border border-[#171512] rounded">
              ⚔️ SIPAHI: 500 PTS
            </span>
            <span className="px-2.5 py-1 bg-[#d94c73] text-[#faf7ee] border border-[#171512] rounded">
              🦹 CHOR: 0 PTS
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
