'use client';

import React, { useState, useEffect } from 'react';
import { sound } from '@/lib/soundEngine';
import { Volume2, VolumeX } from 'lucide-react';

export default function SoundToggle() {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(sound.getMuted());
  }, []);

  const handleToggle = () => {
    const nextMuted = sound.toggleMute();
    setIsMuted(nextMuted);
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={isMuted ? 'Turn Sound On' : 'Mute Sound'}
      title={isMuted ? 'Awaaz On (Sound)' : 'Awaaz Band (Mute)'}
      className="group relative flex items-center gap-2 px-3 py-1.5 bg-[#f5e5c2] border-2 border-[#171512] rounded shadow-paper text-[#171512] transition-all hover:-translate-y-0.5 active:translate-y-0 hover:shadow-paper-heavy"
    >
      <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#171512] text-[#f5e5c2] group-hover:scale-110 transition-transform">
        {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
      </div>
      <div className="flex flex-col text-left">
        <span className="font-bebas tracking-wider text-xs leading-tight">
          {isMuted ? 'AWAAZ: OFF' : 'AWAAZ: ON'}
        </span>
        <span className="font-kalam text-[10px] text-[#a51d25] -mt-0.5 leading-none">
          {isMuted ? 'आवाज़ बंद' : 'देसी आवाज़ें'}
        </span>
      </div>
    </button>
  );
}
