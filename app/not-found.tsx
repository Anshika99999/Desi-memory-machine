import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#eeece5] text-[#171512] p-6 select-none">
      <div className="relative p-8 md:p-12 bg-[#faf7ee] border-4 border-[#171512] rounded-xl shadow-paper-heavy max-w-md w-full text-center flex flex-col items-center -rotate-1">
        {/* String hole for tag */}
        <div className="w-5 h-5 rounded-full bg-[#171512] mb-3 shadow-inner" />

        <div className="px-3 py-1 bg-[#d52c32] text-[#faf7ee] border border-[#171512] font-bebas text-sm tracking-widest uppercase mb-3">
          404 — UNCLAIMED BAGGAGE
        </div>

        <h1 className="font-bebas text-5xl md:text-6xl text-[#a51d25] tracking-wider leading-none">
          ARRE YAAR.
        </h1>

        <p className="font-rozha text-xl md:text-2xl text-[#171512] mt-2">
          This memory got lost.
        </p>

        <p className="font-kalam text-sm text-[#171512]/80 mt-1 font-bold">
          लगता है यह पन्ना किसी पुराने बक्से में छूट गया।
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="px-6 py-2.5 bg-[#f29b24] hover:bg-[#f4c542] text-[#171512] border-3 border-[#171512] rounded font-bebas text-lg tracking-wider shadow-paper hover:shadow-paper-heavy transition-all hover:scale-105 active:scale-95 inline-block"
          >
            FIND ANOTHER MEMORY (वापस चलो) →
          </Link>
        </div>
      </div>
    </div>
  );
}
