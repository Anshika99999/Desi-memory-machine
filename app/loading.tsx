import React from 'react';

export default function Loading() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#eeece5] text-[#171512] p-6 select-none">
      <div className="relative p-8 bg-[#faf7ee] border-4 border-[#171512] rounded-xl shadow-paper-heavy max-w-sm w-full text-center flex flex-col items-center">
        {/* Luggage Tag Notch */}
        <div className="w-4 h-4 rounded-full bg-[#171512] mb-4" />

        <div className="text-4xl animate-bounce mb-2">🧳</div>

        <h2 className="font-bebas text-3xl tracking-widest text-[#a51d25]">
          PACKING MEMORIES...
        </h2>

        <p className="font-kalam text-sm text-[#171512] font-bold mt-1">
          सन्दूक में यादें सजाई जा रही हैं...
        </p>

        <div className="mt-4 w-40 h-2 bg-[#eeece5] rounded-full overflow-hidden border border-[#171512]/30">
          <div className="h-full bg-[#f29b24] animate-pulse w-3/4 rounded-full" />
        </div>

        <span className="font-typewriter text-[10px] text-[#171512]/60 mt-3 tracking-widest uppercase">
          VINTAGE TICKET ARCHIVE • PLEASE WAIT
        </span>
      </div>
    </div>
  );
}
