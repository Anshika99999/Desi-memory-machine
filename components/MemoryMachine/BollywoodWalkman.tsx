'use client';

import React, { useState, useEffect } from 'react';
import { bollywoodRadio, BOLLYWOOD_PLAYLIST, BollywoodSong } from '@/lib/bollywoodAudio';
import { sound } from '@/lib/soundEngine';
import TapeScrap from './TapeScrap';
import RubberStamp from './RubberStamp';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music, Disc3, Minimize2, Maximize2 } from 'lucide-react';

export default function BollywoodWalkman() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState<BollywoodSong>(BOLLYWOOD_PLAYLIST[0]);
  const [volume, setVolume] = useState(0.35);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const unsub = bollywoodRadio.subscribe(() => {
      setIsPlaying(bollywoodRadio.getIsPlaying());
      setCurrentSong(bollywoodRadio.getCurrentSong());
      setVolume(bollywoodRadio.getVolume());
    });
    return unsub;
  }, []);

  const handleTogglePlay = () => {
    sound.playCassette();
    bollywoodRadio.togglePlay();
  };

  const handleNext = () => {
    sound.playCassette();
    bollywoodRadio.nextTrack();
  };

  const handlePrev = () => {
    sound.playCassette();
    bollywoodRadio.prevTrack();
  };

  const handleSelectSong = (idx: number) => {
    sound.playCassette();
    bollywoodRadio.selectTrack(idx);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    bollywoodRadio.setVolume(v);
  };

  return (
    <aside
      aria-label="90s Bollywood Cassette Deck"
      className="fixed bottom-3 right-3 z-50 select-none transition-all duration-300 pointer-events-auto"
    >
      {/* Minimized Pill Button */}
      {isMinimized ? (
        <button
          onClick={() => {
            sound.playPaper();
            setIsMinimized(false);
          }}
          className="group flex items-center gap-2 px-3 py-2 bg-[#f4c542] hover:bg-[#f29b24] text-[#171512] border-3 border-[#171512] rounded-full shadow-paper-heavy transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <div className={`text-base ${isPlaying ? 'animate-spin' : ''}`}>
            📼
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bebas text-xs tracking-wider line-clamp-1 max-w-[130px]">
              {isPlaying ? currentSong.title : '90s BOLLYWOOD RADIO'}
            </span>
            <span className="font-kalam text-[9px] text-[#a51d25] -mt-0.5">
              {isPlaying ? 'बज रहा है...' : 'गाने सुनो'}
            </span>
          </div>
          <Maximize2 size={12} className="opacity-70 ml-1" />
        </button>
      ) : (
        /* Expanded Walkman Cassette Deck */
        <div className="relative w-80 sm:w-88 bg-[#f5e5c2] border-3 border-[#171512] rounded-xl shadow-paper-heavy p-3 text-[#171512]">
          <TapeScrap className="-top-3 left-4" width="w-20" height="h-5" angle={-5} />

          {/* Header Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-[#171512]/30 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#d52c32] animate-pulse" />
              <span className="font-bebas text-xs tracking-widest text-[#a51d25]">
                90s & 2000s BOLLYWOOD CASSETTE DECK
              </span>
            </div>
            <button
              onClick={() => {
                sound.playPaper();
                setIsMinimized(true);
              }}
              className="p-1 hover:bg-[#eeece5] rounded border border-[#171512]/30 transition-colors"
              title="Minimize Cassette Player"
            >
              <Minimize2 size={12} />
            </button>
          </div>

          {/* Cassette Window with Rotating Reels */}
          <div className="relative bg-[#171512] rounded-lg p-2.5 border-2 border-[#171512] text-[#faf7ee] flex flex-col items-center shadow-inner">
            {/* Cassette Tape Face */}
            <div className="relative w-full h-16 bg-[#2a1708] rounded border border-[#f4c542]/40 flex items-center justify-between px-6 overflow-hidden">
              {/* Left Spool Reel */}
              <div
                className={`relative w-10 h-10 rounded-full border-2 border-dashed border-[#f4c542] bg-[#171512] flex items-center justify-center ${
                  isPlaying ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '3s' }}
              >
                <div className="w-3 h-3 rounded-full bg-[#f4c542]" />
              </div>

              {/* Center Magnetic Tape Window */}
              <div className="flex-1 mx-3 h-6 bg-[#3d2314] rounded border border-[#f4c542]/30 flex items-center justify-center overflow-hidden">
                <span className="font-typewriter text-[9px] text-[#f4c542] tracking-wider uppercase font-bold animate-pulse">
                  {isPlaying ? '● TAPE RUNNING 4.75 CM/S' : '■ TAPE PAUSED'}
                </span>
              </div>

              {/* Right Spool Reel */}
              <div
                className={`relative w-10 h-10 rounded-full border-2 border-dashed border-[#f4c542] bg-[#171512] flex items-center justify-center ${
                  isPlaying ? 'animate-spin' : ''
                }`}
                style={{ animationDuration: '3s' }}
              >
                <div className="w-3 h-3 rounded-full bg-[#f4c542]" />
              </div>
            </div>

            {/* Now Playing Song Info */}
            <div className="w-full mt-2 px-1 text-left">
              <div className="flex items-center justify-between">
                <span className="font-bebas text-xs tracking-wider text-[#f4c542]">
                  {currentSong.year} • {currentSong.movie}
                </span>
                <span className="font-typewriter text-[9px] text-[#faf7ee]/70">
                  {currentSong.singer}
                </span>
              </div>
              <h4 className="font-rozha text-sm text-[#faf7ee] line-clamp-1 mt-0.5">
                {currentSong.title}
              </h4>
              <p className="font-yatra text-xs text-[#f29b24] line-clamp-1">
                {currentSong.hindiTitle}
              </p>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                className="p-2 bg-[#faf7ee] hover:bg-[#eeece5] border-2 border-[#171512] rounded shadow-xs active:scale-95 transition-all cursor-pointer"
                title="Previous Track"
              >
                <SkipBack size={14} />
              </button>

              <button
                onClick={handleTogglePlay}
                className="px-4 py-2 bg-[#d52c32] hover:bg-[#a51d25] text-[#faf7ee] border-2 border-[#171512] rounded shadow-xs font-bebas text-sm tracking-wider flex items-center gap-1 active:scale-95 transition-all cursor-pointer"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? 'PAUSE' : 'PLAY'}</span>
              </button>

              <button
                onClick={handleNext}
                className="p-2 bg-[#faf7ee] hover:bg-[#eeece5] border-2 border-[#171512] rounded shadow-xs active:scale-95 transition-all cursor-pointer"
                title="Next Track"
              >
                <SkipForward size={14} />
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-1.5">
              <Volume2 size={13} className="text-[#171512]/70" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-16 h-1.5 accent-[#a51d25] cursor-pointer"
                title={`Volume: ${Math.round(volume * 100)}%`}
              />
            </div>
          </div>

          {/* Playlist Dropdown / Track Selector */}
          <div className="mt-2 pt-2 border-t border-[#171512]/20">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bebas text-[11px] text-[#171512]/70 tracking-wider">
                CASSETTE TRACKLIST:
              </span>
              <span className="font-kalam text-[10px] text-[#a51d25] font-bold">
                6 सदाबहार नगमे
              </span>
            </div>
            <div className="max-h-24 overflow-y-auto space-y-1 pr-1">
              {BOLLYWOOD_PLAYLIST.map((song, i) => (
                <button
                  key={song.id}
                  onClick={() => handleSelectSong(i)}
                  className={`w-full text-left px-2 py-1 rounded text-[11px] font-bebas tracking-wide flex items-center justify-between border transition-all ${
                    currentSong.id === song.id
                      ? 'bg-[#a51d25] text-[#faf7ee] border-[#171512]'
                      : 'bg-[#faf7ee] text-[#171512] border-[#171512]/20 hover:border-[#171512]'
                  }`}
                >
                  <span className="line-clamp-1">
                    {i + 1}. {song.title}
                  </span>
                  <span className="text-[9px] opacity-80 ml-1">{song.year}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
